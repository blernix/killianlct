import Link from "next/link";

export const metadata = {
  title: "Trois directions de couleur — aperçu",
  description: "Comparatif visuel des trois pistes de palette pour la refonte.",
  robots: { index: false, follow: false },
};

const VAGUE_1 =
  "M0 250C200 150 400 50 600 100C800 150 1000 350 1200 300C1400 250 1600 150 1800 250V500H0V250Z";
const VAGUE_2 =
  "M0 250C200 200 400 100 600 150C880 200 1000 350 1200 300C1400 250 1600 200 1800 250V500H0V250Z";

function Ecran({ theme }) {
  return (
    <div className="th-ecran">
      <div className="th-halo" aria-hidden="true" />
      <div className="th-scene">
        <p className="th-kicker">Killian Lecrut — développeur web · Guadeloupe</p>
        <h2 className="th-titre">Des sites qui travaillent.</h2>
        <p className="th-sous">
          Vitrine, boutique en ligne, prise de rendez-vous. Je conçois et code
          chaque site moi-même, pour les artisans, les commerçants et les
          indépendants.
        </p>
        <div className="th-btns">
          <span className="th-btn">Parler de mon projet</span>
          <span className="th-btn-sec">Voir quelques réalisations</span>
        </div>

        <div className="th-rangee">
          <div className="th-carte">
            <span className="th-carte-num">01 — Soins holistiques · Guadeloupe</span>
            <strong className="th-carte-nom">Terrasigne</strong>
            <span className="th-carte-texte">
              Prise de rendez-vous en ligne reliée à l’agenda de la praticienne.
            </span>
            <span className="th-lien">Ouvrir terrasigne.fr ↗</span>
          </div>
          <div className="th-brise" aria-hidden="true">
            <span className="th-brise-titre">La brisure</span>
            <span className="th-brise-note">arc du héros</span>
          </div>
        </div>

        <div className="th-vagues" aria-hidden="true">
          <svg viewBox="0 0 1800 500" preserveAspectRatio="none">
            <path d={VAGUE_1} className="th-v1" />
            <path d={VAGUE_2} className="th-v2" />
          </svg>
        </div>
      </div>
    </div>
  );
}

const THEMES = [
  {
    id: "a",
    nom: "A — Marine & os",
    desc: "L’accent est un bleu marine clair et désaturé qui éclaire le noir sans crier. Les volumes prennent le marine nuit, les bordures et les vagues passent en os.",
    jetons: [
      ["#0b0c0b", "encre — fond"],
      ["#f2efe7", "os — texte"],
      ["#9db8dc", "accent — boutons, repères (9,6:1)"],
      ["#12233f", "marine nuit — surfaces"],
      ["#1a3050", "marine — plans, halo"],
    ],
  },
  {
    id: "b",
    nom: "B — Monochrome graphite",
    desc: "Zéro couleur : l’os porte les boutons, les liens et les repères ; le relief vient des surfaces graphite et d’un filet clair en haut des cartes.",
    jetons: [
      ["#0b0c0b", "encre — fond"],
      ["#f2efe7", "os — texte et accent (17:1)"],
      ["#1a1c1b", "graphite — surfaces"],
      ["#232624", "graphite clair — plans"],
      ["#ffffff", "blanc — halo, filets"],
    ],
  },
  {
    id: "c",
    nom: "C — Bleu nuit profond",
    desc: "Le marine porte le décor (panneaux, halo, vagues) ; le blanc porte l’action ; le bleu clair reste réservé aux liens et aux chiffres (7,9:1).",
    jetons: [
      ["#0b0c0b", "encre — fond"],
      ["#f2efe7", "os — texte et boutons"],
      ["#0f1d33", "bleu nuit — panneaux"],
      ["#1a3050", "marine — halo, vagues"],
      ["#7fa6e0", "bleu clair — liens, chiffres (7,9:1)"],
    ],
  },
  {
    id: "c2",
    nom: "C′ — Bleu nuit plus foncé",
    desc: "Même rôle que C, mais les panneaux descendent presque au niveau du noir (contraste réduit, accepté) : la carte et les panneaux se devinent au marine plus qu’ils ne s’affirment, ce sont les bordures os et les boutons blancs qui structurent.",
    jetons: [
      ["#0b0c0b", "encre — fond"],
      ["#f2efe7", "os — texte et boutons"],
      ["#0a1424", "bleu nuit — panneaux"],
      ["#12233f", "marine — plans, halo"],
      ["#7fa6e0", "bleu clair — liens, chiffres (7,9:1)"],
    ],
  },
];

