<p align="center">
  <img src="public/images/banner.webp" alt="Bruce Investigates" width="100%" />
</p>

<h1 align="center">Bruce Investigates</h1>
<p align="center"><em>A picture book about a pug who takes his work seriously.</em></p>

<p align="center">
  <a href="https://bytiagodev.github.io/bruce-investigates/">Read the book</a>
</p>

---

## The case

Bruce is my pug. When the house is empty, he takes his job as head of security very seriously. This is a short digital picture book about what happens when he works out that the treats have been moved and the owners are the prime suspects.

He searches the kitchen floor, the sofa cushions and the cupboard under the sink. Something falls. Bruce did not do that.

<p align="center">
  <img src="public/images/bruce-standing-left.webp" alt="Bruce on the case" height="180" />
</p>

## The evidence

Thirteen pictures with the words underneath, between a cover and a last page. Each turn shows one picture, as large as the window allows, so the next page never gives away the joke. I wrote the story and directed the illustrations, which are AI-generated, keeping the camera low to match how Bruce actually sees a room.

You pick English or Portuguese on the cover, and you can switch on any page without losing your place. Pages turn with the buttons, the arrow keys, a click, a drag or a swipe. If your device asks for less motion, the page changes without turning. Every turn plays a paper sound that is generated in the browser instead of loaded as a file, and one button turns it off.

<p align="center">
  <img src="public/images/bruce-sitting-left.webp" alt="Bruce" height="160" />
</p>

## The subject

<p align="center">
  <img src="public/images/bruce-sitting-right.webp" alt="Bruce" height="180" />
</p>

Bruce is my actual dog. As coding became a bigger part of my life, I wanted him to be represented in the things I make. This repository is for him more than anything else. If other people enjoy it, that is a bonus, but mostly it is here to celebrate a very good boy.

## The paperwork

<p align="center">
  <img src="public/images/bruce-standing-side.webp" alt="Bruce" height="160" />
</p>

A static site on GitHub Pages, built with React and Vite, with `react-pageflip` turning the pages and plain CSS for the styling. `src/utils/layout.js` works out the page from the window: words under the picture, or beside it on a phone held sideways. The story, both languages and the picture descriptions live in `src/data/spreads.js`.

```
npm install
npm run dev      # start the book on your computer
npm test         # check the story and the page sizes
npm run lint
npm run build
```

Every push to `main` runs the lint, the tests and the build, then deploys.

## Credits

Concept, writing, art direction and build by [Tiago Teixeira](https://bytiago.com/en/). Illustrations generated with AI.

Bruce, for being a lovely and loyal boy who never fails to brighten my day.

---

<p align="center">
  <img src="public/images/bruce-sitting-front.webp" alt="Bruce" height="140" />
</p>

<p align="center"><em>He is a very good boy.</em></p>
