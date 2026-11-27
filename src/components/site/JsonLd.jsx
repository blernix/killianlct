// Affichage d'un bloc JSON-LD. Un seul endroit, pour que tous les blocs aient
// le même rendu et qu'aucun ne parte avec un @context en double.
export function JsonLd({ donnees }) {
  return (
    <script
      type="application/ld+json"
      // Contenu construit par nos soins, jamais issu d'une saisie utilisateur.
      dangerouslySetInnerHTML={{ __html: JSON.stringify(donnees) }}
    />
  );
}
