const portfolioPages = {
  "/": {
    "title": "Leon Shala — Senior Software Engineer · Applied AI",
    "description": "I’m Leon Shala, a senior software engineer in Pristina, Kosovo. Here’s what I’ve built with AI agents, the teams I’ve led and the web and mobile apps I’ve worked on.",
    "image": "previews/leon-shala.jpg"
  },
  "/work/agent-reliability-lab/": {
    "title": "Agent Reliability Lab — Recovering from failed AI tool calls | Leon Shala",
    "description": "I stopped a worker between a $39 refund and the receipt write. Replay the crash or run the SQLite experiment locally to see how the next worker recovers.",
    "image": "previews/work-agent-reliability-lab.jpg"
  },
  "/work/ai-agent/": {
    "title": "Building AI agents that work reliably in production | Leon Shala",
    "description": "How I help AI agents resolve more support requests, keep support running during outages and check the quality, speed and cost of replies.",
    "image": "previews/work-ai-agent.jpg"
  },
  "/work/codex/": {
    "title": "Codex CMS · Building an editor for content we couldn’t predict | Leon Shala",
    "description": "How I built configurable forms and reusable Vue components for editors working across multiple websites.",
    "image": "previews/work-codex.jpg"
  },
  "/work/dp-platform/": {
    "title": "Dardania — Building a caregiving platform from scratch | Leon Shala",
    "description": "I wrote the first website and backend for Dardania, a platform for finding caregivers, then led the engineering team as we built out the product.",
    "image": "previews/work-dp-platform.jpg"
  },
  "/work/gjirafamall/": {
    "title": "GjirafaMall — From architecture to launch on iOS and Android | Leon Shala",
    "description": "I worked on GjirafaMall’s first mobile app from the start, designing its React Native architecture and building the design system, checkout and payments.",
    "image": "previews/work-gjirafamall.jpg",
    "alt": "GjirafaMall mobile app case study with an illustrated shopping screen and a confirmed payment"
  },
  "/work/play-sharper/": {
    "title": "PlaySharper · From predicted lineups to the final whistle | Leon Shala",
    "description": "How I built PlaySharper’s lineup previews, player cards and live match pages with Vue.js, FastAPI and data from a sports provider.",
    "image": "previews/work-play-sharper.jpg"
  },
  "/work/stilltrue/": {
    "title": "StillTrue — Checking documentation against code | Leon Shala",
    "description": "I run StillTrue on every push and pull request in Tracebench and Agent Reliability Lab. See what it caught in my README and try it in your browser.",
    "image": "previews/work-stilltrue.jpg"
  },
  "/work/tracebench/": {
    "title": "Tracebench — Evaluating AI agents | Leon Shala",
    "description": "I tested two prompts with Qwen3 and found a gap in my own checks. Compare an agent’s reply with its tool call and replay both benchmarks.",
    "image": "previews/work-tracebench.jpg"
  },
  "/writing/admin-dashboards/": {
    "title": "Please remember my filters | Leon Shala",
    "description": "Try editing two records in a row. A dashboard that resets the filters after every save makes a short job painfully slow.",
    "image": "previews/writing-admin-dashboards.jpg",
    "published": "2025-12-15"
  },
  "/writing/agent-evaluations/": {
    "title": "The nine conversations I’d read before shipping a better model | Leon Shala",
    "description": "An AI agent gets more answers right after a model change. I look at the conversations it used to get right to see what we’d lose by switching.",
    "image": "previews/writing-agent-evaluations.jpg"
  },
  "/writing/building-software/": {
    "title": "I clicked Pay. Should I click it again? | Leon Shala",
    "description": "The bank confirms a payment while the checkout page is still loading. What should a customer see before they decide whether to try again?",
    "image": "previews/writing-building-software.jpg",
    "published": "2025-12-12"
  },
  "/writing/cms-sass/": {
    "title": "How many recipes did I just change? | Leon Shala",
    "description": "An editor changes one ingredient in a CMS. Which recipes will change with it? A look at how shared content can surprise the people who edit it.",
    "image": "previews/writing-cms-sass.jpg",
    "published": "2025-12-15"
  },
  "/writing/easy-part/": {
    "title": "We automated the easy part. Who is doing the difficult part now? | Leon Shala",
    "description": "When an AI agent takes the routine tickets, the support team gets the hardest ones all day. How do you tell if their job got any easier?",
    "image": "previews/writing-easy-part.jpg"
  },
  "/writing/first-engineer/": {
    "title": "Being the first engineer is a responsibility I underestimated | Leon Shala",
    "description": "As the first engineer on a caregiving platform, I got to choose the stack. The harder part was making those early decisions clear to the next engineer.",
    "image": "previews/writing-first-engineer.jpg"
  },
  "/writing/left-tomorrow/": {
    "title": "What if I left tomorrow? | Leon Shala",
    "description": "Could I leave my laptop at home on holiday? How I spot technical decisions that still depend on one person and share them with the team.",
    "image": "previews/writing-left-tomorrow.jpg"
  },
  "/writing/retry-budget/": {
    "title": "How long should I let a customer wait for a retry? | Leon Shala",
    "description": "If an API call fails, I’ll usually give it another try. If I’m the one waiting for a refund on my phone, I have a little less patience.",
    "image": "previews/writing-retry-budget.jpg"
  },
  "/writing/stilltrue-pull-requests/": {
    "title": "Would I let my own tool block a pull request? | Leon Shala",
    "description": "I tried StillTrue on 80 open-source projects. A missing file in a tutorial made me rethink when a documentation check should stop a merge.",
    "image": "previews/writing-stilltrue-pull-requests.jpg",
    "published": "2026-12-27"
  },
  "/writing/web-mobile/": {
    "title": "I saved it on my phone. Where is it on the website? | Leon Shala",
    "description": "A favorite saved on a phone is missing on the website. Here’s how I’d track down where the two apps fell out of sync.",
    "image": "previews/writing-web-mobile.jpg",
    "published": "2025-12-13"
  },
  "/writing/wrong-workspace/": {
    "title": "The score went up. The agent picked the wrong workspace. | Leon Shala",
    "description": "Both agents confirmed the same change. One sent it to the wrong workspace. A small example of what I check before shipping an AI agent.",
    "image": "previews/writing-wrong-workspace.jpg",
    "published": "2026-12-14"
  }
}

