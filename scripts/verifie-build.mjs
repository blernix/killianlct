// Garde-fou du build : aucun secret ne doit se retrouver dans le bundle exporté.
//
// Pourquoi : le site est un export statique, tout ce qui entre dans le bundle est
// lisible par n'importe qui. L'ancienne version exigeait les clés EmailJS (écrites
// en dur par NEXT_PUBLIC_*). Depuis la bascule sur l'API Brevo, le front n'a plus
// aucune clé : ce script vérifie donc l'inverse — qu'il n'en reste aucune.
//
// Lancé automatiquement après `next build` (script "build" de package.json).
// Sortie 1 = build refusé.

import fs from "node:fs";
import path from "node:path";

const RACINE = process.cwd();
const OUT = path.join(RACINE, "out");

/* Motifs interdits dans tout le dossier exporté (JS, HTML, CSS, XML). */
const INTERDITS = [
  { motif: "xkey" + "sib-", quoi: "clé API Brevo" },
  { motif: "BREVO_" + "API_KEY", quoi: "nom de secret Brevo" },
  { motif: "NEXT_" + "PUBLIC_", quoi: "variable exposée au navigateur" },
  { motif: "@email" + "js/browser", quoi: "import EmailJS" },
  { motif: "email" + "js.send", quoi: "appel EmailJS" },
];

/* Contrôles positifs : sans eux, un export vide passerait le test des interdits. */
const ATTENDUS = [{ motif: "/api/" + "contact", quoi: "URL de l'API de contact" }];

function refuser(titre, details) {
  console.error("\n✗ BUILD REFUSÉ — " + titre);
  for (const ligne of details) console.error("  " + ligne);
  console.error("");
  process.exit(1);
}

function fichiers(dossier, acc = []) {
  for (const entree of fs.readdirSync(dossier, { withFileTypes: true })) {
    const chemin = path.join(dossier, entree.name);
    if (entree.isDirectory()) fichiers(chemin, acc);
    else acc.push(chemin);
  }
  return acc;
}

if (!fs.existsSync(OUT)) {
  refuser("dossier out/ introuvable — le build a-t-il bien exporté ?", []);
}

const binaires = /\.(webp|jpe?g|png|gif|ico|svg|woff2?|ttf|mp4)$/i;
const fichiersExportes = fichiers(OUT).filter((f) => !binaires.test(f));
let octets = 0;
const contenus = [];

for (const fichier of fichiersExportes) {
  const contenu = fs.readFileSync(fichier, "utf8");
  octets += contenu.length;
  contenus.push(contenu);
  const relatif = path.relative(OUT, fichier);
  for (const { motif, quoi } of INTERDITS) {
    if (contenu.includes(motif)) {
      refuser("un secret a fui dans le bundle exporté.", [
        `${quoi} trouvé dans out/${relatif}`,
        "Le front ne porte aucune clé : l'envoi passe par POST /api/contact.",
      ]);
    }
  }
}

const tout = contenus.join("\n");
const manquants = ATTENDUS.filter(({ motif }) => !tout.includes(motif));
if (manquants.length) {
  refuser(
    "le bundle ne contient pas ce qu'il devrait contenir.",
    manquants.map(
      ({ quoi }) => `${quoi} absent de out/ : le formulaire ne peut pas envoyer.`
    )
  );
}

console.log(
  `✓ Aucun secret dans out/ (${fichiersExportes.length} fichiers, ${Math.round(octets / 1024)} ko) — ` +
    "POST /api/contact présent, aucune clé Brevo, aucune trace EmailJS."
);
