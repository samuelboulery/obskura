# Obskura

[Voir les exemples](https://obskura.netlify.app/) · [Ouvrir l’atelier](https://obskura.netlify.app/app) · [English](README.md)

J’ai bricolé Obskura pour le plaisir. Je voulais envoyer le même prompt à deux modèles de génération d’images et voir les résultats côte à côte. Depuis, je m’en sers souvent quand j’hésite entre changer un mot et changer de modèle.

Un de mes essais préférés tient en une phrase.

> Une bougie veille une grenade ouverte sur une nappe noire, peinte à l'huile en clair-obscur.

![L’atelier en thème sombre. À côté de la bougie, GPT Image 2 a peint une grenade militaire et Nano Banana 3 une grenade aux grains rouges.](docs/screenshots/comparison-fr.webp)

Je pensais au fruit.

Quand une image me plaît, je retrouve son prompt et ses réglages en un clic. Je peux m’en servir comme référence ou lancer quatre variantes. Et si j’ai un doute sur un réglage, je peux vérifier dans la requête si le modèle le reçoit.

![Une estampe vermillon montre une comète au-dessus d’un phare. Dans l’atelier en thème clair, la fiche affiche le prompt, les réglages et la palette de couleurs.](docs/screenshots/detail-fr.webp)

Pour explorer **[Les Épreuves](https://obskura.netlify.app/#livre)**, vous n’avez pas besoin de clé API. J’ai déjà soumis six prompts à huit modèles pour que vous puissiez comparer les résultats.

Pour créer vos propres images, il vous faudra une clé API Google ou OpenAI. Obskura conserve votre clé et votre session dans votre navigateur. Les requêtes passent par le serveur d’Obskura et le fournisseur vous facture directement les images.

<details>
<summary>Lancer le projet en local avec Node.js 22 et pnpm 10</summary>

```sh
git clone https://github.com/samuelboulery/obskura.git
cd obskura
pnpm install
pnpm dev
```

Ouvrez [localhost:3000/app](http://localhost:3000/app). Vous pouvez saisir votre clé dans l’atelier à la première génération.

</details>
