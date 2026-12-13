# Leon Shala · Portfolio

[Visit the site](https://leonshala.dev/) · [Career timeline](https://leonshala.dev/#resume/4) · [Engineering decisions](https://leonshala.dev/#works/decisions) · [Interactive lab](https://leonshala.dev/#ai)

This is my portfolio, with five project write-ups and nine essays about software engineering. I keep the site static and use a small amount of browser state for navigation, filters and reading position.

## Local preview

Serve the repository root with a static HTTP server, for example `python -m http.server 8080 --bind 127.0.0.1`, then visit `http://127.0.0.1:8080/`. The contact form uses Netlify Forms on the deployed site.

- `index.html`, `portfolio.css` and `app.js` contain the portfolio shell, design and navigation.
- `work/` and `writing/` include the article text and social metadata in the initial HTML. Changes to an article should also be reflected in the matching entry in `app.js`, its preview in `previews/` and the sitemap.
- `lab.js` provides the interactive controls. The simulator has its own [source repository and CI](https://github.com/leonsh10/agent-reliability-lab). The local copy in `reliability-lab/` runs in the browser without sending requests to model providers.

Run the simulator tests with `node --test reliability-lab/engine.test.js reliability-lab/experiments.test.js`.

## License

The MIT license applies only to the simulator files in [reliability-lab](./reliability-lab/LICENSE). The portfolio, CV, writing, photos, illustrations and other site content are outside that license.
