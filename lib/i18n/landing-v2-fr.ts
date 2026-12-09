/**
 * Textes de la proposition de landing « planche contact » (`/v2`).
 * Français seulement, comme `landing-fr.ts`.
 */
export const landingV2Fr = {
  meta: {
    title: "Obskura · comparateur de modèles d'image, open source",
    description:
      "Le même prompt envoyé à huit modèles d'image, côte à côte : image, réglages, coût. Open source, sans compte, avec vos propres clés.",
  },
  skip: 'Aller au contenu',
  bar: { nav: 'Liens', source: 'Code source', open: "Ouvrir l'app" },
  hero: {
    eyebrow: "Comparateur de modèles d'image · open source",
    titleA: 'Un prompt.',
    titleB: 'Huit regards.',
    lead: 'Envoyez le même prompt à huit modèles de Google et OpenAI, puis lisez ce qui diffère : image, réglages, coût.',
    open: "Ouvrir l'app",
    source: 'Voir le code',
    reassure: 'Sans compte. Vos clés restent dans votre navigateur.',
    promptLabel: 'Prompt',
    choose: 'Changer de prompt',
    sent: 'envoyé à 8 modèles',
    wall: 'Les huit sorties de ce prompt',
    by: 'Rendu par',
    perImage: '/ image',
    proof: 'Sorties réelles, non retouchées. Même prompt, mêmes réglages (16:9, 2K). Prix : coût estimé par image.',
  },
  compare: {
    eyebrow: 'Comparer',
    title: 'Deux images, et la liste de ce qui diffère.',
    body: "Dans l'app, cochez « en parallèle » : le prompt part vers deux modèles à la fois. Les images arrivent en paire, avec chaque écart de réglage et de coût.",
    left: 'À gauche',
    right: 'À droite',
    slider: 'Part visible de',
    against: 'face à',
    hint: 'Glissez le séparateur, ou utilisez les flèches du clavier.',
    setting: 'Réglage',
    gap: 'Écart',
    same: 'identique',
    different: 'différent',
    ignored: 'ignoré',
    count: (n: number) => (n > 1 ? `${n} écarts` : `${n} écart`),
    cta: 'Comparer avec vos clés',
  },
  sheet: {
    eyebrow: 'La planche',
    title: 'Six prompts, huit modèles, 48 images.',
    body: 'Chaque ligne est un prompt, chaque image un modèle. Rien de retouché : ce que vous voyez est ce que le fournisseur a renvoyé.',
  },
  steps: {
    eyebrow: 'Démarrer',
    title: 'Trois étapes, sans compte.',
    items: [
      {
        title: 'Coller vos clés',
        body: 'Une clé Google, une clé OpenAI, ou les deux. Elles restent dans le stockage de votre navigateur.',
      },
      {
        title: 'Écrire un prompt',
        body: 'Une seule fois. Format, résolution et variantes se règlent à côté, et suivent le modèle choisi.',
      },
      {
        title: 'Choisir deux modèles',
        body: 'Les images arrivent côte à côte, avec le coût estimé de chacune. Le fournisseur vous facture directement : Obskura ne prend rien.',
      },
    ],
  },
  request: {
    eyebrow: 'Requête',
    title: 'Chaque modèle reçoit sa propre requête. Vous la lisez.',
    body: "Les huit modèles ne lisent pas les mêmes réglages. Changer de modèle retire ceux qu'il ignore, et le corps affiché est celui qui part, au champ près.",
    legend: 'Modèle',
    settings: 'Vos réglages',
    struck: 'ignoré par ce modèle',
    ignored: 'Ignorés ici',
    none: 'aucun',
    bytes: 'octets',
    bodyOf: 'Corps de la requête envoyée à',
    pricing: 'Tarifs estimés, modifiables dans l\'app.',
  },
  source: {
    eyebrow: 'Clés et code',
    title: 'Vos clés restent chez vous. Le code est ouvert.',
    body: 'Licence MIT. Pas de compte, pas de base de données : la route valide la requête, la transmet au fournisseur et ne garde rien.',
    route: 'Lire le code de la route',
    install: 'Démarrer en local',
  },
  foot: {
    title: 'Comparer vos modèles, avec votre prompt.',
    colophon: 'MIT © 2026 Samuel Boulery',
  },
}
