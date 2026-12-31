# Leon Shala · Portfolio

[Visit the site](https://leonshala.dev/) · [Career timeline](https://leonshala.dev/#resume/4) · [Engineering decisions](https://leonshala.dev/#works/decisions) · [Interactive lab](https://leonshala.dev/#ai)

This is my portfolio, with eight project write-ups and eleven essays about software engineering. I keep the site static and use a small amount of browser state for navigation, filters and reading position.

[![Desktop homepage showing the introduction, navigation and link to the reliability lab](./previews/portfolio-home.jpg)](https://leonshala.dev/)

## Tracebench

A mute call sent 14 minutes. I changed the reply to say 40 and my original checks still passed. [Try the new comparison](https://leonsh10.github.io/tracebench/?run=consistency), [replay the original Qwen3 run](https://leonsh10.github.io/tracebench/?run=qwen3) or [see how the same prompts handled eight new requests](https://leonsh10.github.io/tracebench/?run=holdout). The [case study](https://leonshala.dev/work/tracebench/) explains what the checks can miss.

## Agent Reliability Lab

[Replay a crash](https://leonshala.dev/#ai/playground/recovery) or [read about the experiment](https://leonshala.dev/work/agent-reliability-lab/). The walkthrough illustrates two orders from the [Node.js and SQLite demo](https://github.com/leonsh10/agent-reliability-lab#run-it-locally). Run the standalone repository to start real worker processes. The browser version uses fictional data.

[Send a duplicate request](https://leonshala.dev/#ai/playground/duplicate) to see what happens when two calls share the same refund key. The trace shows which policy the agent retrieved, which tool ran and how the final reply was checked.

[![The app shows a pending order while the simulated provider has receipt #2 for one $39 refund.](./previews/sqlite-recovery.jpg)](https://leonshala.dev/#ai/playground/recovery)

## StillTrue

Try the [npm package](https://www.npmjs.com/package/@leonsh10/stilltrue) with Node.js 22+. The example uses a sample repo and leaves your files alone.

```sh
npx @leonsh10/stilltrue@latest --example
```

[Would I let my own tool block a pull request?](https://leonshala.dev/writing/stilltrue-pull-requests/) covers the [80-project review](https://github.com/leonsh10/stilltrue/tree/main/benchmark#reproduce-the-comparison) and the [interactive pull request example](https://leonsh10.github.io/stilltrue/#pull-request).

[Fix three stale instructions in the demo](https://leonsh10.github.io/stilltrue/) or [read why some findings block a pull request and others need a second look](https://leonshala.dev/work/stilltrue/). The [CLI and GitHub Action](https://github.com/leonsh10/stilltrue) use the same checks as the playground. I run StillTrue on every push and pull request in [Tracebench](https://github.com/leonsh10/tracebench/blob/main/.github/workflows/test.yml#L6-L16) and [Agent Reliability Lab](https://github.com/leonsh10/agent-reliability-lab/blob/main/.github/workflows/test.yml#L6-L16).

## Local preview

Serve the repository root with a static HTTP server, for example `python -m http.server 8080 --bind 127.0.0.1`, then visit `http://127.0.0.1:8080/`. The contact form uses Netlify Forms on the deployed site.

- `index.html`, `portfolio.css` and `app.js` contain the portfolio shell, design and navigation.
- `work/` and `writing/` include the article text and social metadata in the initial HTML. Changes to an article should also be reflected in the matching entry in `app.js`, its preview in `previews/` and the sitemap.
- `lab.js` provides the interactive controls. The simulator has its own [source repository and CI](https://github.com/leonsh10/agent-reliability-lab). The local copy in `reliability-lab/` runs in the browser without sending requests to model providers.

Run the simulator tests with `node --test reliability-lab/engine.test.js reliability-lab/experiments.test.js`.

## License

The MIT license applies only to the simulator files in [reliability-lab](./reliability-lab/LICENSE). The portfolio, CV, writing, photos, illustrations and other site content are outside that license.
