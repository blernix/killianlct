// Contrôle des blocs JSON-LD de l'export statique.
//   node scripts/verifie-jsonld.mjs
// Échoue si un bloc ne se parse pas, si @context manque, ou si deux Person
// divergents cohabitent.
import fs from "node:fs";
import path from "node:path";

const OUT = path.join(process.cwd(), "out");

function fichiersHtml(dossier, acc = []) {
  for (const entree of fs.readdirSync(dossier, { withFileTypes: true })) {
    const chemin = path.join(dossier, entree.name);
    if (entree.isDirectory()) fichiersHtml(chemin, acc);
    else if (entree.name.endsWith(".html")) acc.push(chemin);
  }
  return acc;
}

const blocs = [];
let erreurs = 0;

for (const fichier of fichiersHtml(OUT)) {
  const html = fs.readFileSync(fichier, "utf8");
  const regex = /<script type="application\/ld\+json">([\s\S]*?)<\/script>/g;
  let trouve;
  while ((trouve = regex.exec(html))) {
    const page = "/" + path.relative(OUT, fichier);
    try {
      const donnees = JSON.parse(trouve[1]);
      if (!donnees["@context"] || !String(donnees["@context"]).includes("schema.org")) {
        console.error(`✗ ${page} : @context manquant ou invalide`);
        erreurs += 1;
        continue;
      }
      const types = [];
      if (donnees["@graph"]) donnees["@graph"].forEach((n) => types.push(n["@type"]));
      else types.push(donnees["@type"]);
      blocs.push({ page, types, donnees });
    } catch (erreur) {
      console.error(`✗ ${page} : JSON invalide — ${erreur.message}`);
      erreurs += 1;
    }
  }
}

const parPage = new Map();
for (const bloc of blocs) {
  const cle = bloc.page;
  parPage.set(cle, [...(parPage.get(cle) || []), ...bloc.types]);
}

for (const [page, types] of [...parPage].sort()) {
  console.log(`${page.padEnd(58)} ${types.join(", ")}`);
}

// Un seul Person sur tout le site : même nom, même @id partout.
const personnes = new Set();
for (const bloc of blocs) {
  const collecter = (noeud) => {
    if (!noeud) return;
    if (noeud["@type"] === "Person") personnes.add(JSON.stringify(noeud));
    if (Array.isArray(noeud["@graph"])) noeud["@graph"].forEach(collecter);
  };
  collecter(bloc.donnees);
}

console.log("");
console.log(`${blocs.length} bloc(s) JSON-LD, ${personnes.size} définition(s) de Person.`);
if (personnes.size > 1) {
  console.error("✗ plusieurs définitions de Person divergent");
  erreurs += 1;
}
if (erreurs > 0) {
  console.error(`\n✗ ${erreurs} erreur(s)`);
  process.exit(1);
}
console.log("✓ tous les blocs se parsent, @context présent, un seul Person");
