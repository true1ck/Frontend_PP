---
title: "Fixed price or hourly for an AI project: how to choose"
seoTitle: "Fixed Price vs Hourly Billing for AI Projects: How to Choose"
description: "Fixed price suits a clear, testable outcome. Hourly suits discovery and ongoing tuning. A short paid audit first lets you use both. Here is how to decide."
slug: fixed-price-vs-hourly-ai-projects
date: 2026-12-22
updated: 2026-12-22
author: PandaPath team
category: hiring-and-buying
tags: [pricing, contracts, fixed-price, ai-projects, buying-guide]
draft: true
cover: /images/blog/fixed-price-vs-hourly-ai-projects.png
service: ai-business-audit
related: [how-to-hire-an-ai-developer-india]
factChecked: 2026-12-13
faq:
  - q: "Is fixed price or hourly cheaper for an AI project?"
    a: "Neither is cheaper by itself. Fixed price is cheaper for you when the scope is clear, because the builder absorbs overruns inside that scope. Hourly is cheaper when you are still exploring and would otherwise pay a premium for the risk of an unknown scope. Vague scope makes either one expensive."
  - q: "Can an AI project really have a fixed price when the model's behaviour is uncertain?"
    a: "Yes, if the price covers a defined build and acceptance is tied to a test. Write the pass mark down, such as a set of sample questions the system must answer correctly, and keep experiments and open-ended tuning outside the fixed scope."
  - q: "What happens if I want changes during a fixed-price build?"
    a: "Changes inside the agreed scope, including bugs, should not change the price. New scope gets its own estimate before work starts. PandaPath's quotes are locked in this way, and only explicit new scope mid-build is estimated separately."
  - q: "When should I switch from fixed price to hourly or a retainer?"
    a: "After launch, when the work becomes open-ended: tuning prompts, adding small features, watching quality. Agree the monthly hours or budget in advance, and review it every few months."
  - q: "How do I compare two quotes, one fixed and one hourly?"
    a: "Ask both for the same three things: estimated hours, calendar weeks and a list of deliverables. Then ask the hourly vendor for a cap, and ask the fixed-price vendor what is excluded."
sources:
  - title: "PandaPath services and starting prices"
    url: "https://pandapath.in/services"
    publisher: "PandaPath"
  - title: "PandaPath process: scope, build and weekly updates"
    url: "https://pandapath.in/process-tech"
    publisher: "PandaPath"
---

Choose a fixed price when the outcome is clear and you can test it: a WhatsApp assistant, a document search, a website. Choose hourly or a monthly budget when you are exploring, the data is unknown, or the work is open-ended tuning after launch. The safest route for most buyers is a mix: a short paid audit, then a fixed-price build, then an optional support arrangement. Both models fail when the scope is vague, so most of this post is about writing the scope down.

## What is the real difference between the two?

The difference is who carries the risk of the unknown.

| Model | You pay for | Who carries an overrun | Best for |
| --- | --- | --- | --- |
| Fixed price | An agreed outcome | The builder, inside the agreed scope | A defined build with a testable result |
| Hourly (time and materials) | Hours worked | You | Discovery, research, work whose shape is unclear |
| Monthly retainer | A block of time or a stated service each month | Shared, within the monthly limit | Ongoing improvement and support after launch |

Here is what that means in four common situations.

| Situation | Hourly billing | Fixed price |
| --- | --- | --- |
| The work takes longer than estimated, with no change of scope | You pay for the extra hours | No change to the price |
| The work finishes early | You pay for fewer hours | No change, because you bought the outcome |
| You add a feature halfway through | You pay for the extra hours | The feature is estimated and priced before work on it starts |
| The requirements turn out to be unclear | Cost rises as you learn | The price was set on a guess, so expect disputes about what was included |

Hourly rewards honesty and punishes surprise. Fixed price gives you a ceiling and gives the builder a reason to make good estimates. If you change the scope, the fixed price changes too, which is why the scope document matters.

## Why is AI work harder to price?

Software that follows rules either does the thing or it does not. AI software works to a degree. A document search might answer 40 of 50 test questions correctly. Whether that is good enough depends on your business. Quality is a measured number, so a fixed price needs an acceptance test written before the work starts.

