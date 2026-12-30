import type { Subject } from '@/lib/landing/proofs'

type Edition = { title: string; question: string; alts: string[] }

// Les descriptions suivent printOrder et décrivent les sorties, pas la consigne.
const editions: Record<Subject, Edition> = {
  comete: {
    title: 'Estampe',
    question: 'Où passe la comète par rapport au phare ?',
    alts: [
      'Comète d’or au ras de la lanterne rouge, au-dessus des falaises',
      'Comète plongeant vers une mer bleue et blanche, phare sur la droite',
      'Phare à gauche, face à la comète qui descend sur la mer sombre',
      'Flammes en volutes au-dessus des vagues, dans une marge calligraphiée',
      'Phare presque noir souligné de rouge sous une traînée dorée',
      'Lune basse derrière les montagnes, comète au-dessus du phare',
      'Comète blanche dans un ciel sombre, texte vertical en marge gauche',
      'Phare d’or à gauche sous un ciel rouge, comète à droite',
    ],
  },
  bougie: {
    title: 'Huile',
    question: 'Que voit chaque modèle dans le mot « grenade » ?',
    alts: [
      'Grenade ouverte sur un linge noir, grains éparpillés devant la bougie',
      'Grenade aux grains rubis tournée vers la flamme, sur un drapé gris',
      'Grenade sur un bougeoir doré, un quartier s’en détache',
      'Grenade coupée en deux et grains sur une nappe sous une bougie',
      'Grenade militaire ouverte près d’une bougie sur fond brun',
      'Demi-grenade rouge posée devant un pan de velours à la lueur d’une bougie',
      'Grenade ouverte sur de grands plis argentés près d’une fenêtre',
      'Gros plan sur une grenade fendue et une bougie dont la cire a coulé',
    ],
  },
  serre: {
    title: 'Pastel',
    question: 'Jusqu’où la lumière de la serre éclaire-t-elle la neige ?',
    alts: [
      'Serre dorée au toit ouvragé sous une neige drue',
      'Serre éclairée dans une clairière, arbres à l’horizon',
      'Serre aux montants jaunes, neige bleue et ciel noir',
      'Serre vitrée dans la neige au bord d’une forêt sombre',
      'Serre éclairée de l’intérieur sous un ciel gris',
      'Serre jaune sous des branches chargées de neige',
      'Petite serre entourée de sapins à la nuit tombée',
      'Serre orange et jaune sous de larges branches nues',
    ],
  },
  cuisine: {
    title: 'Portrait',
    question: 'Quelle place reste-t-il pour la cuisine autour de ce rire ?',
    alts: [
      'Femme qui rit sous une ampoule, de face dans la lumière orangée',
      'Femme qui rit à table dans la lumière dorée d’une cuisine',
      'Femme en chemise noire sous une ampoule dans une cuisine sombre',
      'Femme aux cheveux gris qui rit à une table garnie de plats',
      'Femme riant sous une lampe à abat-jour blanc',
      'Femme au gilet rouge dans une cuisine ancienne',
      'Femme de profil près d’une fenêtre, sous une ampoule',
      'Rire en noir et blanc sous une ampoule nue',
    ],
  },
  bulle: {
    title: 'Macro',
    question: 'À quel instant la bulle commence-t-elle à éclater ?',
    alts: [
      'Bulle translucide fendue sur la droite, reflets blancs',
      'Bulle ronde et sombre, petite déchirure sur la gauche',
      'Bulle irisée encore presque intacte sur un fond noir',
      'Bulle rose et bleue éclatant en une pluie de gouttes',
      'La moitié droite d’une bulle disparaît en poussière d’eau',
      'Bulle moitié verre, moitié pluie de points lumineux',
      'Bulle aux reflets violets, gouttes projetées vers la droite',
      'Une première fissure sur le bord d’une bulle aux reflets jaune et violet',
    ],
  },
  allumette: {
    title: 'Argentique',
    question: 'Quelle part du visage la flamme laisse-t-elle dans l’ombre ?',
    alts: [
      'Garçon face à la flamme entre ses deux mains, visage éclairé par le bas',
      'Garçon penché sur une allumette près d’un mur, de profil',
      'Garçon aux yeux baissés dans la pénombre, flamme au premier plan',
      'Garçon protégeant la flamme au crépuscule devant des arbres',
      'Visage dans la pénombre, une allumette près de la bouche',
      'Garçon qui approche la main de la flamme dans le noir',
      'Garçon devant un feuillage sombre tenant une allumette dans ses mains',
      'Portrait serré en noir et blanc, flamme sur le côté du visage',
    ],
  },
}

