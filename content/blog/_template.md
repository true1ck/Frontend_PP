---
# COPY THIS FILE to content/blog/<slug>.md. Files that start with "_" are never published.
#
# Publishing rule: a post goes live in the first build where `draft` is not true
# AND `date` is today or earlier (IST). The daily rebuild publishes the next post by itself.
title: "Answer the reader's question in the title, under 60 characters if you can"
description: "One or two sentences, 120 to 160 characters, that give the direct answer. It is the search snippet and the lede under the title."
slug: example-post-slug               # lowercase words and hyphens; becomes /blog/example-post-slug
date: 2026-12-20                      # 00:00 IST on this day. Future dates stay hidden until then.
updated: 2026-12-20                   # change when you change facts; shown on the page and in the schema
author: PandaPath team                # keep the team byline unless the owner names a person
category: whatsapp-automation         # whatsapp-automation | ai-for-business | ai-engineering | system-design | marketing-growth | hiring-and-buying
tags: [whatsapp, pricing, india]      # 3 to 5 short tags
draft: true                           # flip to false (or delete the line) once the checklist is done
# cover: /images/blog/example-post-slug.png   # 1200x630 share image; run `npm run blog:cover -- example-post-slug`; falls back to the site image
# service: rag-knowledge-system       # which service the end-of-post box sells; defaults to the category's service
# related: [another-post-slug]        # shown first under "Keep reading"
factChecked: 2026-12-20               # the day you re-opened every source and confirmed prices and policies
faq:                                  # 3 to 5 real questions; shown on the page and in FAQPage JSON-LD
  - q: "A question a buyer would type into Google?"
    a: "A direct answer in one to three sentences. Plain text only."
sources:                              # every price, statistic and policy claim links to one of these
  - title: "Page title as it appears at the source"
    url: "https://example.com/official-page"
    publisher: "Publisher"
---

Open with the answer in under 100 words. Name the subject ("WhatsApp Business API messages cost...") instead of "it" or "this", so a single paragraph still makes sense if a search engine or an AI assistant lifts it on its own.

## What does the reader actually need to know first?

Headings are questions where that is natural. Keep paragraphs to two to four sentences.

> [!EXAMPLE]
> Label anything illustrative as an example. Do not present invented numbers, clients or quotes as real.

| Item | What it means | Source |
| --- | --- | --- |
| Tables | Use them for any comparison of three or more things | [Meta pricing](https://developers.facebook.com/docs/whatsapp/pricing) |

```ts
// Code blocks name their language, so they get highlighted and labelled.
export const answer = 42;
```

> [!CHECKED]
> Use this callout for a fact you verified against the primary source, with the date.

<figure class="diagram">
<svg viewBox="0 0 400 90" role="img" aria-labelledby="d1t d1d">
<title id="d1t">Diagram title</title>
<desc id="d1d">One sentence describing what the diagram shows, for screen readers.</desc>
<rect class="dg-box" x="10" y="20" width="150" height="50" rx="10"/>
<text class="dg-text" x="85" y="50" text-anchor="middle">Customer</text>
<line class="dg-line" x1="160" y1="45" x2="240" y2="45"/>
<rect class="dg-box-accent" x="240" y="20" width="150" height="50" rx="10"/>
<text class="dg-strong" x="315" y="50" text-anchor="middle">Your system</text>
</svg>
<figcaption>Say what the reader should notice in the diagram.</figcaption>
</figure>

## Where does PandaPath fit in?

Link to the relevant service or product with ordinary relative links, for example [our WhatsApp AI Bot service](/services#whatsapp-ai-bot). The call-to-action box at the end of every post is added automatically.