export default function Page() {
  return (
    <main className="th-page">
      <div className="th-wrap">
        <p className="th-retour">
          <Link href="/">← Retour à l’accueil</Link>
        </p>
        <h1 className="th-page-titre">Trois directions de couleur</h1>
        <p className="th-page-intro">
          Même contenu, même mise en page, même typo : seule la palette change.
          Pas d’animation ici — juste de quoi comparer les contrastes, les
          bordures et les vagues.
        </p>

        {THEMES.map((t) => (
          <section key={t.id} className={`th th-${t.id}`}>
            <header className="th-tete">
              <h2>{t.nom}</h2>
              <p>{t.desc}</p>
              <ul className="th-palette">
                {t.jetons.map(([hex, role]) => (
                  <li key={hex}>
                    <i style={{ background: hex }} />
                    <code>{hex}</code>
                    <span>{role}</span>
                  </li>
                ))}
              </ul>
            </header>
            <Ecran theme={t.id} />
          </section>
        ))}

        <section className="th th-verre">
          <header className="th-tete">
            <h2>Effet verre — glassmorphisme</h2>
            <p>
              Même base encre + bleu marine, avec des panneaux en verre dépoli
              sur des lueurs de fond. À voir comme un aperçu : c’est une couche
              qu’on peut poser ponctuellement (fiche projet, carte d’offre,
              barre de nav) plus qu’un thème entier.
            </p>
          </header>
          <div className="th-verre-ecran">
            <span className="th-blob b1" aria-hidden="true" />
            <span className="th-blob b2" aria-hidden="true" />
            <span className="th-blob b3" aria-hidden="true" />
            <div className="th-verre-carte">
              <p className="th-kicker">Offre · Site vitrine</p>
              <h3>Des sites qui travaillent.</h3>
              <p>
                Vitrine, boutique en ligne, prise de rendez-vous — un seul
                interlocuteur, code et domaine chez vous.
              </p>
              <div className="th-btns">
                <span className="th-btn">Parler de mon projet</span>
                <span className="th-btn-sec">Voir les offres</span>
              </div>
            </div>
            <div className="th-verre-petite">
              <span className="th-carte-num">01 — Soins holistiques · Guadeloupe</span>
              <strong>Terrasigne</strong>
              <span className="th-lien">Ouvrir terrasigne.fr ↗</span>
            </div>
          </div>
        </section>

        <section className="th th-liquide">
          <header className="th-tete">
            <h2>Verre liquide — réfraction (façon iOS 26)</h2>
            <p>
              Ce n’est pas du verre dépoli : ici la matière est une lentille.
              Bord épais avec reflet spéculaire en haut, liseré bleu de
              réfraction à l’intérieur, ombre portée courte — et le fond se
              décale légèrement à travers la lentille. C’est ce que fait
              « Liquid Glass Tab Bar » (floodesign) : il repeint le fond à
              l’intérieur de la lentille avec un décalage, sans flou.
            </p>
          </header>
          <div className="lg-scene">
            <div className="lg-bar">
              <span className="lg-onglet lg-actif">Accueil</span>
              <span className="lg-onglet">Offres</span>
              <span className="lg-onglet">Réalisations</span>
              <span className="lg-onglet">Contact</span>
              <span className="lg-lentille" aria-hidden="true" />
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
