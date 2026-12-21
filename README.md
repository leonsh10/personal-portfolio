# Leon Shala · Portfolio

[Visit the site](https://leonshala.dev/) · [Career timeline](https://leonshala.dev/#resume/4) · [Engineering decisions](https://leonshala.dev/#works/decisions) · [Interactive lab](https://leonshala.dev/#ai)

This is my portfolio, with six project write-ups and ten essays about software engineering. I keep the site static and use a small amount of browser state for navigation, filters and reading position.

[![Desktop homepage showing the introduction, navigation and link to the reliability lab](./previews/portfolio-home.jpg)](https://leonshala.dev/)

## Tracebench

I ran three support requests through Qwen3 with two different prompts. [Replay the benchmark](https://leonsh10.github.io/tracebench/?run=qwen3) or [read why the release was blocked](https://leonshala.dev/work/tracebench/). The [source and reproduction steps](https://github.com/leonsh10/tracebench/tree/main/docs/benchmarks/qwen3-1.7b) are on GitHub. The [workspace article](https://leonshala.dev/writing/wrong-workspace/) uses the separate 16-case demo.

## Explore the lab

[Send a duplicate request](https://leonshala.dev/#ai/playground/duplicate) to see what happens when two calls share the same refund key. The trace shows which policy the agent retrieved, which tool ran and how the final reply was checked.

![The simulated request completes with a single refund after a duplicate is blocked](./previews/refund-trace.jpg)

## Local preview

Serve the repository root with a static HTTP server, for example `python -m http.server 8080 --bind 127.0.0.1`, then visit `http://127.0.0.1:8080/`. The contact form uses Netlify Forms on the deployed site.

- `index.html`, `portfolio.css` and `app.js` contain the portfolio shell, design and navigation.
- `work/` and `writing/` include the article text and social metadata in the initial HTML. Changes to an article should also be reflected in the matching entry in `app.js`, its preview in `previews/` and the sitemap.
- `lab.js` provides the interactive controls. The simulator has its own [source repository and CI](https://github.com/leonsh10/agent-reliability-lab). The local copy in `reliability-lab/` runs in the browser without sending requests to model providers.

Run the simulator tests with `node --test reliability-lab/engine.test.js reliability-lab/experiments.test.js`.

## License

The MIT license applies only to the simulator files in [reliability-lab](./reliability-lab/LICENSE). The portfolio, CV, writing, photos, illustrations and other site content are outside that license.
