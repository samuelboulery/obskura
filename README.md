# Obskura

[Browse the examples](https://obskura.netlify.app/) · [Open the workshop](https://obskura.netlify.app/app) · [Français](README.fr.md)

I made Obskura for fun. I wanted to give two AI image models the same prompt and see the results side by side. I still use it whenever I’m torn between tweaking a few words and switching models.

One of my favourite surprises came from this prompt in French.

> Une bougie veille une grenade ouverte sur une nappe noire, peinte à l'huile en clair-obscur.

![Obskura in dark mode. GPT Image 2 painted a hand grenade beside a candle. Nano Banana 3 painted a split pomegranate.](docs/screenshots/comparison-en.webp)

In French, *grenade* can mean a pomegranate or a hand grenade. I meant the fruit.

When I like an image, I can pull up its prompt and settings, use it as a reference or try four variations. When a setting seems to do nothing, I can check whether it even made it into the request.

![Obskura in light mode. A vermilion print of a comet above a lighthouse sits beside its prompt, model settings and colour palette.](docs/screenshots/detail-en.webp)

You can explore **[Les Épreuves](https://obskura.netlify.app/#livre)** without an API key. I’ve already run six prompts through eight models so you can compare the results.

To generate your own images, you’ll need a Google or OpenAI API key. Obskura saves your key and session in your browser. Requests go through Obskura’s server to the provider, who bills you directly.

<details>
<summary>Run locally with Node.js 22 and pnpm 10</summary>

```sh
git clone https://github.com/samuelboulery/obskura.git
cd obskura
pnpm install
pnpm dev
```

Open [localhost:3000/app](http://localhost:3000/app). You can enter your key in the workshop the first time you generate an image.

</details>
