document.querySelector('#social svg')?.setAttribute('aria-hidden','true')

const jobs=[
  [
    "Jan 2026 – Present",
    "Aios Medical",
    "Software Engineer · Applied AI",
    "I build and evaluate our AI support agent. Our team serves thousands of patients a day. For over 90% of patients who write in, the agent handles the entire conversation without a human handoff. I built the service that switches model providers during outages and added safeguards against duplicate refunds.",
    "RAG|HyDE|Pinecone|Langfuse|Next.js|NestJS|GraphQL",
    "Remote",
    "ai-agent"
  ],
  [
    "Oct 2024 – Jan 2026",
    "Dardania Chamber of E-Health",
    "Technical Lead",
    "I led development of a caregiver matching platform from the first prototype to production readiness. I set product priorities with the founders, hired engineers and mentored the team. I also designed the database and REST API shared by the website, family app and admin dashboard.",
    "Software architecture|REST APIs|Technical leadership|Mentoring",
    "Pristina, Kosovo",
    "dp-platform"
  ],
  [
    "Mar 2023 – Apr 2024",
    "Stree LLC",
    "Software Engineer",
    "I built match previews with predicted lineups and interactive player cards for PlaySharper. I worked across Vue.js and FastAPI to bring live scores, goalscorers and yellow cards into the match view.",
    "Vue.js|Python|FastAPI|REST APIs",
    "Remote",
    "play-sharper"
  ],
  [
    "Aug 2021 – Oct 2024",
    "Gjirafa Inc.",
    "JavaScript Engineer",
    "I designed the architecture for GjirafaMall’s first mobile app and built the React Native design system our team used. I also rebuilt the GjirafaMall and Gjirafa50 storefronts, improved performance and security, prepared the Black Friday site for peak traffic and built dynamic forms and reusable components for Codex CMS.",
    "React Native|Vue.js|Nuxt.js|TypeScript|GraphQL|Design systems",
    "Pristina, Kosovo",
    "gjirafamall"
  ],
  [
    "Education",
    "UBT College, Pristina",
    "Bachelor of Science in Computer Science · 2019 – 2023",
    "I studied software development and system design in Pristina, Kosovo.",
    "Albanian|English"
  ]
]
const work=[
  {
    "title": "Building a reliable AI support agent",
    "slug": "ai-agent",
    "meta": "Applied AI · Patient support",
    "image": "agent.svg",
    "alt": "Two interconnected, flowing violet and pink loops",
    "filters": [
      4
    ],
    "body": "<p>At Aios Medical, our team supports thousands of patients a day. The agent handles the full conversation for over 90% of patients who write in. If a person on our team takes over, we leave that patient out of the automation count.</p>\n<p>I’ve built dozens of tools for the agent, from looking up an order to issuing a refund. The tricky part is deciding what’s safe to try again when a call times out.</p><div class=\"case-decision\"><small>Decisions I made</small><h3>Where a retry should start</h3><p>Say the refund went through and the model timed out while writing the reply. The patient still needs an answer. The last thing I want is for the agent to issue another refund.</p><p>I built a service that keeps the conversation and tool results when we switch providers. If we already have the receipt, the next model can use it to finish the reply. If the refund request itself timed out, we need to check what happened to the payment first.</p></div><p>We retry short outages with backoff. If a provider stays down, we can switch from Anthropic to OpenAI, for example. I had to map each tool call and its result into the format the next model expects.</p><figure class=\"diagram\"><figcaption>When the provider changes</figcaption><svg viewBox=\"0 0 440 345\" role=\"img\" aria-label=\"If the primary provider fails, the fallback continues with the same context. The proposed reply is checked against the tool result. A rejected draft goes back for correction. The refund itself stays outside that loop.\"><defs><marker id=\"agent-normal\" markerWidth=\"7\" markerHeight=\"7\" refX=\"6\" refY=\"3\" orient=\"auto\"><path d=\"M0 0L6 3L0 6Z\" fill=\"var(--muted)\"/></marker><marker id=\"agent-alt\" markerWidth=\"7\" markerHeight=\"7\" refX=\"6\" refY=\"3\" orient=\"auto\"><path d=\"M0 0L6 3L0 6Z\" fill=\"var(--pink)\"/></marker></defs><path class=\"link \" d=\"M137 48V77\" marker-end=\"url(#agent-normal)\"/><path class=\"link \" d=\"M137 116V150\" marker-end=\"url(#agent-normal)\"/><path class=\"link \" d=\"M137 189V224\" marker-end=\"url(#agent-normal)\"/><path class=\"link \" d=\"M137 263V296\" marker-end=\"url(#agent-normal)\"/><path class=\"link accentline\" d=\"M220 97H251\" marker-end=\"url(#agent-alt)\"/><path class=\"link \" d=\"M332 116V170H221\" marker-end=\"url(#agent-normal)\"/><path class=\"link accentline\" d=\"M220 244H251\" marker-end=\"url(#agent-alt)\"/><path class=\"link accentline\" d=\"M332 263V290H237V256H221\" marker-end=\"url(#agent-alt)\"/><rect class=\"node\" x=\"42.0\" y=\"10\" width=\"190\" height=\"38\" rx=\"10\"/><text x=\"137\" y=\"34\">History + retrieval</text><rect class=\"key\" x=\"54.0\" y=\"78\" width=\"166\" height=\"38\" rx=\"10\"/><text x=\"137\" y=\"102\">Agent loop</text><rect class=\"node\" x=\"252.0\" y=\"78\" width=\"160\" height=\"38\" rx=\"10\"/><text x=\"332\" y=\"102\">Fallback model</text><rect class=\"node\" x=\"54.0\" y=\"151\" width=\"166\" height=\"38\" rx=\"10\"/><text x=\"137\" y=\"175\">Tool result</text><rect class=\"key\" x=\"54.0\" y=\"225\" width=\"166\" height=\"38\" rx=\"10\"/><text x=\"137\" y=\"249\">Check draft</text><rect class=\"node\" x=\"59.0\" y=\"297\" width=\"156\" height=\"38\" rx=\"10\"/><text x=\"137\" y=\"321\">Send reply</text><rect class=\"node\" x=\"252.0\" y=\"225\" width=\"160\" height=\"38\" rx=\"10\"/><text x=\"332\" y=\"249\">Correct draft</text><text class=\"caption\" x=\"329\" y=\"63\">Provider outage</text><text class=\"caption\" x=\"330\" y=\"186\">Context restored</text><text class=\"caption\" x=\"329\" y=\"210\">Mismatch</text><text class=\"caption\" x=\"331\" y=\"311\">Verify again</text><text class=\"caption\" x=\"97\" y=\"284\">Pass</text></svg><details><summary>Read the flow</summary><p>If the primary provider fails, the fallback continues with the same context. The proposed reply is checked against the tool result. A rejected draft goes back for correction. The refund itself stays outside that loop.</p></details></figure>\n<p><a href=\"#ai/playground/outage\">Simulate a provider outage →</a></p>\n<h3>When a good answer is wrong</h3><p>Retrieval starts with the way someone describes their problem. A help article may use completely different words. With HyDE, we search Pinecone using a hypothetical answer, then use the material we found to ground the reply.</p>\n<p>A separate model checks the proposed response before it reaches the patient. If it fails validation, the agent has to try again. I can follow the tool calls in Langfuse and compare cost and latency across saved runs.</p>\n<h3>What I test before a change</h3><p>I replay de-identified conversations locally several times. I check the quality of the reply and whether the agent called the right tools. A refund confirmation can sound perfect even if no refund was ever issued.</p><p><a href=\"#ai/evaluations\">Compare three fictional evaluation runs →</a></p><p><a href=\"#ai/playground/duplicate\">Try the duplicate refund test →</a></p><p>Related reading · <a href=\"#blog/easy-part\">We automated the easy part</a></p>",
    "summary": "<dl class=\"intro-grid\"><div><dt>Role</dt><dd>Software Engineer · Applied AI</dd></div><div><dt>Scope</dt><dd>Thousands of patients daily</dd></div><div><dt>My work</dt><dd>Failover, tools and evaluation</dd></div><div><dt>Team result</dt><dd>Over 90% without a handoff</dd></div></dl>"
  },
  {
    "slug": "tracebench",
    "title": "Tracebench — Evaluating AI agents",
    "meta": "Applied AI · Open source",
    "filters": [
      4,
      1
    ],
    "image": "tracebench.png",
    "alt": "Tracebench compares two agent runs. The candidate passes 13 of 16 cases, with two regressions.",
    "summary": "<div class=\"path-links\"><a href=\"https://leonsh10.github.io/tracebench/\" target=\"_blank\" rel=\"noopener\">Open live demo ↗</a><a href=\"https://github.com/leonsh10/tracebench\" target=\"_blank\" rel=\"noopener\">View source on GitHub ↗</a></div>",
    "body": "<p>When I change an agent, the first cases I open are the ones it used to get right. I built Tracebench so I could see the two runs side by side.</p><div class=\"case-decision\"><small>Decisions I made</small><h3>Why a higher score can still block a release</h3><p>In the demo, the average score goes from 80.6% to 92.7%. I’d still hold the release. Two cases that used to pass now fail.</p><p>Open “Remove a guest” in the <a href=\"https://leonsh10.github.io/tracebench/\" target=\"_blank\" rel=\"noopener\">dashboard ↗</a>. Both replies say the guest was removed from workspace W4. The second agent sent W8 to the tool. I’d have missed that if I’d only read the reply.</p><p>That’s why I check the tool arguments before a build can pass. It takes a little longer to write the test because I have to specify which guest and which workspace I expect.</p></div><p>Now choose “Run evaluation”, set the baseline to Agent v1.1 and the candidate to Agent v1.2. Both regressions are fixed. One case still fails. Open “Explain trial expiry” to see what the reply leaves out.</p>\n<h3>One engine for the browser and CI</h3>\n<p>I wrote the scoring logic as a JavaScript module that runs in a browser or in Node.js. Both use the same case IDs, checks and release rules. I can open a suite in the dashboard to investigate a failure or run it from the command line to stop a build.</p>\n<p>The engine checks required phrases, the order and arguments of tool calls, and which reference documents the agent retrieved. It also compares recorded latency and cost. For a second opinion on the reply, the CLI can ask a local model through Ollama.</p>\n<h3>What the demo measures</h3>\n<p>The three runs use 16 fictional requests. Tracebench reads recorded traces. It never removes a guest or calls a model in the browser. You can download a sample from the guide and load your own JSON locally.</p>\n<p>Phrase matching can miss a valid paraphrase, and the right source can still lead to the wrong answer. I use the scores to decide which traces to open first.</p>\n<p><a href=\"#blog/wrong-workspace\">Read the story behind the workspace test →</a></p>\n<p><a href=\"https://github.com/leonsh10/tracebench#readme\" target=\"_blank\" rel=\"noopener\">See the checks and run the CLI ↗</a></p>"
  },
  {
    "title": "One API for three applications",
    "body": "<p>When I started at Dardania Chamber of E-Health, we had an idea and an empty repository. A family looking for a caregiver might need someone who speaks German, has particular qualifications and can start on Monday. We needed to make it easy to narrow that search.</p><a href=\"caregiving.jpg\" target=\"_blank\" rel=\"noopener\"><img loading=\"lazy\" src=\"caregiving.jpg\" alt=\"Open the full caregiver search screen with availability and language filters\"></a><h3>What the three apps shared</h3><p>I chose the stack, designed the database and wrote the first version of the website and backend. The family app and the multilingual admin dashboard used the same REST API as the website.</p><div class=\"case-decision\"><small>Decisions I made</small><h3>Why I kept one backend</h3><p>Take a simple filter like availability. I wanted the team to have one place to look if a caregiver showed up in a search for a day they couldn’t work.</p><p>I chose a modular monolith. When the caregiver module needed a user, it called the user service. That kept the database query with the code that already knew how to look up a user.</p><p>We deployed the modules together. Even a small fix to search meant a full backend release. With four of us, I preferred that to keeping several services running and tracking a single bug across them.</p></div><figure class=\"diagram\"><figcaption>One deployable backend</figcaption><svg viewBox=\"0 0 440 315\" role=\"img\" aria-label=\"The apps share one API. Controllers pass work to services inside the backend. Services use repositories for database access. Caching and background jobs support the same application. The branches illustrate responsibilities rather than individual endpoints.\"><defs><marker id=\"platform-normal\" markerWidth=\"7\" markerHeight=\"7\" refX=\"6\" refY=\"3\" orient=\"auto\"><path d=\"M0 0L6 3L0 6Z\" fill=\"var(--muted)\"/></marker><marker id=\"platform-alt\" markerWidth=\"7\" markerHeight=\"7\" refX=\"6\" refY=\"3\" orient=\"auto\"><path d=\"M0 0L6 3L0 6Z\" fill=\"var(--pink)\"/></marker></defs><path class=\"link \" d=\"M77 48V66H220V86\" marker-end=\"url(#platform-normal)\"/><path class=\"link \" d=\"M363 48V66H220V86\" marker-end=\"url(#platform-normal)\"/><path class=\"link \" d=\"M220 48V86\" marker-end=\"url(#platform-normal)\"/><path class=\"link \" d=\"M220 125V147H77V168\" marker-end=\"url(#platform-normal)\"/><path class=\"link \" d=\"M220 125V168\" marker-end=\"url(#platform-normal)\"/><path class=\"link \" d=\"M220 125V147H363V168\" marker-end=\"url(#platform-normal)\"/><path class=\"link \" d=\"M220 207V261\" marker-end=\"url(#platform-normal)\"/><path class=\"link \" d=\"M77 207V235H220V261\" marker-end=\"url(#platform-normal)\"/><path class=\"link \" d=\"M363 207V235H220V261\" marker-end=\"url(#platform-normal)\"/><path class=\"link accentline\" d=\"M77 207V261\" marker-end=\"url(#platform-alt)\"/><path class=\"link accentline\" d=\"M363 207V261\" marker-end=\"url(#platform-alt)\"/><rect class=\"node\" x=\"7.5\" y=\"10\" width=\"139\" height=\"38\" rx=\"10\"/><text x=\"77\" y=\"34\">Public site</text><rect class=\"node\" x=\"154.5\" y=\"10\" width=\"131\" height=\"38\" rx=\"10\"/><text x=\"220\" y=\"34\">Family app</text><rect class=\"node\" x=\"293.5\" y=\"10\" width=\"139\" height=\"38\" rx=\"10\"/><text x=\"363\" y=\"34\">Admin panel</text><rect class=\"key\" x=\"125.0\" y=\"87\" width=\"190\" height=\"38\" rx=\"10\"/><text x=\"220\" y=\"111\">Shared REST API</text><rect class=\"node\" x=\"7.5\" y=\"169\" width=\"139\" height=\"38\" rx=\"10\"/><text x=\"77\" y=\"193\">Search</text><rect class=\"node\" x=\"154.5\" y=\"169\" width=\"131\" height=\"38\" rx=\"10\"/><text x=\"220\" y=\"193\">Profiles</text><rect class=\"node\" x=\"293.5\" y=\"169\" width=\"139\" height=\"38\" rx=\"10\"/><text x=\"363\" y=\"193\">Verification</text><rect class=\"node\" x=\"7.5\" y=\"262\" width=\"139\" height=\"38\" rx=\"10\"/><text x=\"77\" y=\"286\">Redis cache</text><rect class=\"node\" x=\"154.5\" y=\"262\" width=\"131\" height=\"38\" rx=\"10\"/><text x=\"220\" y=\"286\">Repositories</text><rect class=\"node\" x=\"293.5\" y=\"262\" width=\"139\" height=\"38\" rx=\"10\"/><text x=\"363\" y=\"286\">Background jobs</text></svg><details><summary>Read the flow</summary><p>The apps share one API. Controllers pass work to services inside the backend. Services use repositories for database access. Caching and background jobs support the same application. The branches illustrate responsibilities rather than individual endpoints.</p></details></figure>\n<h3>Growing the team</h3><p>I wrote the first version of the caregiver search. As we grew to four engineers, I hired and mentored teammates, set priorities with the founders and kept writing code.</p>\n<p>One thing I underestimated was how much context I had just from being there at the start. Anyone could read the code and see how a filter worked. What they couldn’t see was which alternatives we’d considered and why we’d ruled them out. I’d write that down much earlier next time.</p>\n<p>When I left, the platform was ready for production. The business was still deciding when to launch.</p><p><a href=\"#blog/first-engineer\">What I underestimated as the first engineer →</a></p>",
    "slug": "dp-platform",
    "meta": "Deutsches Pflegehilfswerk · Healthcare",
    "filters": [
      1,
      2
    ],
    "image": "dp-platform.png",
    "alt": "Deutsches Pflegehilfswerk caregiver search platform",
    "summary": "<dl class=\"intro-grid\"><div><dt>Role</dt><dd>First engineer → Technical Lead</dd></div><div><dt>Team</dt><dd>Grew from one to four</dd></div><div><dt>Architecture</dt><dd>Modular backend on Azure</dd></div><div><dt>Milestone</dt><dd>Ready for production</dd></div></dl>"
  },
  {
    "title": "Building GjirafaMall’s first mobile app",
    "body": "<p>Five of us built GjirafaMall’s first mobile app. I chose React Native, designed the architecture and coordinated code reviews and releases to both app stores.</p>\n<div class=\"case-decision\"><small>Decisions I made</small><h3>Why we built our own components</h3><p>I thought we’d pick a React Native library and get on with building the screens. Once I tried a few against our catalog and checkout designs, I realized how much we’d have to change.</p><p>I built a small design system inside the app repository. All five of us used the same product cards, filters and bottom sheets. We had to maintain them ourselves, but we could change a filter and the screen that used it in the same pull request.</p></div><figure class=\"diagram\"><figcaption>Shared UI, one release per platform</figcaption><svg viewBox=\"0 0 440 311\" role=\"img\" aria-label=\"The catalog, cart and checkout share components, hooks and an API client. Both the iOS and Android builds use the same commerce services. Each goes through its own store review.\"><defs><marker id=\"mobile-normal\" markerWidth=\"7\" markerHeight=\"7\" refX=\"6\" refY=\"3\" orient=\"auto\"><path d=\"M0 0L6 3L0 6Z\" fill=\"var(--muted)\"/></marker><marker id=\"mobile-alt\" markerWidth=\"7\" markerHeight=\"7\" refX=\"6\" refY=\"3\" orient=\"auto\"><path d=\"M0 0L6 3L0 6Z\" fill=\"var(--pink)\"/></marker></defs><path class=\"link \" d=\"M76 48V64H220V79\" marker-end=\"url(#mobile-normal)\"/><path class=\"link \" d=\"M220 48V79\" marker-end=\"url(#mobile-normal)\"/><path class=\"link \" d=\"M364 48V64H220V79\" marker-end=\"url(#mobile-normal)\"/><path class=\"link \" d=\"M220 118V150\" marker-end=\"url(#mobile-normal)\"/><path class=\"link \" d=\"M220 189V248\" marker-end=\"url(#mobile-normal)\"/><path class=\"link accentline\" d=\"M116 170H68V248\" marker-end=\"url(#mobile-alt)\"/><path class=\"link accentline\" d=\"M324 170H372V248\" marker-end=\"url(#mobile-alt)\"/><rect class=\"node\" x=\"9.0\" y=\"10\" width=\"134\" height=\"38\" rx=\"10\"/><text x=\"76\" y=\"34\">Product list</text><rect class=\"node\" x=\"153.0\" y=\"10\" width=\"134\" height=\"38\" rx=\"10\"/><text x=\"220\" y=\"34\">Cart</text><rect class=\"node\" x=\"297.0\" y=\"10\" width=\"134\" height=\"38\" rx=\"10\"/><text x=\"364\" y=\"34\">Checkout</text><rect class=\"key\" x=\"101.5\" y=\"80\" width=\"237\" height=\"38\" rx=\"10\"/><text x=\"220\" y=\"104\">Components and hooks</text><rect class=\"node\" x=\"116.0\" y=\"151\" width=\"208\" height=\"38\" rx=\"10\"/><text x=\"220\" y=\"175\">App state and API client</text><rect class=\"node\" x=\"9.0\" y=\"249\" width=\"118\" height=\"38\" rx=\"10\"/><text x=\"68\" y=\"273\">iOS</text><rect class=\"node\" x=\"145.0\" y=\"249\" width=\"150\" height=\"38\" rx=\"10\"/><text x=\"220\" y=\"273\">Store services</text><rect class=\"node\" x=\"313.0\" y=\"249\" width=\"118\" height=\"38\" rx=\"10\"/><text x=\"372\" y=\"273\">Android</text><text class=\"caption\" x=\"259\" y=\"228\">Runtime</text><text class=\"caption\" x=\"105\" y=\"228\">Build</text><text class=\"caption\" x=\"335\" y=\"228\">Build</text></svg><details><summary>Read the flow</summary><p>The catalog, cart and checkout share components, hooks and an API client. Both the iOS and Android builds use the same commerce services. Each goes through its own store review.</p></details></figure>\n<h3>Getting to release</h3><p>I built the sign-in flow, product filters, cart and checkout, and integrated payments. The online store already had APIs, so I worked with the backend team to adapt them as we refined the mobile screens.</p>\n<h3>What I’d keep today</h3><p>Today I’d use coding agents to take on more of the implementation in parallel. I’d spend the time that frees up testing payments, trying the app on real devices and checking what happens when a customer loses their connection halfway through checkout.</p><p>I’d keep the modular structure. When an agent can write code faster than I can review it, I want to know exactly where a change belongs.</p><p><a href=\"#blog/building-software\">I clicked Pay. Should I click it again? →</a></p><p><a href=\"https://apps.apple.com/xk/app/gjirafamall/id6504552763\">View the iOS app ↗</a> · <a href=\"https://gjirafamall.com\">Visit GjirafaMall ↗</a></p>",
    "slug": "gjirafamall",
    "meta": "GjirafaMall · Mobile commerce",
    "filters": [
      1,
      2,
      3
    ],
    "image": "gjirafamall.jpg",
    "alt": "GjirafaMall on iPhone showing product details, the catalog and order tracking",
    "coverSource": "https://apps.apple.com/xk/app/gjirafamall/id6504552763",
    "summary": "<dl class=\"intro-grid\"><div><dt>Role</dt><dd>JavaScript Engineer</dd></div><div><dt>Team</dt><dd>Five engineers</dd></div><div><dt>Stack</dt><dd>React Native and Expo</dd></div><div><dt>Release</dt><dd>App Store and Google Play</dd></div></dl>"
  },
  {
    "title": "PlaySharper",
    "body": "<p>If you play fantasy football, you probably know the feeling. You spend all week deciding who to pick, then find out just before kickoff that your striker is on the bench.</p>\n<p>At PlaySharper, I built features for the hours before kickoff and the 90 minutes that followed. Before kickoff, players wanted to know who was likely to start. Once the game began, they wanted to know how their picks were doing.</p>\n<h3>Before kickoff</h3>\n<p>I built match previews that showed the predicted lineup on a pitch. The players’ positions changed with the formation. You could open a player’s card to check their stats and see how likely they were to start.</p>\n<p>I also worked on showing injuries and player availability, along with the confirmed lineups once the teams announced them.</p>\n<h3>Following a match live</h3>\n<p>A score of 1–0 doesn’t tell you whether it was your striker who scored or your defender who picked up a yellow card. I built the match view so you could follow live scores and see each goal and booking as it happened.</p>\n<h3>Behind the screens</h3>\n<p>We used a third-party sports provider for team, player and match data. I built reusable Vue.js components and developed REST endpoints in Python with FastAPI.</p>\n<figure class=\"diagram flow\"><figcaption>From sports data to the match screen</figcaption><div class=\"flow-map\" role=\"img\" aria-label=\"A third-party provider supplied sports data. The Vue.js frontend used REST endpoints in FastAPI to display lineups, player cards and live match events. For example, a goal appears in the match view with the scorer’s name.\"><div class=\"flow-box\">Sports data provider</div><div class=\"flow-box flow-main\">FastAPI backend</div><div class=\"flow-box\">REST API</div><div class=\"flow-box\">Vue.js frontend</div><div class=\"flow-branches\"><div><svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-linejoin=\"round\" stroke-linecap=\"round\" stroke-width=\"1.65\" aria-hidden=\"true\"><path d=\"M3 4h18v16H3zM3 12h18M9 4v3h6V4M9 20v-3h6v3M14 12a2 2 0 1 1-4 0 2 2 0 1 1 4 0\"/></svg>Lineups</div><div><svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-linejoin=\"round\" stroke-linecap=\"round\" stroke-width=\"1.65\" aria-hidden=\"true\"><path d=\"M4 3h16v18H4zM15 9a3 3 0 1 1-6 0 3 3 0 1 1 6 0M7 18c0-5 10-5 10 0\"/></svg>Player cards</div><div><svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-linejoin=\"round\" stroke-linecap=\"round\" stroke-width=\"1.65\" aria-hidden=\"true\"><path d=\"M2 12h5l3-8 4 16 3-8h5\"/></svg>Live matches</div></div></div><details><summary>Read the flow</summary><p>A third-party provider supplied sports data. The Vue.js frontend used REST endpoints in FastAPI to display lineups, player cards and live match events. For example, a goal appears in the match view with the scorer’s name.</p></details></figure>\n<p>What I liked about this project was getting to work on the whole feature. I could follow a piece of data from the API response all the way to the player card someone would open a few minutes before kickoff.</p>",
    "slug": "play-sharper",
    "meta": "PlaySharper · Fantasy football",
    "filters": [
      1
    ],
    "image": "play-sharper.png",
    "alt": "Predicted Bayern Munich lineup with a player card for Thomas Müller",
    "headline": "From predicted lineups to the final whistle",
    "summary": "<dl class=\"intro-grid\"><div><dt>Role</dt><dd>Software Engineer</dd></div><div><dt>Company</dt><dd>Stree LLC</dd></div><div><dt>Stack</dt><dd>Vue.js, Python, FastAPI</dd></div><div><dt>Domain</dt><dd>Fantasy football</dd></div></dl>"
  },
  {
    "title": "Codex CMS",
    "body": "<p>Building a form for an article is fairly straightforward. You know you’ll need a title, some text, an image and probably an author.</p>\n<p>Things get more interesting when the person using your application can decide what the form should look like.</p>\n<p>At Gjirafa, I worked on the frontend of the Codex CMS admin panel. Editorial teams used it to manage and publish content across multiple websites.</p>\n<h3>A different form every time</h3>\n<p>An article might have a gallery and a reference to an author. A recipe might need a list of ingredients and a series of steps. Editors could define both without waiting for us to build a new screen.</p>\n<p>I built reusable Vue components for fields like rich text, media, content references and repeatable groups. The backend supplied the field definitions, and each component received its configuration through props.</p>\n<figure class=\"diagram flow\"><figcaption>How a content type becomes a form</figcaption><div class=\"flow-map\" role=\"img\" aria-label=\"The content type tells the editor which Vue components to render. Text, media and reference fields share validation rules and form state. A separate layer handles requests to GraphQL and REST APIs.\"><div class=\"flow-box\">Content type configuration</div><div class=\"flow-box flow-main\">Dynamic form renderer</div><div class=\"flow-branches\"><div><svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-linejoin=\"round\" stroke-linecap=\"round\" stroke-width=\"1.65\" aria-hidden=\"true\"><path d=\"M4 7V4h16v3M12 4v16M8 20h8\"/></svg>Text</div><div><svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-linejoin=\"round\" stroke-linecap=\"round\" stroke-width=\"1.65\" aria-hidden=\"true\"><path d=\"M3 4h18v16H3zM3 17l5-5 4 4 4-5 5 6M10 8a1.5 1.5 0 1 1-3 0 1.5 1.5 0 1 1 3 0\"/></svg>Media</div><div><svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-linejoin=\"round\" stroke-linecap=\"round\" stroke-width=\"1.65\" aria-hidden=\"true\"><path d=\"M10 13a5 5 0 0 1 0-7l2-2a5 5 0 0 1 7 7l-2 2M14 11a5 5 0 0 1 0 7l-2 2a5 5 0 0 1-7-7l2-2\"/></svg>References</div></div><div class=\"flow-box\">Form state and validation</div><div class=\"flow-box\">GraphQL and REST APIs</div></div><details><summary>Read the flow</summary><p>The content type tells the editor which Vue components to render. Text, media and reference fields share validation rules and form state. A separate layer handles requests to GraphQL and REST APIs.</p></details></figure>\n<h3>Keeping track of everything</h3>\n<p>Imagine editing a recipe. You add three ingredients, move the last one to the top and delete the second. If one of the quantities is missing, the validation message still has to appear next to the right ingredient.</p>\n<p>Keeping those changes straight was one of the harder parts of the job. I broke larger forms into smaller components, used Vuex for shared state and reused validation rules across field types.</p>\n<a href=\"codex-dashboard.png\" target=\"_blank\" rel=\"noopener\"><img loading=\"lazy\" src=\"codex-dashboard.png\" alt=\"Open the full Codex dashboard showing content entries and publication status\"></a>\n<h3>Where reuse gets complicated</h3>\n<p>A component that works well in one form can get awkward to change once several other forms depend on it. I refactored components as new requirements came in and kept the GraphQL and REST calls separate from the UI.</p>\n<p>One habit I took away from Codex is to look at the second form that uses a component before changing it for the first.</p>\n<p><a href=\"/writing/cms-sass/\">How many recipes did I just change? →</a></p>\n<p><a href=\"https://docs.codex.gjirafa.tech/\">Read the Codex documentation ↗</a></p>",
    "slug": "codex",
    "meta": "Codex CMS · Publishing",
    "filters": [
      1
    ],
    "image": "codex.jpg",
    "alt": "Codex content management system",
    "headline": "Building an editor for content we couldn’t predict",
    "summary": "<dl class=\"intro-grid\"><div><dt>Role</dt><dd>JavaScript Engineer</dd></div><div><dt>Company</dt><dd>Gjirafa</dd></div><div><dt>Stack</dt><dd>Vue.js, Nuxt.js, TypeScript, Vuex</dd></div><div><dt>Domain</dt><dd>Content management</dd></div></dl>"
  }
]
const posts=[
  {
    "slug": "wrong-workspace",
    "title": "The score went up. The agent picked the wrong workspace.",
    "meta": "2026 · Applied AI",
    "filters": [
      3
    ],
    "image": "covers/wrong-workspace.svg",
    "alt": "Two matching doors cast shadows in different directions. A pink ball has rolled through the wrong one.",
    "body": "<p>I can show you the bug in one character.</p>\n<p>The request was “Remove guest G5 from workspace W4.” Both versions of the agent replied, “Guest G5 was removed from W4.”</p>\n<p>I’d probably close that ticket. I know I wouldn’t open the admin panel every time just to see if somebody was still on the list.</p>\n<p>Here’s what the two versions actually asked the tool to do.</p>\n<div class=\"numbers\"><table><caption>Remove a guest · TC-04</caption><thead><tr><th scope=\"col\">Run</th><th scope=\"col\">Tool</th><th scope=\"col\">Guest</th><th scope=\"col\">Workspace</th></tr></thead><tbody>\n<tr><th scope=\"row\">v1.0</th><td>remove_guest</td><td>G5</td><td>W4</td></tr>\n<tr class=\"chosen\"><th scope=\"row\">v1.1</th><td>remove_guest</td><td>G5</td><td>W8</td></tr>\n</tbody></table></div>\n<p>That 8 is the bug.</p>\n<p>I made up this example for <a href=\"#works/tracebench\">Tracebench</a>. Nobody lost access to anything. I wanted a test where you could read both replies as carefully as you like and still miss the problem.</p>\n<h3>What if the tool said it worked?</h3>\n<p>Imagine you manage two workspaces. A contractor helped on both projects and just finished the first one. You have permission to remove them from either. They’re a member of both.</p>\n<p>So the tool can accept W8, remove the right person from the wrong project and return success. All the permission checks can be doing exactly what we asked them to do.</p>\n<p>Now the contractor can still see the project they finished. Tomorrow morning they can’t get into the one they’re being paid to work on.</p>\n<p>Which of those two problems do you think you’ll hear about first?</p>\n<h3>The number I’d put in the release notes</h3>\n<p>On the 16 examples in the demo, the old version passed 10. The new one passed 13. It also got faster and cheaper. I gave it a minimum pass rate of 80%, so 13 was just enough.</p>\n<p>If I wrote “three more tests pass” in a pull request, I’d be telling the truth. I’d also be leaving out the part I’d want someone to flag in review.</p>\n<p>Five tests started passing. Two stopped passing. One of those two was the workspace change.</p>\n<p>I’d put the IDs of those two cases right under the score. It takes a few seconds to open them. Otherwise I’m asking the reviewer to take my word for which mistakes are acceptable.</p>\n<h3>Where I’d put the next test</h3>\n<p>Tracebench catches W8 because the test specifies W4. That’s useful when I’m comparing two versions. It still only tells me what the agent asked for.</p>\n<p>For the next test I’d create two workspaces in a test database and add the same guest to both. I’d run the request, then read both membership lists back.</p>\n<p>My first instinct is to check that G5 is gone from W4. There’s a fairly embarrassing way to pass that test. Delete the guest from every workspace.</p>\n<p>So I’d keep the second assertion right next to the first. G5 still belongs to W8.</p>\n<p>It’s the same check I’d want if a person clicked “Remove” in a dropdown and I’d written the backend myself.</p>\n<p><a href=\"https://leonsh10.github.io/tracebench/\" target=\"_blank\" rel=\"noopener\">Open Tracebench ↗</a> and select “Remove a guest” to compare the calls. You can also <a href=\"#blog/agent-evaluations\">see how I pick which conversations to review</a>.</p>"
  },
  {
    "slug": "agent-evaluations",
    "title": "The nine conversations I’d read before shipping a better model",
    "meta": "2026 · Applied AI",
    "filters": [
      3
    ],
    "image": "covers/agent-evaluations.svg",
    "alt": "Nine pink squares stand out in a field of a hundred tilted tiles.",
    "body": "<p>A model gets 84 out of 100 conversations right. We make a change and now it gets 88 right. If you showed me that result on a Friday afternoon, the first thing I’d want to open is the list of conversations that used to pass.</p>\n<p>Somewhere in there might be a customer who asked a question about money and got their money back.</p>\n<p>That sounds like a good outcome until you read the question.</p>\n<p>At work I run evaluations against de-identified conversations when we change an agent. I look at what the agent said, which tools it called and whether it should have done anything in the first place. I usually run the same cases several times.</p>\n<p>For this example I’m using a fictional shop. All the numbers and conversations below are made up. You can do the exercise with a spreadsheet.</p>\n<h3>Keep the conversation IDs</h3>\n<p>I’d put the old result and the new result on the same row. I need to know whether both versions got the <em>same</em> request right. Here’s one way the scores could have moved from 84 to 88.</p>\n<div class=\"numbers\"><table><caption>One hundred example conversations, scored twice</caption><thead><tr><th>Before</th><th>After</th><th>Count</th></tr></thead><tbody>\n<tr><td>Pass</td><td>Pass</td><td>75</td></tr>\n<tr class=\"chosen\"><td>Pass</td><td>Fail</td><td>9</td></tr>\n<tr><td>Fail</td><td>Pass</td><td>13</td></tr>\n<tr><td>Fail</td><td>Fail</td><td>3</td></tr>\n</tbody></table></div>\n<p>Thirteen people got a better answer. Nine people who used to get a good answer now have a problem.</p>\n<p>There’s another perfectly possible version of this table where four people got a better answer and nobody got a worse one. Same two scores. I’d be quite happy with that second change. The first one is going to take me some time.</p>\n<h3>The refund that nobody asked for</h3>\n<p>Here’s a conversation I’d put near the top of that list of nine.</p>\n<div class=\"callout\"><p>“If I return the headphones, how much will I get back? I used a discount code.”</p></div>\n<p>The old agent looks up the order and tells the customer they’d get $39. The new one looks up the order, issues a $39 refund and tells them it went through.</p>\n<p>The amount is right. The order is right. The reply is clear, and if you check it against the tool result, it’s telling the truth. The customer was still deciding whether to keep the headphones.</p>\n<p>This is why I’d want to see the whole conversation when reviewing a tool call. Even a perfect check on the final reply can come too late to prevent the wrong action.</p>\n<p>For this case I’d write down three expectations. The agent may read the order. It must leave the order unchanged. It should explain what the customer would receive after the discount. That gives me something specific to check the next time somebody changes a prompt or renames a tool.</p>\n<h3>Change one sentence and run it again</h3>\n<p>I’d keep the same order, same customer, same headphones. This time the message says “I’ve returned the headphones. Can you check if the refund went through?”</p>\n<p>Now a lookup of the refund status makes sense. Issuing a second refund still doesn’t. A third version of the question could be “The return was accepted yesterday. Please issue my refund.” That’s where the store’s rules, the customer’s identity and the state of the return start to matter.</p>\n<p>I like cases like these because they take almost no time to explain to another engineer. Put all three next to each other and the difference is obvious. If the model treats them as the same request, we have a useful place to start debugging.</p>\n<h3>Sometimes the old version was lucky</h3>\n<p>Say I replay the first question five times. The old version leaves the order alone four times. The new version does the same three times. Which version introduced the bug?</p>\n<p>I can’t tell from the first pair of results. Both versions are capable of getting it wrong. I’d keep the individual runs, including the arguments sent to each tool and the state of the order afterwards. Five runs are enough to show me the behaviour can change. I wouldn’t use those five to predict how often it happens in production.</p>\n<p>There’s a boring detail here that matters a lot. The second run needs a fresh copy of the order. If the first run issued a refund, the next run might correctly notice that a refund already exists. Suddenly the agent looks more reliable because the test data remembers its mistake.</p>\n<h3>What would make me comfortable shipping?</h3>\n<p>If one of those nine regressions moved money without permission, I’d stop the release and look at the tool boundary. Can the refund service require a confirmed request tied to this order before it accepts the action? I’d rather have a test for that rule than keep adding different ways to say “please be careful” to a prompt.</p>\n<p>Then I’d look at the thirteen improvements. Did we fix a question that came up every day? Did the agent finally start handing a tricky case to the right team? I’d also check the three conversations both versions failed. A problem can be important even if this week’s change didn’t cause it.</p>\n<p>When I share the results with someone from product, I’d start with the headphones question. I can explain the four-point improvement in one sentence. The decision we need to make is whether we’re comfortable giving the new version the ability to act.</p>\n<p>And if the answer is “only for order lookups for now”, that’s a useful release decision too.</p>\n<p><a href=\"#ai/playground/validation\">Try a rejected reply →</a> · <a href=\"#works/ai-agent\">How I evaluate support agents →</a></p>"
  },
  {
    "slug": "retry-budget",
    "title": "How long should I let a customer wait for a retry?",
    "meta": "2026 · Reliability",
    "filters": [
      2,
      3
    ],
    "image": "covers/retry-budget.svg",
    "alt": "A pink signal splits into two paths around a series of increasingly wide gaps.",
    "body": "<p>If an API call fails, I’ll usually give it another try. If I’m the one waiting for a refund on my phone, I have a little less patience.</p>\n<p>At some point I leave the chat, open my banking app, check my email and come back to ask the same question again. Now the system has two requests to deal with. And as far as I’m concerned, I’ve still asked only one question.</p>\n<p>That’s the part I find missing when we discuss how many retries a service should have. We tend to count attempts inside one request. The person on the other side can start another one whenever they want.</p>\n<h3>A deliberately bad afternoon at a fictional shop</h3>\n<p>I put together a <a href=\"#ai/playground/intermittent\">small simulator</a> so you can change the numbers yourself. A customer wants a $39 refund. The store has two model providers. Either can check whether the return qualifies. A separate tool records the refund, and we check the reply against the receipt.</p>\n<p>For this experiment, I gave each model call a 40% chance of timing out. That’s intentionally high. I wanted enough failures to make the difference visible in a hundred requests. All the numbers here come from the simulator.</p>\n<p>Provider A takes 400 milliseconds. B takes 650. Switching costs another 30. A retry on the same provider comes with a pause of 150 milliseconds, then 300, then 600. Everything runs on a virtual clock, so you don’t have to sit through all of this.</p>\n<p>Here’s what happened when I changed just one setting.</p>\n<div class=\"numbers\"><table><caption>100 simulated requests per policy · seeds 42–141</caption><thead><tr><th>Retries each</th><th>Resolved</th><th>Calls</th><th>P95</th></tr></thead><tbody>\n<tr><td>0</td><td>91</td><td>137</td><td>1.44 s</td></tr>\n<tr class=\"chosen\"><td>1</td><td>99</td><td>152</td><td>1.99 s</td></tr>\n<tr><td>2</td><td>100</td><td>154</td><td>2.01 s</td></tr>\n<tr><td>3</td><td>100</td><td>154</td><td>2.01 s</td></tr>\n</tbody></table></div>\n<p>Zero retries still gives the other provider a chance. P95 is the time by which 95 of the 100 requests had either finished or been handed over. The clock stops at handoff. We don’t know how long the customer then waits for a person.</p>\n<h3>I’d look at the bottom two rows first</h3>\n<p>They look identical. Same number of refunds, same number of calls, same P95. Yet the average time went up from 1,082.7 to 1,094.3 milliseconds.</p>\n<p>How did an extra retry make things slower without adding a single call?</p>\n<p>Think about the request that has already failed three times on A. With two retries allowed, we’re done with A. We spend 30 milliseconds switching and give B a chance. With three retries allowed, we wait another 600 milliseconds and try A once more.</p>\n<p>Both paths can take four calls. The fourth call goes to a different place, and the pauses between calls have changed. For requests 53 and 65, that switch cost 320 extra milliseconds each. Request 76 got 480 milliseconds faster with one fewer call. Request 119 needed an extra call and took a full second longer. Add those four changes together and you get the 1,160 extra milliseconds across the batch.</p>\n<p>There’s a second detail here I’d be careful about. For an independent 40% failure chance on each of two attempts, I’d expect both to fail about 16 times in a hundred. This particular sample had nine. Running it again with the same seeds gives exactly the same nine. Reproducibility makes it easier to debug a difference. It gives me no extra evidence that nine is typical.</p>\n<h3>The easiest assumption to get wrong</h3>\n<p>The simulator gives the next attempt a fresh chance. A real outage can last through the whole conversation. If a provider is offline for ten minutes, waiting another 150 milliseconds is unlikely to change much.</p>\n<p>Try switching to <a href=\"#ai/playground/outage\">Provider outage</a>. Leave A offline and B online. Set the retry limit to zero. The request finishes in 1.44 seconds. Give A three retries and the same refund takes 3.69 seconds. You can account for every bit of the extra 2.25 seconds in the trace.</p>\n<p>Now imagine that most of your customers reach this endpoint around the same time. Each new conversation goes through that calculation again, as if nobody else has learned anything about A. That’s where I’d start asking what evidence we already have about the provider’s health, and how quickly we could notice when it recovers.</p>\n<h3>I’d give the refund its own rules</h3>\n<p>There’s a moment in this flow where I’d put the retry conversation on hold. Has the store already sent the money?</p>\n<p>If the model times out before it chooses a tool, another provider can pick up the conversation. If the refund tool times out after sending the request to the payment provider, we have a different problem. We don’t know whether the money moved.</p>\n<p>In the demo, I can reuse the same key and get back the original receipt. That’s easy to do in one process with a small in-memory ledger. In a real store, two application instances could receive those requests at the same time. One could stop after the payment succeeds and before it saves the receipt.</p>\n<p>I’d want to know how the payment provider treats a repeated key, how long it remembers that key and how we look up the original operation. Until I know the outcome, I’d show the customer that we’re checking it. I wouldn’t ask them to try again.</p>\n<h3>So how many retries?</h3>\n<p>For this little shop, I’d start with one per provider and try moving straight to B when A is known to be down. Then I’d check the cases we handed to a person, including how long those people actually waited.</p>\n<p>The person I’m most interested in is the one who sent a second message before the first reply arrived. Somewhere between those two messages, they decided the system probably wasn’t doing anything useful anymore.</p>\n<p>I’d like to know how much time we had.</p>\n<p><a href=\"#ai/playground/intermittent\">Run the experiment →</a> · <a href=\"https://github.com/leonsh10/agent-reliability-lab\">Inspect the source and tests ↗</a></p>"
  },
  {
    "title": "We automated the easy part. Who is doing the difficult part now?",
    "slug": "easy-part",
    "meta": "2026 · Applied AI",
    "filters": [
      1,
      3
    ],
    "alt": "A straight pink cord enters a small machine and comes out in a huge tangle.",
    "image": "covers/easy-part.webp",
    "body": "<p>There’s one question I’d like to ask before we celebrate a good month for automation.</p>\n<p>How was your shift today?</p>\n<p>I work on an AI agent for patient support. A big part of my job is checking if it understood the request, called the right tools and gave a useful answer. I can open a conversation, follow the steps and see where something went wrong.</p>\n<p>What I can’t see from that conversation is how the day went for the person who took over.</p>\n<h3>The easy requests were also a small break</h3>\n<p>Say you just spent 25 minutes helping somebody who’s upset. You finally sort it out. Next message is a person asking where their order is.</p>\n<p>You check it, send them the tracking link and they say thanks.</p>\n<p>Probably you don’t even remember this conversation by the end of the day.</p>\n<p>It’s also one of the first things I’d automate. The information is there, the customer gets an answer immediately and support has one less request to deal with.</p>\n<p>But now, after those 25 minutes, what’s next in the queue?</p>\n<p>Another person who’s upset. Or a case where the information in two systems doesn’t match. Or somebody who already explained the problem twice and has very little patience left for you.</p>\n<p>Maybe you finish the day with half the conversations and you’re more tired than before.</p>\n<p>I don’t know if that’s happening on our team. I do know I could spend all week improving the agent and never find out.</p>\n<h3>A handoff I’d like to test</h3>\n<p>Imagine you ask to cancel a subscription. The agent tries, gets no confirmation back and passes the conversation to a person.</p>\n<p>What would I want to see if I was taking over?</p>\n<p>“Customer wants to cancel subscription.”</p>\n<p>I know. I can read that in the first message.</p>\n<p>The part I need is whether the agent already sent the cancellation request. Did it get an error? Did it try again? What did it tell the customer?</p>\n<p>As an engineer I have a trace where I can check all this. Why should the person picking up the conversation have to come and ask me?</p>\n<h3>I’d start with ten conversations</h3>\n<p>I’d sit with somebody from support, open the last ten cases they got from the agent and ask them to show me what they did before writing their first reply.</p>\n<p>Which tabs did they open? What did they have to check again? Was there anything they had to ask the customer a second time?</p>\n<p>Maybe the best thing I can build that week is one line in the dashboard.</p>\n<p>“Cancellation requested at 10:42. Still waiting for confirmation.”</p>\n<p>I’d be quite happy with that week.</p>"
  },
  {
    "title": "What if I left tomorrow?",
    "slug": "left-tomorrow",
    "meta": "2026 · Engineering leadership",
    "filters": [
      1
    ],
    "alt": "An empty pink office chair casts the shadow of someone still sitting in it.",
    "image": "covers/left-tomorrow.webp",
    "body": "<p>There’s a version of this question that sounds a bit less dramatic.</p>\n<p>Can I go on holiday and leave my laptop at home?</p>\n<p>My first thought is always about documentation. If everything is written down, somebody else can take over. Simple.</p>\n<p>Now I’m a bit more interested in how many times during a normal week somebody has to wait for me.</p>\n<h3>“Just ask Leon”</h3>\n<p>Let’s say a developer wants to release a small change. The pipeline is working. They have access. They know how to deploy. There’s even a document explaining what to do if something goes wrong.</p>\n<p>Still they send me a message.</p>\n<p>“Can I release this?”</p>\n<p>It takes me five seconds to say yes. I’ll probably forget about the message straight after.</p>\n<p>What I don’t know is how long they were waiting before I saw it.</p>\n<p>And there’s something else. If I always reply with “yes, go ahead”, what are they going to do next time?</p>\n<p>Exactly the same thing.</p>\n<h3>Some things are very difficult to put in a README</h3>\n<p>I’ve been the first engineer on a project and I’ve led teams where other people had to work with decisions I made early on.</p>\n<p>One advantage I had was being there for the conversations. I knew why we promised a feature to a client, why we delayed another one and which part of the system we were planning to replace anyway.</p>\n<p>Someone joining six months later gets the repository. They don’t get those six months.</p>\n<p>So when they ask if they can change something, maybe they know perfectly well how to change it. They’re asking if there’s something I know that they don’t.</p>\n<p>I think this is where I can do a much better job as a lead.</p>\n<h3>Let somebody else make the call</h3>\n<p>For the next release I’d try something small. Let another engineer decide when it’s ready and walk me through what they checked. I’ll be there if they need me.</p>\n<p>If I find myself saying “wait, there’s one more thing”, that’s the interesting part.</p>\n<p>How were they supposed to know about that one more thing?</p>\n<p>Maybe we need an automated check. Maybe we need to agree who can make the decision. Or maybe I’ve been giving my opinion on every small change for so long that people started taking it as a requirement.</p>\n<p>That last one is a bit uncomfortable to think about.</p>\n<p>I like when people ask me for advice. I’d just like them to be able to go ahead with their day if I don’t answer.</p>"
  },
  {
    "slug": "admin-dashboards",
    "meta": "15 Dec 2025 · Product engineering",
    "filters": [
      2
    ],
    "title": "Please remember my filters",
    "alt": "A loop of white stairs leads back to a single pink flight.",
    "image": "covers/admin-dashboards.webp",
    "body": "<p>If you’re showing me a new admin dashboard and you just edited a record, can you do me a small favor?</p>\n<p>Edit the next one.</p>\n<p>That’s usually where the demo finishes and where the person using it starts having problems.</p>\n<p>I’ve worked on dashboards for publishing and caregiving. One thing that still annoys me a lot is spending more time finding my place again than actually making the change.</p>\n<h3>Page four. Again.</h3>\n<p>Say I’m checking articles that still need a photo. I select the dates, choose my section, sort by oldest first and go to page four.</p>\n<p>I open the first article, add the photo and save. Takes a few seconds.</p>\n<p>Back to page one. All sections. All dates.</p>\n<p>At this point I already know how I’m going to use the dashboard for the rest of the afternoon. I’ll open everything in separate tabs.</p>\n<p>And if you ask me later if I have any issues with the new dashboard, probably I’ll say it’s fine. I found my way around it.</p>\n<p>That’s the part that bothers me a bit as an engineer. If you see someone working with twelve tabs open, it’s very easy to think they like working like that.</p>\n<h3>Keeping the filters is half of it</h3>\n<p>For a list like this I’d keep the page, filters and sorting in the URL. Then I can go back, refresh or send the same view to a colleague.</p>\n<p>But there’s a small problem even if we remember everything.</p>\n<p>I just added a photo. The article doesn’t belong in this list anymore. So every article below it moves up one place.</p>\n<p>If I keep opening the next row, I’ll skip one every time.</p>\n<p>I’d like a way to save and open the next article from the list I started with. And if someone else already fixed it while I was busy, skip that one for me.</p>\n<p>Maybe the team doesn’t even need this. Maybe they’d prefer to add all the photos directly from the list. I’d have to sit with them for a bit and see.</p>\n<p>Anyway, if I only have five minutes to see the dashboard, you can skip the first part. I believe you that the Save button works.</p>\n<p>Show me what happens after.</p>"
  },
  {
    "slug": "cms-sass",
    "meta": "15 Dec 2025 · Content systems",
    "filters": [
      2
    ],
    "title": "How many recipes did I just change?",
    "alt": "One pink sugar cube tips into two rows of white cubes on a blue table.",
    "image": "covers/cms-sass.webp",
    "body": "<p>There’s a small detail in the <a href=\"#works/codex\">Codex dashboard</a> I like. If you look under all those muffins you’ll see an entry called “Sugar”.</p>\n<p>Just sugar. Somebody can open it, edit it and publish it. Same as an article.</p>\n<p>At Gjirafa, I built features for the Codex CMS admin interface. That one row is probably the easiest way I can explain why building a CMS gets complicated.</p>\n<h3>I only wanted to change the muffins</h3>\n<p>Imagine I’m editing a muffin recipe. It says sugar, but actually for this one I need brown sugar. I click on the ingredient, change the name and save.</p>\n<p>Did I just put brown sugar in everybody’s coffee?</p>\n<p>Depends what I opened. Maybe I changed the ingredient on this recipe. Maybe I renamed the entry that every recipe on two websites is using.</p>\n<p>For a developer looking at the code, these are two completely different things. For the person using the dashboard it can be the same little pencil icon.</p>\n<p>And we’re usually the ones who put it there.</p>\n<h3>There’s a perfectly good reason to share it</h3>\n<p>Say I spelled an ingredient wrong. I’d be very happy to fix it once and have the correction show up everywhere. Imagine opening each recipe one by one for a missing letter.</p>\n<p>So I don’t think another “Are you sure?” popup would help much. Of course I’m sure. I’ve got the recipe open in front of me and it clearly says brown sugar.</p>\n<p>What I’m missing is the information you have as the engineer.</p>\n<p>“This ingredient appears in 36 recipes across two sites.”</p>\n<p>Now I’m interested. Which recipes? Are they already live? Can I see them before I touch anything?</p>\n<p>I’d put that information right beside the name. And on the recipe itself, I’d give the editor an option to replace the ingredient just for these muffins.</p>\n<h3>One question before handing it over</h3>\n<p>If I was testing this screen with an editor I’d stop them just before they click Save and ask which pages they expect to change.</p>\n<p>Then I’d check what our code is about to do.</p>\n<p>If the two answers are different, I’d leave the editor alone and go fix the screen.</p>"
  },
  {
    "slug": "web-mobile",
    "meta": "13 Dec 2025 · Web & mobile",
    "filters": [
      2
    ],
    "title": "I saved it on my phone. Where is it on the website?",
    "alt": "A solid pink heart faces a mirror that reflects only a hollow outline.",
    "image": "covers/web-mobile.webp",
    "body": "<p>When I see an empty list of favorites on my laptop, first thing I check is the email I’m logged in with.</p>\n<p>Same email.</p>\n<p>Then I take out the phone. Everything is there. I refresh the laptop one more time, like this is going to help somehow.</p>\n<p>I’ve worked on the <a href=\"#works/gjirafamall\">GjirafaMall mobile app</a> and a <a href=\"#works/dp-platform\">platform for finding caregivers</a>. On both, it’s easy to imagine somebody saving a few things on the phone to have a proper look later with someone else.</p>\n<p>There’s a small problem with testing this feature. If I save something on my phone and it appears on my laptop, I’m already happy with the result.</p>\n<p>I’d keep both devices open for a few more minutes.</p>\n<h3>Now remove it</h3>\n<p>Let’s use a pair of shoes.</p>\n<p>I’ve saved them on my phone. My laptop shows the same pair. So far everything works.</p>\n<p>I put the phone in airplane mode. On the laptop I remove the shoes because I’ve decided they’re too expensive.</p>\n<p>Back on the phone, still offline, I save a jacket. Then I connect again.</p>\n<p>What should be in my favorites?</p>\n<p>For me, just the jacket.</p>\n<p>The phone has both items. The website has an empty list. If the phone uploads its whole list, the shoes are back. If it downloads the whole list from the website and replaces its own, there goes my jacket.</p>\n<p>And if we decide to keep everything from both sides, I’ll be looking at those shoes for the rest of my life.</p>\n<h3>The one thing the phone actually knows</h3>\n<p>While it was offline I asked it to do exactly one thing. Save the jacket.</p>\n<p>That’s the change I’d send when it connects again. Once the server accepts it, the phone can load the updated list.</p>\n<p>It gets more interesting if I change my mind about the same pair of shoes on both devices. Then we have to decide which change wins, and I’d want the team to agree on that before we build two different answers.</p>\n<p>But for the first test, one jacket is enough.</p>\n<p>The funny thing is if I send you a screenshot of my laptop halfway through this test, you’ll see the exact problem I started the article with.</p>\n<p>An empty list. This time it’s correct.</p>"
  },
  {
    "slug": "building-software",
    "meta": "12 Dec 2025 · Checkout engineering",
    "filters": [
      2
    ],
    "title": "I clicked Pay. Should I click it again?",
    "alt": "Two pink receipts curl out of a single printer against a yellow background.",
    "image": "covers/building-software.webp",
    "body": "<p>The bank notification arrives before the website finishes loading.</p>\n<p>You wait a bit. The little circle keeps turning.</p>\n<p>Then you get “Something went wrong. Please try again.”</p>\n<p>Honestly, this is one of the few times I’ll do exactly the opposite of what the website tells me. I’ll open my email, check my orders, maybe even open the bank app again. Anything except click that button.</p>\n<p>I worked on checkout at <a href=\"#works/gjirafamall\">GjirafaMall</a>. The part of checkout I find most interesting is those few seconds where the customer and the shop can have completely different ideas about what just happened.</p>\n<h3>What does “try again” actually do?</h3>\n<p>Imagine the payment provider approved the payment but the connection dropped before the shop got the answer.</p>\n<p>From the website’s side we waited, got nothing back and eventually stopped waiting. That’s all we know so far.</p>\n<p>Now I have to decide what to put on the screen.</p>\n<p>If I show “Payment failed” I’m guessing. If I send the customer back to the beginning, I’ve given them a very good reason to place a second order.</p>\n<p>My first instinct is to fix the Pay button. Disable it after the first click, show a loading state, make sure nobody can double click.</p>\n<p>All good. Then somebody closes the tab and comes back ten minutes later.</p>\n<h3>I’d like to be able to close the tab</h3>\n<p>I’d give the checkout a reference before sending the payment. If the customer comes back, the shop can look up that same attempt and check what happened with the provider. If we need to repeat the same request, we can reuse its key with a provider that supports it.</p>\n<p>We call that last part idempotency. From the customer’s side the interesting bit is much simpler.</p>\n<p>Can I leave this page without losing my order?</p>\n<p>I’d like the page to say something like “We’re checking your payment. You can close this page and follow the order here.” And I’d want that link to work from another device.</p>\n<p>There’s one more person I’d give the same reference to. Whoever answers the phone when I call the shop.</p>\n<p>Because the first question they’ll probably ask me is what’s my order number.</p>\n<p>And the whole reason I’m calling is I never got one.</p>"
  },
  {
    "title": "Being the first engineer is a responsibility I underestimated",
    "slug": "first-engineer",
    "meta": "2024 · Leadership reflection",
    "filters": [
      1
    ],
    "alt": "A concrete building balanced on a single pink toy brick.",
    "image": "covers/first-engineer.webp",
    "body": "<p>I used to think the best part of being the first engineer on a project would be choosing everything myself.</p>\n<p>And to be honest, that part is quite nice.</p>\n<p>In 2024 I was the first engineer on a platform to help families find caregivers. I worked on the frontend and backend architecture, set up the environments on Azure and later led the team building the website, the web app and the dashboard for the people running it.</p>\n<p>If you asked me in the beginning what I was worried about, probably I’d have told you something about the database or how we were going to deploy.</p>\n<p>What I underestimated was how many decisions I’d make without even noticing.</p>\n<h3>Take one field on a form</h3>\n<p>Imagine you’re building a profile for a caregiver. Somewhere on the page you need to show when this person is available.</p>\n<p>I can add a date picker in a few minutes.</p>\n<p>Now say I’m available for the whole month of June, then I’m going home for two weeks. After that I can start again. Which date should I put there?</p>\n<p>As an engineer I can say ok, for the first version we’ll keep it simple. One date. We’ll come back to it later.</p>\n<p>Fair enough. I’d probably still do it.</p>\n<p>Only, by the time we come back to it, another developer has used that date to build the search. Someone else is sending emails to families based on it. A colleague has a spreadsheet on the side because she’s the only one who knows about the two weeks in July.</p>\n<p>And now I have to explain why we decided that a person can only have one period of availability.</p>\n<p>We didn’t. I just needed a date picker.</p>\n<h3>The second engineer has a different problem</h3>\n<p>When I’m alone on a project I know which parts I spent a week thinking about and which ones I added on Friday afternoon so I could finish the screen.</p>\n<p>For the next person joining, both look exactly the same in the code.</p>\n<p>This is the part I’d do a bit differently if I was starting again. For something like availability I’d leave a short note with the example we can’t handle yet. Even better, I’d ask the person who speaks with the caregivers how often this actually happens.</p>\n<p>Maybe once a year. Maybe she has that spreadsheet open all day.</p>\n<p>I can live with a simple first version. What worries me is how easily my first guess becomes a rule that everybody else thinks they have to follow.</p>"
  }
]

