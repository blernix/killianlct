import { logos } from "@/content/logos";

/* Bandeau infini des outils que Killian peut brancher (logos Simple Icons en
   monochrome os + son sceau pour Hermes). Boucle sans couture : la liste est
   répétée deux fois et la piste défile de -50 %. Pause au survol ; mouvement
   réduit : liste statique qui passe à la ligne. Décoratif : aria-hidden sur
   la copie, chaque item porte son nom lisible. */
const TOUS = [
  { nom: "Hermes", img: "/logos/hermes.png" },
  ...logos.map((l) => ({ nom: l.nom, inner: l.inner, cle: l.cle })),
];

export function LogosMarquee() {
  const boucle = [...TOUS, ...TOUS];
  return (
    <div className="v8-logos">
      <ul className="v8-logos-piste">
        {boucle.map((l, i) => (
          <li
            className="v8-logo"
            key={`${l.cle || l.nom}-${i}`}
            aria-hidden={i >= TOUS.length ? "true" : undefined}
          >
            {l.img ? (
              <img src={l.img} alt="" width="24" height="24" />
            ) : (
              <svg
                viewBox="0 0 24 24"
                fill="currentColor"
                aria-hidden="true"
                dangerouslySetInnerHTML={{ __html: l.inner }}
              />
            )}
            <span>{l.nom}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
