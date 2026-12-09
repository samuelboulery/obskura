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
  keys: {
    ask: 'Pas encore de clé ?',
    google: 'Créer une clé Google',
    openai: 'Créer une clé OpenAI',
  },
  hero: {
    eyebrow: "Comparateur de modèles d'image · open source",
    titleA: 'Un prompt.',
    titleB: 'Huit regards.',
    lead: 'Envoyez le même prompt à huit modèles de Google et OpenAI. Comparez image, réglages et coût, puis gardez celui qui convient à votre projet.',
    open: "Ouvrir l'app",
    source: 'Voir le code',
    reassure: 'Sans compte ni abonnement. Vos clés ne sont stockées que dans votre navigateur.',
    promptLabel: 'Prompt',
    choose: "6 prompts d'exemple",
    sent: 'envoyé à 8 modèles',
    wall: 'Les huit sorties de ce prompt',
    by: 'Rendu par',
    perImage: '/ image',
    pick: 'Cochez deux images pour les comparer.',
    compareNow: (a: string, b: string) => `Comparer ${a} et ${b}`,
    left: 'gauche',
    right: 'droite',
    total: (sum: string) => `Sorties réelles, non retouchées, en 16:9 et 2K. Les huit images : ${sum} en tout, coût estimé.`,
  },
  pitch: {
    lead: "Pour choisir un modèle d'image avant de l'intégrer ou de produire une série.",
    rest: "Sans ouvrir huit onglets, sans compte ni marge d'intermédiaire : le fournisseur vous facture directement.",
  },
  compare: {
    eyebrow: 'Comparer',
    title: 'Voir ce qui change, et ce que cela coûte.',
    body: "Dans l'app, les images arrivent en paire, avec chaque écart de réglage et de coût. Essayez ici avec n'importe quelle paire.",
    left: 'À gauche',
    right: 'À droite',
    view: 'Affichage',
    side: 'Côte à côte',
    slide: 'Curseur',
    slider: 'Part visible de',
    against: 'face à',
    hint: 'Glissez le séparateur, ou utilisez les flèches du clavier.',
    setting: 'Réglage',
    gap: 'Écart',
    same: 'identique',
    different: 'différent',
    unread: 'non lu par ce modèle',
    sentAs: 'envoyé',
    count: (n: number) =>
      n === 0 ? 'Aucun écart' : n > 1 ? `${n} réglages ou coûts diffèrent` : '1 réglage ou coût diffère',
    cta: 'Comparer avec vos clés',
  },
  sheet: {
    eyebrow: 'La planche',
    title: 'Juger sur pièces. 48 images, aucune retouchée.',
    body: 'Chaque ligne est un prompt, chaque colonne un modèle. Ce que vous voyez est ce que le fournisseur a renvoyé.',
    legend: 'Modèles, dans l’ordre des colonnes',
  },
  steps: {
    eyebrow: 'Démarrer',
    title: 'Trois étapes, sans compte ni crédits prépayés.',
    items: [
      {
        title: 'Coller vos clés',
        body: 'Une clé Google, une clé OpenAI, ou les deux. Elles ne sont stockées que dans votre navigateur.',
      },
      {
        title: 'Écrire un prompt',
        body: 'Une seule fois. Format, résolution et variantes se règlent à côté, et suivent le modèle choisi.',
      },
      {
        title: 'Choisir vos modèles',
        body: 'Un seul, deux en parallèle, ou tous à la fois. Chaque image arrive avec son coût estimé. Le fournisseur vous facture directement : Obskura ne prend rien.',
      },
    ],
    cta: 'Coller une clé et essayer',
  },
  request: {
    eyebrow: 'Requête',
    title: 'Chaque modèle reçoit sa propre requête. Vous la lisez.',
    body: "Les huit modèles ne lisent pas les mêmes réglages. Changer de modèle retire ceux qu'il ignore, et le corps affiché est celui qui part, au champ près.",
    legend: 'Modèle',
    settings: 'Vos réglages',
    struckHint: 'Barré : non envoyé à ce modèle.',
    struck: 'non envoyé à ce modèle',
    ignored: 'Non lus ici',
    none: 'aucun',
    bytes: 'octets',
    bodyOf: 'Corps de la requête envoyée à',
    pricing: "Tarifs estimés, modifiables dans l'app.",
  },
  source: {
    eyebrow: 'Clés et code',
    title: 'Vos clés ne sont stockées que chez vous. Le code est ouvert.',
    body: 'Licence MIT. Pas de compte, pas de base de données. À chaque envoi, votre clé transite par la route, qui valide la requête, la transmet au fournisseur et ne garde rien.',
    route: 'Lire le code de la route',
    install: 'Démarrer en local',
  },
  foot: {
    title: "Choisir votre modèle, preuves à l'appui.",
    colophon: 'MIT © 2026 Samuel Boulery',
  },
}

export const KEY_LINKS = {
  google: 'https://aistudio.google.com/apikey',
  openai: 'https://platform.openai.com/api-keys',
}