// The HTML includes the same metadata for clients that don't run JavaScript.
// After editing the page list, run node metadata.js to refresh the static heads.
function pageMetadata(path) {
  const home = 'https://leonshala.dev/'
  const url = new URL(path, home).href
  const { title, description, image, alt, published } = portfolioPages[path]
  const author = { '@type': 'Person', name: 'Leon Shala', url: home }
  const website = { '@type': 'WebSite', '@id': home + '#website', name: author.name, url: home }
  const preview = new URL(image, home).href
  const schema = path === '/' ? {
    '@context': 'https://schema.org',
    '@graph': [website, {
      '@type': 'ProfilePage', url, name: title, description,
      isPartOf: { '@id': website['@id'] },
      mainEntity: {
        ...author, '@id': home + '#leon', jobTitle: 'Senior Software Engineer',
        image: home + 'leon-shala.webp',
        sameAs: ['https://github.com/leonsh10', 'https://www.linkedin.com/in/leonshala/']
      }
    }]
  } : {
    '@context': 'https://schema.org',
    '@type': path.startsWith('/writing/') ? 'BlogPosting' : 'Article',
    headline: title.replace(' | Leon Shala', ''), author, description, url,
    image: preview, mainEntityOfPage: url,
    ...(published && { datePublished: published })
  }
  return { title, description, url, schema, properties: {
    'og:url': url, 'og:site_name': author.name, 'og:title': title,
    'og:description': description, 'og:image': preview,
    'og:image:width': '1200', 'og:image:height': '630',
    'og:image:alt': alt || title, 'og:type': path === '/' ? 'website' : 'article',
    ...(published && { 'article:published_time': published })
  }}
}

function updatePageMetadata(path, section) {
  const page = pageMetadata(Object.hasOwn(portfolioPages, path) ? path : '/')
  document.title = section ? section + ' · Leon Shala' : page.title
  document.querySelector('link[rel="canonical"]').href = page.url
  document.querySelector('meta[name="description"]').content = page.description
  const dateTag = document.querySelector('meta[property="article:published_time"]')
  if (!page.properties['article:published_time']) dateTag?.remove()
  for (const [key, value] of Object.entries(page.properties)) {
    let tag = document.querySelector('meta[property="' + key + '"]')
    if (!tag) {
      tag = document.createElement('meta')
      tag.setAttribute('property', key)
      document.head.append(tag)
    }
    tag.content = value
  }
  document.querySelector('script[type="application/ld+json"]').textContent = JSON.stringify(page.schema)
}

if (typeof module !== 'undefined' && require.main === module) {
  const fs = require('node:fs')
  const escape = value => value.replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;')
  for (const path of Object.keys(portfolioPages)) {
    const file = __dirname + path + 'index.html'
    const html = fs.readFileSync(file, 'utf8')
    const { title, description, url, properties, schema } = pageMetadata(path)
    const tags = [
      '<meta name="theme-color" content="#11121d">',
      '<meta name="author" content="Leon Shala">',
      '<link rel="icon" type="image/x-icon" sizes="16x16 32x32 48x48" href="/favicon.ico">',
      '<link rel="icon" type="image/png" sizes="96x96" href="/favicon-96x96.png">',
      '<link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png">',
      '<link rel="manifest" href="/site.webmanifest">',
      '<link rel="stylesheet" href="portfolio.css">',
      '<title>' + escape(title) + '</title>',
      '<meta name="description" content="' + escape(description) + '">',
      '<link rel="canonical" href="' + url + '">',
      ...Object.entries(properties).map(([key, value]) => '<meta property="' + key + '" content="' + escape(value) + '">'),
      '<meta name="twitter:card" content="summary_large_image">',
      '<script type="application/ld+json">' + JSON.stringify(schema).replaceAll('<', '\\u003c') + '</script>'
    ]
    const start = html.indexOf('<meta name="theme-color"')
    const end = html.indexOf('<div id="ambient"')
    if (start < 0 || end < start) throw Error('Unexpected head in ' + file)
    const newline = html.includes('\r\n') ? '\r\n' : '\n'
    fs.writeFileSync(file, html.slice(0, start) + tags.join(newline) + newline + html.slice(end))
  }
}