export const proofsFr = {
  editions,
  meta: {
    title: 'Obskura — Générer et comparer des images par IA',
    description: 'Un prompt, huit modèles au choix. Générez deux images en parallèle, comparez les réglages et le coût estimé de chaque rendu. Open source et sans compte Obskura.',
  },
  nav: { home: 'Obskura, haut de page', about: 'Comment ça marche', source: 'Code source', open: 'Ouvrir l’atelier' },
  hero: {
    first: 'Un prompt.', second: 'Huit visions.',
    lead: 'Choisissez deux modèles d’IA parmi huit. Obskura leur envoie le même prompt en parallèle. Comparez les images et retravaillez votre préférée.',
    compare: 'Comparer deux tirages',
    group: 'Feuilleter les tirages avec les flèches du clavier ou par glissement',
    previous: 'Tirage précédent', next: 'Tirage suivant',
    pick: 'Mettre au premier plan', inspect: 'Agrandir le tirage',
  },
  book: {
    title: 'Le face-à-face.',
    series: 'Choisir une série', side: ['Premier modèle', 'Second modèle'],
    copy: 'Copier le prompt', copied: 'Prompt copié', select: 'Texte sélectionné, utilisez la commande Copier.',
    failure: 'Tirage indisponible. Réessayer',
    preview: 'Agrandir', close: 'Fermer', other: 'Voir l’autre tirage', full: 'Tirages en grand format',
    keep: 'Garder ce duo', try: 'Essayer ce duo',
  },
  workshop: {
    title: 'Derrière les deux images.',
    intro: 'Chaque modèle interprète vos réglages à sa façon. Obskura montre ce que chacun reçoit et estime le prix des images avant de les générer.',
    peek: 'Voir l’atelier en grand', caption: 'La série Estampe dans l’atelier',
    alt: 'L’atelier Obskura avec la série à gauche, les deux estampes au centre et leurs différences à droite.',
    settings: 'Comparer les réglages', requested: 'Réglage', ignored: 'Non transmis',
    values: { allow_adult: 'Adultes', allow_all: 'Tous âges', medium: 'Moyenne', auto: 'Auto', png: 'PNG' } as Record<string, string>,
    priceNote: 'Tarifs indicatifs par image, modifiables dans l’atelier.',
    raw: 'Voir les deux requêtes', detail: 'Voici les requêtes qu’Obskura construirait avec ce prompt et ces réglages. Les images du livre ont été générées à l’avance.',
    reference: 'Repartir d’un tirage', referenceText: 'Un cadrage vous plaît, mais la lumière est trop dure ? Gardez l’image comme référence de sujet ou de style. Changez quelques mots, puis lancez quatre variantes.',
    export: 'Emporter la série', exportText: 'Sélectionnez vos images et exportez-les en PNG, en JPEG ou dans leur format d’origine. Un fichier joint conserve le prompt et les réglages de chaque tirage.',
    local: 'Travailler sans compte', localText: 'Obskura est open source. Votre session reste dans ce navigateur. Vous pouvez aussi télécharger le code et héberger votre propre atelier.',
  },
  end: {
    title: 'À vous de voir.',
    note: 'Retrouvez ce prompt et ces deux modèles dans l’atelier. Pour générer, utilisez vos clés API. Google et OpenAI vous facturent directement les images.',
    github: 'GitHub · Licence MIT', back: 'Haut de page',
  },
}