> [!EXAMPLE]
> This is an illustration of acceptance wording, not a real contract. "The assistant answers at least 45 of the 50 agreed sample questions correctly, cites the source page for each, and replies 'I could not find this' for the 5 questions that are not in the documents. The sample questions are agreed in writing in week one."

For how to build such a test, see [RAG for company documents](/blog/rag-for-company-documents). The same idea works for a WhatsApp assistant, using a set of sample conversations.

## When does fixed price work well?

- You can describe the result in a paragraph and check it with a demo or a test.
- The inputs exist: documents, an API, a design, a spreadsheet of products.
- You know who will approve things and how fast.
- You want to know the cost before you start.

Under a fixed price, PandaPath's published starting points for typical AI builds look like this.

| Build | Starts from | Timeline | Estimated engineering effort |
| --- | --- | --- | --- |
| [WhatsApp AI Bot](/services#whatsapp-ai-bot) | ₹25,000 | About 2 weeks | 40 to 65 hours |
| [RAG Knowledge System](/services#rag-knowledge-system) | ₹40,000 | About 3 weeks | 65 to 100 hours |
| [Full-stack AI product](/services#full-ai-product-build) | ₹80,000 | 4 to 6 weeks | 140 to 220 hours |

The hours are scoping estimates that show where the effort goes. They are not a rate card, and the final price depends on your scope.

## When does hourly or a retainer work better?

- **Discovery and research.** If the first question is "can this be done with our data at all?", pay for time and treat the answer as the deliverable.
- **Open-ended tuning.** Improving prompts, adding intents and reading chat logs has no natural end. Set a monthly budget instead.
- **A product whose requirements will change every week.** Fixed price needs a stable target.
- **Support after launch.** Monitoring, small fixes and quality checks suit a monthly arrangement.

When you do pay hourly, protect yourself with a cap, a weekly summary of hours against tasks, and the right to stop at any point.

## What belongs in a fixed-price scope?

A fixed price is only as good as the page it points to. Ask for these in writing:

1. **Deliverables:** what you receive, such as the deployed system, source code, documentation and a handover session.
2. **Acceptance tests:** the checks that decide whether it is finished.
3. **Exclusions:** what is not included, so no one assumes it is.
4. **Assumptions:** what you must provide and by when.
5. **Change process:** how new requests are estimated and approved.
6. **Support period:** what happens in the weeks after launch.
7. **Ownership:** code, accounts and keys in your name.
8. **Payment stages:** tied to things you can see.

Assumptions deserve extra care, because they protect both sides. Here are examples of the kind of wording to expect.

```text
Illustrative wording, not legal advice. Have a lawyer review your contract.

- Client provides the source documents by day 3 of the project.
- Client provides API access to the order system by day 5.
- The price covers up to 3 conversation flows. A fourth flow is
  estimated separately before any work on it starts.
- Bugs in delivered scope are fixed at no charge during the support period.
```

## How does PandaPath handle it?

We quote fixed prices, and the quote shows the estimated engineering hours split across phases before the first sprint. Every Friday you get a live staging link plus a short update on what shipped, actual against planned effort, and next week's list. The quote stays locked through bugs and surprises, and only explicit new scope added mid-build gets its own estimate. Full AI product builds include 30 days of post-launch stabilisation. For work that is not ready to be fixed-price, the ₹6,000 [AI & Architecture Audit](/services#ai-business-audit) is a two-hour working session with a written report within 48 hours, and its fee is credited against your first build. An ongoing support arrangement can follow a launch and is agreed separately.

## What should you do this week?

1. Write a one-paragraph description of the outcome you want, and one sentence on how you would check it.
2. List the inputs you can provide and by when.
3. If you cannot do step 1, buy discovery first, not a build.
4. If you can, ask two builders for a fixed price with exclusions listed, and one for an hourly estimate with a cap, then compare the three.

Our guide on [how to hire an AI developer in India](/blog/how-to-hire-an-ai-developer-india) has the ten questions to ask at that stage.