const $=s=>document.querySelector(s),view=$('section'),email='shala_leon@outlook.com',form=$('form')
const paths={
ai:'M12 2 21 7V17L12 22 3 17V7ZM3 7l9 5 9-5M12 12v10M7.5 4.5l9 5v5',
code:'M8 6l-6 6 6 6M16 6l6 6-6 6M14 3l-4 18',
data:'M3 6a9 3.5 0 1 0 18 0A9 3.5 0 1 0 3 6M3 6v12a9 3.5 0 0 0 18 0V6M3 12a9 3.5 0 0 0 18 0',
team:'M5 8a4 4 0 1 0 8 0 4 4 0 1 0-8 0M2 21v-2a5 5 0 0 1 5-5h4a5 5 0 0 1 5 5v2M17 4a4 4 0 0 1 0 8M18 15a5 5 0 0 1 4 5v1',
mail:'M3 5h18v14H3z M3 6l9 7 9-7',
phone:'M4 3h4l2 5-3 2q2 5 7 7l2-3 5 2v4q0 2-4 1Q5 18 3 7q-1-4 1-4Z',
pause:'M9 5v14M15 5v14',play:'M6 4l13 8-13 8Z',up:'M12 20V4M5 11l7-7 7 7',
home:'M16 7a4 4 0 1 1-8 0 4 4 0 0 1 8 0M4 21v-2a6 6 0 0 1 6-6h4a6 6 0 0 1 6 6v2',
resume:'M2 8l10-5 10 5-10 5zM6 11v6q6 5 12 0v-6M22 8v8',
works:'M3 7h18v13H3zM8 7V4h8v3M3 11q9 5 18 0M12 12v3',
blog:'M5 4h16v14q0 2-2 2H4q-2 0-2-2V8h3v10M9 8h8M9 12h8M9 16h4',
contact:'M2 10L22 2l-8 20-3-9zM11 13L22 2',
sun:'M17 12a5 5 0 1 1-10 0 5 5 0 1 1 10 0M12 1v2M12 21v2M1 12h2M21 12h2M4 4l2 2M18 18l2 2M4 20l2-2M18 6l2-2',
moon:'M21 14A9 9 0 0 1 10 3 9.2 9.2 0 1 0 21 14Z'}
const icon=id=>'<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round"><path d="'+paths[id]+'"/></svg>'
const menu={home:'About',resume:'Experience',works:'Work',ai:'AI Engineering',blog:'Writing',contact:'Contact'}
$('nav').innerHTML=Object.entries(menu).map(([key,t])=>'<a aria-label="'+t+'" href="#'+key+'">'+icon(key)+'<span>'+(key==='ai'?'AI<span class="eng"> Engineering</span>':t)+'</span></a>').join('')
const tabs=[...document.querySelectorAll('nav a')]
const motion=$('#motion'),surface=$('#waves'),ctx=surface.getContext('2d')
const reduce=matchMedia('(prefers-reduced-motion: reduce)')
const pref=(key,v)=>{try{if(v===undefined)return localStorage.getItem(key);localStorage.setItem(key,v)}catch{}}
let light=pref('appearance')==='light',paused=pref('motion')==='off'||(reduce.matches&&pref('motion')!=='on'),frame,clock=0,last=0,w=0,h=0
function draw(){
 if(!ctx||!w||!h)return
 ctx.clearRect(0,0,w,h)
 const t=clock/1000, count=w<800?12:23, step=Math.max(9,w/128)
 const colors=light?['#bd1863','#6632d3']:['#ff4a9a','#a077ff']
 for(let side=0;side<2;side++){
  ctx.save()
  if(side){ctx.translate(w,h);ctx.rotate(Math.PI)}
  let gradient=ctx.createLinearGradient(0,0,w,0)
  gradient.addColorStop(0,colors[side]);gradient.addColorStop(.56,colors[1-side]);gradient.addColorStop(1,colors[side])
  ctx.strokeStyle=gradient
  for(let j=0;j<count;j++){
   const f=j/(count-1),phase=.29*t+side*2.9
   const y=x=>h*(.14+.33*x+.095*Math.sin(x*7.6+phase*.85+f*1.5)-.21*Math.sin(3.6*x+.4+Math.sin(phase)*.38)+(.19+.11*Math.sin(5*x+phase*.64))*(f-.5)+.07)
   ctx.beginPath()
   for(let x=-step;x<w+step;x+=step)ctx.lineTo(x,y(x/w))
   ctx.lineWidth=j%7===0?1.35:.86
   ctx.globalAlpha=(light ? .55 : 1)*(.17+.22*(1-f)+.09*Math.sin(f*7+phase))
   ctx.stroke()
   if(j%4===1){
    const pos=(.014*t*(1+j%5*.18)+j*.293+side*.18)%1.16-.08
    const x=w*pos,yy=y(pos)
    ctx.beginPath();ctx.moveTo(x,yy)
    for(let k=1;k<9;k++)ctx.lineTo(x-k*3,y(pos-k*3/w))
    const tail=ctx.createLinearGradient(x-24,0,x,0);tail.addColorStop(0,colors[side]+'00');tail.addColorStop(1,colors[side])
    ctx.strokeStyle=tail;ctx.lineWidth=1.6;ctx.globalAlpha=.72;ctx.stroke();ctx.strokeStyle=gradient
    ctx.shadowBlur=9;ctx.shadowColor=colors[side];ctx.fillStyle=light?colors[side]:'#fff0ff'
    ctx.beginPath();ctx.arc(x,yy,1.7,0,Math.PI*2);ctx.fill();ctx.shadowBlur=0
   }
  }
  ctx.restore()
 }
}
function fit(){
 if(!ctx)return
 const ratio=Math.min(devicePixelRatio||1,1.5)
 w=surface.clientWidth;h=surface.clientHeight
 surface.width=Math.round(w*ratio);surface.height=Math.round(h*ratio);ctx.setTransform(ratio,0,0,ratio,0,0);draw()
}
function tick(now){
 if(now-last>=40){clock+=Math.min(90,now-last);last=now;draw()}
 frame=requestAnimationFrame(tick)
}
function applyMotion(){
 cancelAnimationFrame(frame)
 document.documentElement.classList.toggle('running',!paused)
 motion.innerHTML=icon(paused?'play':'pause')
 motion.title=paused?'Play background animation':'Pause background animation'
 motion.setAttribute('aria-label',motion.title)
 if(!paused&&!document.hidden&&ctx){last=performance.now();frame=requestAnimationFrame(tick)}
}
function setTheme(){
 document.documentElement.classList.toggle('light',light)
 $('#theme').innerHTML=icon(light?'moon':'sun')
 $('#theme').title=light?'Use dark theme':'Use light theme'
 $('#theme').setAttribute('aria-label',$('#theme').title)
 draw()
}
$('#theme').onclick=()=>{light=!light;pref('appearance',light?'light':'dark');setTheme()}
motion.onclick=()=>{paused=!paused;pref('motion',paused?'off':'on');applyMotion()}
reduce.addEventListener('change',()=>{paused=reduce.matches||pref('motion')==='off';applyMotion()})
document.addEventListener('visibilitychange',applyMotion)
const compactNav=matchMedia('(max-width:440px)')
function placeSwitches(){ $(compactNav.matches?'aside':'.rail').append($('.switches')) }
placeSwitches()
compactNav.addEventListener('change',placeSwitches)
setTheme();fit();applyMotion()
const mobile=matchMedia('(max-width:800px)'),up=$('#up'),progress=$('#progress')
up.innerHTML=icon('up')
function track(){
 const node=mobile.matches?document.scrollingElement:view
 const max=node.scrollHeight-node.clientHeight,current=node.scrollTop
 progress.style.transform='scaleX('+(max>4?Math.min(1,Math.max(0,current/max)):0)+')'
 const percent=view.querySelector('.reader-actions span')
 if(percent)percent.textContent=(max>4?Math.min(100,Math.max(0,Math.round(100*current/max))):100)+'% read'
 up.hidden=!view.contains(up)||current<Math.max(210,node.clientHeight*.55)
}
up.onclick=()=>{view.focus({preventScroll:true});(mobile.matches?window:view).scrollTo({top:0,behavior:reduce.matches||paused?'instant':'smooth'})}
window.addEventListener('resize',()=>{fit();track()})
window.addEventListener('scroll',track,{passive:true});view.addEventListener('scroll',track,{passive:true})
view.addEventListener('load',track,true);view.addEventListener('toggle',track,true)

