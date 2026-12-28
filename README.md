# ![Portfolio](/demo/demo-portfolio.gif)

[![Netlify Status](https://api.netlify.com/api/v1/badges/34335266-2c0a-4bf7-8a84-21fca9690bf0/deploy-status)](https://app.netlify.com/projects/marcelo-schreiber/deploys)

## Portfolio

This is a portfolio website built with Astro, TypeScript, React, React Three Fiber and Tailwind CSS.

## Table of Contents

* [Demo](#demo)
* [Built with](#built-with)
* [Installation](#installation)
* [License](./LICENSE)

## Demo

Here is a working live demo:  <https://marcelo-schreiber.com>

## Built with

* [Astro](https://astro.build/) - Astro is a new kind of static site generator.
* [TypeScript](https://www.typescriptlang.org/) - Typesafe JavaScript.
* [React](https://reactjs.org/) - Front-end JavaScript library
* [React Three Fiber](https://docs.pmnd.rs/react-three-fiber) - A React renderer for Three.js.
* [Tailwind](https://tailwindcss.com/) - A utility-first CSS framework.

## Installation

1 Requirements

* [Node.js](https://nodejs.org/en/) 26 (LTS). The exact version is in `.tool-versions`, which mise and asdf read.
* [pnpm](https://pnpm.io/)

2.1 Clone the repository

```bash
git clone https://github.com/marcelo-schreiber/portfolio
```

2.2 Install dependencies

```bash
pnpm install
```

2.3 Start the development server

```bash
pnpm dev
```

## Pages

| Address | What it shows |
| --- | --- |
| `/` and `/pt/` | The 3D laptop. On phones, without WebGL or without JavaScript, the plain website |
| `/en/html/` and `/pt/html/` | The plain website, which is also what runs on the laptop's screen |

The text and the projects are in `src/data/portfolio.ts`. Add `#debug` to the address to tweak the 3D scene.

## Tests

```bash
pnpm check                              # types
pnpm exec playwright install chromium   # once
pnpm build && pnpm test                 # the built site, in a real browser
```
