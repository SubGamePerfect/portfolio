# Portfolio of Chris Allmon

This repo serves as both a portfolio piece, and experimentation sandbox. please enjoy the aesthetic nature of the site but dont judge me too harshly for the messiness of the code, its all about trying new things <3

## Hosted at a <https://allmon.digital>

The projects cube shows [Jeopardy!](https://jeopardy.allmon.digital/), Spotter.gg, Escape Overseer, and UNHhhh in that order. The Jeopardy! preview shows a three-player lobby, the game board, a selected clue, and the player buzzer.

On the home page, use a horizontal trackpad swipe, Shift + mouse wheel, or drag to move through the Clients carousel. The site suppresses horizontal browser navigation gestures while the cursor is over the Clients section, even when the page scrolls under a stationary cursor. Vertical page scrolling is unaffected.

Client profiles slide in from the side of the navigation arrow you select and respect reduced-motion settings. On short screens, scroll to read the full profile.

## 🧞 Commands

All commands are run from the root of the project, from a terminal:

| Command                   | Action                                           |
| :------------------------ | :----------------------------------------------- |
| `npm install`             | Installs dependencies                            |
| `npm run dev`             | Starts local dev server at `localhost:4321`      |
| `npm run build`           | Build your production site to `./dist/`          |
| `npm run preview`         | Preview your build locally, before deploying     |
| `npm run astro ...`       | Run CLI commands like `astro add`, `astro check` |
| `npm run astro -- --help` | Get help using the Astro CLI                     |
