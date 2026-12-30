<div align="center">
  <img src="app/icon.svg" width="64" height="64" alt="">
  <h1>Obskura</h1>
  <p>An open-source workshop for generating images and comparing how AI models interpret the same prompt.</p>
  <p>
    <a href="https://obskura.netlify.app/">Landing page</a> ·
    <a href="https://obskura.netlify.app/app">Open the workshop</a> ·
    <a href="README.fr.md" lang="fr">Français</a>
  </p>
</div>

![GPT Image 2 and Nano Banana 3 interpret the same French prompt differently. One paints a hand grenade beside a candle, the other a pomegranate.](docs/screenshots/comparison-en.webp)

## Local installation

Requires **Node.js 22** and **pnpm 10.12.1**.

```sh
git clone https://github.com/samuelboulery/obskura.git
cd obskura
pnpm install --frozen-lockfile
pnpm dev
```

Open [localhost:3000](http://localhost:3000) to browse the examples or [localhost:3000/app](http://localhost:3000/app) to start with a blank prompt. No `.env` file is required.

## Compare two models

The landing page shows six prompts rendered by eight models. You can compare all 48 images without an API key.

1. In the workshop, open **Keys** and add a [Google AI Studio](https://aistudio.google.com/apikey) key for Nano Banana or an [OpenAI](https://platform.openai.com/api-keys) key for GPT Image. Add both to compare providers.
2. In the model menu, choose the first model and check **in parallel** next to the second.
3. Enter a prompt and click **Generate**. The two images appear side by side. Select either image to view its settings, use it as a reference or generate four variations.

Obskura stores your keys and session in your browser. Each generation request goes through the Obskura server with the selected provider’s API key. The provider bills you directly.

![A woodblock print of a comet above a lighthouse, with its prompt, model settings and colour palette.](docs/screenshots/detail-en.webp)

## License

[MIT](LICENSE) © 2026 Samuel Boulery
