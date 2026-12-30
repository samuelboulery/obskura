<div align="center">
  <img src="app/icon.svg" width="64" height="64" alt="">
  <h1>Obskura</h1>
  <p>Un atelier open source pour générer des images par IA et comparer plusieurs modèles avec un même prompt.</p>
  <p>
    <a href="https://obskura.netlify.app/">Landing page</a> ·
    <a href="https://obskura.netlify.app/app">Ouvrir l’atelier</a> ·
    <a href="README.md" lang="en">English</a>
  </p>
</div>

![Pour le même prompt, GPT Image 2 peint une grenade militaire près d’une bougie et Nano Banana 3 une grenade aux grains rouges.](docs/screenshots/comparison-fr.webp)

## Installation locale

Utilisez **Node.js 22** et **pnpm 10.12.1**.

```sh
git clone https://github.com/samuelboulery/obskura.git
cd obskura
pnpm install --frozen-lockfile
pnpm dev
```

Ouvrez [localhost:3000](http://localhost:3000) pour parcourir les exemples ou [localhost:3000/app](http://localhost:3000/app) pour accéder directement à l’atelier. Aucun fichier `.env` n’est nécessaire.

## Comparer deux modèles

La landing page présente six prompts illustrés par huit modèles. Vous pouvez comparer les 48 images sans clé API.

1. Dans l’atelier, ouvrez **Clés** et ajoutez une clé [Google AI Studio](https://aistudio.google.com/apikey) pour Nano Banana ou [OpenAI](https://platform.openai.com/api-keys) pour GPT Image. Pour comparer les deux fournisseurs, ajoutez les deux clés.
2. Dans le menu des modèles, choisissez le premier modèle, puis cochez **en parallèle** à côté du second.
3. Saisissez un prompt et cliquez sur **Générer**. Les deux images s’affichent côte à côte. Sélectionnez une image pour retrouver ses réglages, l’utiliser comme référence ou lancer quatre variantes.

Obskura conserve vos clés et votre session dans votre navigateur. Chaque requête de génération passe par le serveur d’Obskura avec la clé du fournisseur choisi. Celui-ci vous facture directement les images.

![Une estampe représentant une comète au-dessus d’un phare, accompagnée du prompt, des réglages et de la palette de couleurs.](docs/screenshots/detail-fr.webp)

## Licence

[MIT](LICENSE) © 2026 Samuel Boulery