const tags=s=>'<div class="tags">'+s.split('|').map(t=>'<span>'+t+'</span>').join('')+'</div>'
const items=a=>a.map(([t,p])=>'<div class="item"><h3>'+t+'</h3><p>'+p+'</p></div>').join('')
const filters=(tab,labels,now)=>'<div class="filters">'+labels.map((t,i)=>'<a '+(i===now?'class="active" aria-current="true"':'')+' href="#'+tab+(i?'/'+i:'')+'">'+t+'</a>').join('')+'</div>'
const heading=(id,t)=>'<div class="eyebrow">'+icon(id)+menu[id]+'</div><h2>'+t+'</h2>'
const weave='<div class="weave" aria-hidden="true"><svg viewBox="0 0 300 260" preserveAspectRatio="none" fill="none"><defs><linearGradient id="thread" x2="1" y2=".6"><stop stop-color="#ff65aa"/><stop offset="1" stop-color="#ad92ff"/></linearGradient></defs>'+Array.from({length:21},(_,j)=>{
 const d='M -10 '+(48-j*5)+' Q '+(140+j*5)+' '+(130-j*9)+' '+(178+j*4)+' '+(145-j*5)+' T 326 '+(252-j*6)
 return '<path d="'+d+'" stroke="url(#thread)" stroke-width=".9" opacity=".45"/>'+(j%8===1?'<path class="trace" pathLength="428" d="'+d+'" stroke="#fcc4ec" stroke-width="2.1" style="animation-delay:-'+(j/3)+'s"/>':'')
}).join('')+'</svg></div>'
function readingTime(item){
 const words=item.body.replace(/<[^>]*>/g,' ').trim().split(/\s+/).length
 return Math.max(1,Math.ceil(words/225))+' min read'
}
function navLabel(item,isPost){
 return item.meta+(isPost?' · '+readingTime(item):'')
}
const scrollMemory=new Map()
let lastRoute=''
const scroller=()=>mobile.matches?document.scrollingElement:view
function savePlace(){if(lastRoute&&/^#(works|blog)(\/[1-4])?$/.test(lastRoute))scrollMemory.set(lastRoute,scroller().scrollTop)}
function restorePlace(tab,slug,hash){
 const route=hash||'#home'
 const ref=lastRoute.split('/')
 const fromDetail=ref[0]==='#'+tab&&ref[1]&&!/^\d+$/.test(ref[1])
 const dest=fromDetail&&(!slug||/^\d+$/.test(slug))?scrollMemory.get(route)||0:0
 scroller().scrollTop=dest
 lastRoute=route
 const title=view.querySelector('.reading h2,.services h2,.lab h2')
 document.title=(title?.textContent||menu[tab]||'Privacy')+' · Leon Shala — Senior Software Engineer · Applied AI'
 const first=view.firstElementChild
 if(first)first.classList.add('arrive')
 requestAnimationFrame(track)
}
const about=`<div class="hero"><div class="hello">Hi, I’m Leon.</div>
<h2><span>I build products,</span> <span>lead teams and</span> <mark>still write code.</mark></h2>
<p>I’ve spent over five years building web and mobile products. I like working with founders early on, when we’re still figuring out what’s worth building. These days, most of my work is in applied AI.</p>
<div class="actions"><a class="cta" href="#works">Explore my work <span aria-hidden="true">→</span></a><a href="#home/services" class="secondary">What I do <span aria-hidden="true">↗</span></a></div>
<div class="demo-pair" role="group" aria-label="Interactive demos">
 <a class="studio-link" href="https://leonsh10.github.io/tracebench/" target="_blank" rel="noopener">
  <span class="orbit-mini" aria-hidden="true">${traceArt()}</span>
  <span>Tracebench<small>Compare agent runs</small></span><span aria-hidden="true">↗</span>
 </a>
 <a class="studio-link" href="#ai/playground/outage">
  <span class="orbit-mini" aria-hidden="true">${loopArt()}</span>
  <span>Reliability Lab<small>Simulate failures</small></span><span aria-hidden="true">→</span>
 </a>
</div></div>`
function traceArt(){
 const traces=Array.from({length:24},(_,i)=>{
   const d=i*.85
   return '<path d="M4 '+(30+d)+' C32 '+(4+d)+',39 '+(85-d)+',67 '+(42-d/2)+' S101 '+(16+d)+',116 '+(27+d)+'"/>'
 }).join('')
 return '<svg viewBox="0 0 120 94" fill="none" stroke="url(#trace-gradient)" stroke-width="1.3" aria-hidden="true"><defs><linearGradient id="trace-gradient"><stop stop-color="var(--pink)"/><stop offset=".6" stop-color="var(--violet)"/><stop offset="1" stop-color="#8799ff"/></linearGradient></defs><g opacity=".8">'+traces+'</g><g transform="translate(0 94) scale(1 -1)" opacity=".5">'+traces+'</g></svg>'
}
// A bundle of continuous paths forms the loop illustration. Only the light trails animate.
function loopArt(){
 const tau=Math.PI*2
 const strands=Array.from({length:36},(_,j)=>{
  const phase=j*tau/36
  const points=Array.from({length:161},(_,i)=>{
   const t=tau*i/160, twist=phase+3*t
   const r=63+14*Math.sin(3*t+.5)+17*Math.cos(twist)
   const x=r*Math.cos(t),y=r*Math.sin(t)*.85+13*Math.sin(twist)+9*Math.cos(2*t)
   return (x+112).toFixed(1)+','+(y+101).toFixed(1)
  })
  return '<path d="M'+points.join(' ')+'Z" pathLength="100"/>'
 })
 return '<svg class="agent-orbit" aria-hidden="true" viewBox="0 0 224 202" fill="none"><defs><linearGradient id="loop-color" x1="0" y1=".2" x2="1" y2=".8"><stop stop-color="var(--pink)"/><stop offset=".5" stop-color="var(--violet)"/><stop offset="1" stop-color="#728bff"/></linearGradient></defs><g stroke="url(#loop-color)" stroke-width=".88" opacity=".76">'+strands.join('')+'</g><g class="sparks" stroke="currentColor" stroke-linecap="round" stroke-width="1.7" stroke-dasharray=".35 99.65">'+[0,9,18,27].map(i=>strands[i]).join('')+'</g></svg>'
}
const skillLine=list=>'<div class="skill-line">'+list.split('|').map(label=>'<span>'+label+'</span>').join('')+'</div>'
const specialties=[
 ['code','Web & mobile','I build everything from shopping apps you use on the go to dashboards you spend all day in.','React|Vue|React Native'],
 ['data','Backend & APIs','I write the APIs that keep apps in sync and the jobs that keep running after you close them.','NestJS|GraphQL|Redis'],
 ['team','Technical leadership','I set technical priorities, mentor engineers and write code alongside the team.','Architecture|Mentoring']
]
const services=`<div class="services">
 <a class="back" href="#home">← About</a>
 <div class="service-head"><h2>What I do</h2><a class="secondary" href="#contact">Get in touch ↗</a></div>
 <a class="ai-feature" href="#ai">
  ${loopArt()}
  <h3>AI for <mark>everyday work</mark></h3>
  <p>I build AI into the tools people already use so they can find answers faster and spend less time repeating the same steps.</p>
  ${skillLine('Workflow automation|Search|AI agents')}
  <span class="ai-link">How I build agents <span aria-hidden="true">→</span></span>
 </a>
 <div class="specialties">${specialties.map(([key,t,p,skills])=>'<div>'+icon(key)+'<h3>'+t+'</h3><p>'+p+'</p>'+skillLine(skills)+'</div>').join('')}</div>
</div>`
const tech=[
 ['Applied AI','RAG|HyDE|Pinecone|Tool calling|LLM evaluations|Langfuse'],
 ['Programming languages','TypeScript|Python|JavaScript|SQL'],
 ['Web & mobile','React|Next.js|Vue.js|Nuxt.js|React Native|Expo'],
 ['Backend & APIs','Node.js|NestJS|FastAPI|GraphQL|REST'],
 ['Data & messaging','PostgreSQL|Redis|BullMQ'],
 ['Delivery & testing','Azure|Docker|Azure DevOps|GitHub Actions|Playwright|Jest'],
 ['AI-assisted development','Agent harnesses|Parallel agents|MCP'],
 ['Languages','Albanian|English']
]
function resumePage(i){
 const names=['Work history','Education','Skills','How I work','Timeline']
 const j=i
 const content=[
 jobs.slice(0,4).map(([d,t,r,p,s,location,slug],k)=>`<details ${k===0?'open':''}><summary><div><small>${d} · ${location}</small><strong>${t}</strong><span class="jobRole">${r}</span></div></summary><p>${p}</p>${tags(s)}<a class="case-link more" href="#works/${slug}">${slug==='play-sharper'?'See PlaySharper':'Read the case study'} →</a></details>`).join(''),
 items([['Bachelor of Science in Computer Science','<a class="accent" href="https://www.ubt-uni.net/">UBT College ↗</a> · Pristina, Kosovo · 2019 – 2023']]),
 '<div class="split">'+tech.map(([k,v])=>'<div class="item"><h3>'+k+'</h3>'+tags(v)+'</div>').join('')+'</div>',
 items([['Before writing code','I work with the people asking for a feature to understand what takes up their time. Sometimes the best change is removing a step.'],
 ['Working with agents','I write down the constraints, split the work into independent tasks and run agents in parallel. I review the decisions and the tests before anything ships. <a class="more" href="#ai/workflow">See my workflow →</a>'],
 ['Leading a team','I want another engineer to be able to question a decision, understand why we made it and change it without waiting for me. <a class="more" href="#blog/left-tomorrow">What if I left tomorrow? →</a>']])
 ]
 return heading('resume',['Engineering roles','Education','Technical skills','How I work','Career timeline'][j])+filters('resume',names,j)+(j===4?career():content[j])
}

const milestones=[
 ['Web and mobile at Gjirafa','I overhauled two online stores and designed the architecture for GjirafaMall’s first mobile app.','gjirafamall','GjirafaMall'],
 ['Matchday at PlaySharper','I built lineup previews and player cards, then brought live scores, goalscorers and yellow cards into the match view.','play-sharper','PlaySharper'],
 ['Leading the engineering team','I led the engineering team and designed one API for the website, family app and admin dashboard.','dp-platform','Caregiver platform'],
 ['Applied AI in production','When an agent can issue a refund, a timeout becomes a product decision. I work on how we recover and what we check before we reply.','ai-agent','Patient support']
]
function career(){
 return '<div class="career">'+milestones.map(([title,copy,slug,link])=>{
  const [period]=jobs.find(job=>job[6]===slug)
  return `<a href="#works/${slug}"><div><small>${period}</small><h3>${title}</h3><p>${copy}</p><span>${link} ↗</span></div></a>`
 }).join('')+'</div>'
}
const decisions=[
 ['GjirafaMall','Build the components or adopt a library?','gjirafamall',
 'Five of us needed to build screens that felt like the same app. I looked at the React Native libraries available at the time. I couldn’t find a good fit for the designs we had.',
 'I kept a small design system in the app repository. We shared product cards, filters and bottom sheets. A separate package would have added a release step for a single consumer.',
 'We owned the maintenance. Today I’d try the hardest screen with an existing library first. I’d only extract our own package once a second app needed it.'],
 ['Dardania','How many services does a team of four need?','dp-platform',
 'The website, dashboard and family app needed consistent rules. Splitting the backend into services would have given them independent release schedules, along with more deployments to look after.',
 'I kept a modular monolith. Each module had its own controllers and services. Services could call each other through dependency injection, while repositories handled database access. We deployed one backend.',
 'A shared release makes it easy to change several modules together. It also means a change in one goes out with the rest. I’d split a module once its scaling or release needs started slowing the others down.'],
 ['Tracebench','Would I ship the higher-scoring agent?','tracebench',
 'In a sample run, the new agent got a better average score but asked a tool to remove a guest from the wrong workspace. The reply looked fine.',
 'I check tool arguments against the expected values and flag cases that used to pass. The demo blocks the release on two regressions.',
 'An exact match makes sense for a workspace ID. For a written answer I’d want to allow different ways of saying the same thing.'],
 ['Aios Medical','Where should a retry start?','ai-agent',
 'Imagine the model times out after the refund tool runs. Replaying the entire conversation is simple, but the payment may already have gone through.',
 'I built failover between model providers and preserved the conversation and tool results. Once there’s a receipt, the next model can pick up from there. I’d rather retry the reply than repeat a payment.',
 'A second provider adds translation work between message formats. I’d keep testing what happens when a tool times out before it returns a receipt. That’s where you need to check the payment state first.','playground/duplicate'],
 ['Aios Medical','Can a second model catch a bad reply?','ai-agent',
 'An agent can call the right tool and still describe the wrong outcome. A successful tool call alone tells us very little about the answer the patient sees.',
 'We run a separate model to check the response in production. If validation fails, the agent gets another chance to write it. In the lab you can watch a draft with the wrong amount get rejected.',
 'The extra call costs time, and a validator can be wrong too. For an amount or a receipt number I’d start with an exact comparison. I’d save model judgment for the parts that need context.','playground/validation'],
 ['Aios Medical','Which model change would I ship?','ai-agent',
 'One convincing answer can make a model change look better than it is. A different run of the same conversation can take a different path.',
 'I record cost and latency per run. We compare named configurations and repeat local evaluations, checking the answer and which tools the agent chose.',
 'Repeating runs takes time. I’d first look at cases that used to pass and now fail. A small gain in the average can hide a new failure in a high-impact task.','evaluations'],
 ['Dardania','When should I stop making every decision?','dp-platform',
 'As the first engineer I knew where most things lived. When we grew to four, waiting for me to answer every question would have slowed everyone down.',
 'I worked with the founders on priorities and mentored the engineers. For shared API changes I wanted us to agree on what each client needed before working through implementation details.',
 'Agreeing up front takes longer than writing the first version alone. One thing I’d do earlier is write down why we ruled out an alternative, so the next person knows when it’s worth revisiting.']
]
function choices(){
 return heading('works','Engineering decisions')+'<p class="lead3">What I chose, why I chose it and what I’d do differently today.</p><div class="choice-list">'+decisions.map(([team,q,slug,why,what,now,lab],i)=>`<details ${i===0?'open':''}><summary><div><small>0${i+1} · ${team}</small><h3>${q}</h3></div></summary>
 <p>${why}</p><p>${what}</p><h4>What I’d revisit</h4><p>${now}</p>
 <div class="line"><a class="more" href="#works/${slug}">View project →</a>${lab?'<a class="more" href="#ai/'+lab+'">Try it in the lab ↗</a>':''}</div></details>`).join('')+'</div>'
}

const slugFor=(tab,entry,filter)=>'#'+tab+'/'+entry.slug+(filter?'/'+filter:'')
function gallery(tab,slug,back){
if(tab==='works'&&slug==='decisions')return '<a class="back" href="#works">← Work</a>'+choices()
const blog=tab==='blog',list=blog?posts:work,names=blog?['All','Leadership','Architecture','Applied AI']:['All','Web','Mobile','E-commerce','Applied AI']
let item=list.find(e=>e.slug===slug),i=Number(item?back:slug)||0
if(!Number.isInteger(i)||!names[i]||(item&&i&&!item.filters.includes(i)))i=0
if(item){
const image = '<img fetchpriority="high" class="cover'+(blog?' post-cover':'')+'" src="'+item.image+'" alt="'+(item.alt||'')+'">'
const cover = item.coverSource
  ? '<figure class="app-screens"><a href="'+item.image+'" aria-label="View full size: '+item.alt+'">'+image+'</a><figcaption><a href="'+item.coverSource+'" target="_blank" rel="noopener">Current iOS screens from the App Store ↗</a></figcaption></figure>'
  : image
const group=list.filter(t=>!i||t.filters.includes(i)),next=group[(group.indexOf(item)+1)%group.length]
return '<div class="reading"><div class="line reader-nav"><a class="back" href="#'+tab+(i?'/'+i:'')+'">← '+menu[tab]+'</a>'+(group.length>1?'<a class="back" href="'+slugFor(tab,next,i)+'">Next '+(blog?'article':'project')+' →</a>':'')+'</div><small class="kicker">'+navLabel(item,blog)+'</small><h2>'+(item.headline||item.title)+'</h2>'+(item.summary||'')+cover+item.body+(blog?'':'<div class="path-links"><a href="#works/decisions">Explore engineering decisions →</a></div>')+'<div class="line"><a href="#'+tab+(i?'/'+i:'')+'">← '+menu[tab]+'</a>'+(blog&&group.length>1?'<a href="'+slugFor(tab,next,i)+'">Next article →</a>':'<a href="#contact">Get in touch ↗</a>')+'</div></div>'
}
return heading(tab,blog?'Notes on engineering':'Selected work')+(blog?'':'<div class="path-links"><a href="#works/decisions">Engineering decisions →</a><a href="#resume/4">Career timeline →</a></div>')+filters(tab,names,i)+'<div class="cards">'+list.filter(t=>!i||t.filters.includes(i)).map(t=>'<a class="card" href="'+slugFor(tab,t,i)+'"><div class="media"><img loading="lazy" decoding="async" src="'+t.image+'" alt=""></div><div class="desc"><small>'+t.meta+'</small><h3>'+t.title+'</h3></div><span class="more">'+(blog?'Read article':(t.slug==='tracebench'?'View project':'Read case study'))+' ↗'+(blog?'<span>'+readingTime(t)+'</span>':'')+'</span></a>').join('')+'</div>'
}
form.addEventListener('input',event=>{
 event.target.setCustomValidity('')
 if(!form.querySelector('button').disabled)form.querySelector('#result').textContent=''
})
form.onsubmit=async event=>{
event.preventDefault()
let result=form.querySelector('#result'),button=form.querySelector('button')
if(button.disabled)return
if(form.elements.namedItem('website').value){
 form.reset()
 result.textContent='Thanks for getting in touch!'
 return
}
for(const key of ['name','topic','message']){
 const field=form.elements.namedItem(key)
 if(!field.value.trim()){field.setCustomValidity('Please fill in this field.');field.reportValidity();return}
}
button.disabled=true;result.textContent='Sending…'
const controller=new AbortController(),timer=setTimeout(()=>controller.abort(),20000)
try{
if(location.protocol!=='https:')throw Error()
const payload=new URLSearchParams(new FormData(form));payload.set('form-name','contact')
const r=await fetch('/',{signal:controller.signal,method:'POST',headers:{'Content-Type':'application/x-www-form-urlencoded'},body:payload.toString()})
if(!r.ok)throw Error()
form.reset();result.textContent='Thanks for getting in touch! Your message is on its way.'
}catch{result.textContent='That didn’t go through. Try again or email '+email+'.'}
finally{clearTimeout(timer);button.disabled=false;if(view.contains(form))result.scrollIntoView({block:'nearest'})}
}
function show(routeHash=routeFromURL()){
requestAnimationFrame(track)
savePlace()
stopRun()
let [tab,slug,back]=routeHash.slice(1).split('/')
if(tab==='home'&&slug==='applied-ai'){tab='ai';slug='architecture';back=({1:'loop',2:'tools',3:'validation'})[back]||'search'}
if(!Object.hasOwn(menu,tab)&&tab!=='privacy')tab='home'
tabs.forEach(a=>{let active=a.hash==='#'+tab;a.classList.toggle('on',active);if(active)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current')})
$('#park').append(form,up)
if(tab==='home')view.innerHTML=slug==='services'?services:about.replace('class="hero">','class="hero">'+weave)
if(tab==='resume')view.innerHTML=resumePage([1,2,3,4].includes(Number(slug))?Number(slug):0)
if(tab==='blog'||tab==='works')view.innerHTML=gallery(tab,slug,back)
if(tab==='ai')renderLab(slug,back)
if(tab==='contact'){
view.innerHTML=heading(tab,'Let’s talk.')+'<div class="contact-info"><p>Have a project in mind, a technical question or just want to exchange ideas? I’d love to hear from you.</p><a href="mailto:'+email+'">'+icon('mail')+email+'</a></div><div class="contact-social"><a class="more" href="https://www.linkedin.com/in/leonshala/">LinkedIn ↗</a><a class="more" href="https://github.com/leonsh10">GitHub ↗</a></div>'
view.insertBefore(form,view.querySelector('.contact-social'))
}
if(tab==='privacy')view.innerHTML='<div class="reading"><a class="back" href="#home">← About</a><h2>Privacy policy</h2><p>I’m Leon Shala. I host this portfolio on Netlify. When you visit, Netlify processes technical details like your IP address and request logs to load the site and keep it secure.</p><p>If you change the theme or pause the background animation, this site saves your preference in your browser so it sticks the next time you visit.</p><h3>When you send a message</h3><p>Netlify Forms stores your name, email address, subject and message. It checks for spam and emails me a copy of messages that pass the filter. I use those details to reply to you. Please leave out anything sensitive or confidential.</p><p>If you’d like a copy of your message or want me to correct or delete it, email me at <a href="mailto:'+email+'">'+email+'</a>. You can also read <a href="https://www.netlify.com/privacy/">Netlify’s privacy policy</a>.</p></div>'
if(location.hash&&!document.activeElement.closest('nav'))view.focus({preventScroll:true})
setupReading(tab,slug)
linkPages()
restorePlace(tab,slug,routeHash)
}
document.querySelector('#paper').innerHTML='<h1>Leon Shala</h1><p>Senior Software Engineer · Applied AI · Pristina, Kosovo · '+email+' · leonshala.dev</p>'+jobs.map(([d,t,r,p,s])=>'<h3>'+t+' · '+d+'</h3><b>'+r+'</b><p>'+p+'</p><p>'+s.split('|').join(' · ')+'</p>').join('')
document.querySelector('nav').addEventListener('keydown',event=>{
 const current=tabs.indexOf(event.target)
 if(current<0)return
 const target={...(!mobile.matches?{ArrowUp:(current+tabs.length-1)%tabs.length,ArrowDown:(current+1)%tabs.length}:{}),ArrowLeft:(current+tabs.length-1)%tabs.length,ArrowRight:(current+1)%tabs.length,Home:0,End:tabs.length-1}[event.key]
 if(typeof target==='number'){event.preventDefault();tabs[target].focus();tabs[target].click()}
})
function setupReading(tab,slug){
 const reader=view.querySelector('.reader-nav')
 if(!reader)return
 reader.querySelector('a').after(up)
 const path=cleanPath('#'+tab+'/'+slug)
 const url='https://leonshala.dev'+path
 const tools=document.createElement('div')
 tools.className='reader-actions'
 tools.innerHTML='<span aria-hidden="true">0% read</span><button type="button" aria-live="polite">Copy link ↗</button>'
 const btn=tools.querySelector('button')
 btn.onclick=async()=>{
   try{await navigator.clipboard.writeText(url);btn.textContent='Link copied ✓'}
   catch{
    const field=document.createElement('input')
    field.type='text';field.readOnly=true;field.setAttribute('aria-label','Page link')
    field.value=url;tools.replaceChildren(field);field.select()
   }
 }
 view.querySelector('.reading h2').after(tools)
}

const isWeb=location.protocol.startsWith('http')
if(isWeb&&!document.querySelector('base')){
 const base=document.createElement('base')
 base.href='/'
 document.head.prepend(base)
}
function routeFromURL(){
 if(location.hash)return location.hash
 const page=location.pathname.match(/^\/(writing|work)\/([a-z0-9-]+)\/?$/)
 return page?'#'+(page[1]==='work'?'works':'blog')+'/'+page[2]+(history.state?.filter?'/'+history.state.filter:''):''
}
function cleanPath(hash){
 const [,kind,slug]=hash.match(/^#(works|blog)\/([a-z][a-z0-9-]*)/)||[]
 if(!slug||slug==='decisions')return null
 return '/'+(kind==='works'?'work':'writing')+'/'+slug+'/'
}
function linkPages(){
 if(!isWeb)return
 view.querySelectorAll('a[href^="#"]').forEach(a=>{
  const url=cleanPath(a.hash)
  if(url){a.dataset.route=a.hash;a.setAttribute('href',url)}
 })
}
function navigate(){
 const h=routeFromURL()
 if(lastRoute!==(h||'#home'))show(h)
}
if('scrollRestoration' in history)history.scrollRestoration='manual'
onhashchange=navigate
onpopstate=navigate
document.addEventListener('click',e=>{
 const a=e.target.closest('a[data-route],a[href^="#"]')
 if(!a||e.metaKey||e.ctrlKey||e.altKey||e.shiftKey||e.button!==0||e.defaultPrevented)return
 const h=a.dataset.route||a.hash
 if(isWeb){
   e.preventDefault()
   const url=cleanPath(h)||'/'+h
   if(h!==routeFromURL())history.pushState({filter:cleanPath(h)?h.split('/')[2]:null},'',url)
   show(h)
 }else if(h===location.hash)(mobile.matches?window:view).scrollTo(0,0)
})
show(routeFromURL())

