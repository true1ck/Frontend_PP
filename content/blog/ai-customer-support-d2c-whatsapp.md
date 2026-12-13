---
title: "AI customer support for D2C brands on WhatsApp: what to automate first"
seoTitle: "AI Customer Support for D2C Brands on WhatsApp: Where to Start"
description: "Automate order status, return requests and product questions first, keep refunds and complaints with people. Includes the webhook code, handover rules and Meta fees."
slug: ai-customer-support-d2c-whatsapp
date: 2026-12-21
updated: 2026-12-21
author: PandaPath team
category: whatsapp-automation
tags: [d2c, ecommerce, customer-support, whatsapp, webhooks]
draft: true
cover: /images/blog/ai-customer-support-d2c-whatsapp.png
service: whatsapp-ai-bot
related: [whatsapp-chatbot-cost-india]
factChecked: 2026-12-13
faq:
  - q: "Which D2C support questions should I automate first?"
    a: "Start with 'where is my order', then return or exchange requests, then product and size questions. Each has a clear answer in your order system or catalogue. Leave refunds, damaged-item disputes and angry customers with a person, and let the bot hand over with the order details attached."
  - q: "What does it cost to run AI support on WhatsApp?"
    a: "Meta charges per delivered business message. In our worked example, a brand with 3,000 support chats and 2,500 shipping updates a month pays about ₹1,208 in Meta fees. AI model usage, hosting and any provider fee come on top, and the build starts from ₹25,000 at PandaPath."
  - q: "Can I send offers in the same WhatsApp thread as support?"
    a: "Only as approved marketing templates, which cost more (₹0.8631 versus ₹0.115 on Meta's India rate card), and only to customers who opted in. Meta decides each template's category from its content, so do not try to dress a promotion up as an update."
  - q: "What if the webhook server goes down?"
    a: "Meta retries failed deliveries with decreasing frequency for up to seven days and may send duplicates. Store each message ID you process and ignore repeats, so a retry never sends a customer two replies."
  - q: "How do I know the bot is helping and not hurting?"
    a: "Track first-response time, the share of chats resolved without a person, the hand-over rate and the wrong-answer rate on a weekly sample of real chats. Read 50 conversations a week for the first two months."
sources:
  - title: "WhatsApp Business Platform pricing"
    url: "https://developers.facebook.com/documentation/business-messaging/whatsapp/pricing"
    publisher: "Meta for Developers"
  - title: "INR list rates: Cost per message in INR on the WhatsApp Business Platform, effective October 1, 2026 (rate card file under Rate cards and volume tiers)"
    url: "https://developers.facebook.com/documentation/business-messaging/whatsapp/pricing#rate-cards-and-volume-tiers"
    publisher: "Meta for Developers"
  - title: "Template categorization"
    url: "https://developers.facebook.com/documentation/business-messaging/whatsapp/templates/template-categorization"
    publisher: "Meta for Developers"
  - title: "Webhook payload reference: messages"
    url: "https://developers.facebook.com/documentation/business-messaging/whatsapp/webhooks/reference/messages"
    publisher: "Meta for Developers"
  - title: "Create a webhook endpoint"
    url: "https://developers.facebook.com/documentation/business-messaging/whatsapp/webhooks/create-webhook-endpoint"
    publisher: "Meta for Developers"
  - title: "Webhooks overview"
    url: "https://developers.facebook.com/documentation/business-messaging/whatsapp/webhooks/overview"
    publisher: "Meta for Developers"
---

A D2C brand should automate the support questions that have one right answer in its own systems: where is my order, how do I return this, which size or variant fits. These can run on WhatsApp through the Business Platform, with the bot reading your order system and catalogue. Refunds, damaged-item disputes and upset customers should go to a person, with the order details already attached. The rest of this post covers what to automate, the webhook code, the Meta fees and a four-week rollout.

## What do D2C customers ask on WhatsApp?

Support volume for an online brand clusters into a handful of types. Sort a month of your own chats into these buckets before you build anything.

| Question type | Automate? | What the bot needs |
| --- | --- | --- |
| Where is my order? | Yes | Read access to order and courier status |
| Return or exchange request | Yes, up to creating the request | Your return policy, order ID, reason, a photo |
| Product, size or stock question | Yes | Your catalogue and size guides |
| Payment failed or double charged | Partly | Read-only payment status, then hand over |
| Refund status | Partly | Read-only status, but a person approves money movement |
| Damaged or wrong item | Hand over | Photos and order details collected, then a person decides |
| Complaint or anger | Hand over | Immediately, with a summary |
| Bulk or wholesale enquiry | Capture the lead | Name, company, quantity, then notify sales |

The rule behind the table is simple. The bot can read, look up, explain and collect. A person decides anything that moves money, makes an exception or needs empathy.

## How does the webhook side work?

Every customer message reaches your server as a webhook call. Three details from Meta's documentation shape the code:

- Meta verifies your endpoint with a GET request. You return status 200 and the `hub.challenge` value if the `hub.verify_token` matches yours.
- Each POST carries an `X-Hub-Signature-256` header. It holds `sha256=` plus an HMAC-SHA256 of the raw request body, using your app secret. Check it before you trust anything in the body.
- Reply with 200 quickly. If you do not, Meta retries with decreasing frequency for up to seven days, and may deliver the same event more than once. Webhooks can also arrive late or out of order.

Here is a minimal Node and Express version of that front door. It verifies, acknowledges, and hands the real work to a queue.

```ts
import crypto from 'node:crypto';
import express from 'express';

const app = express();
const APP_SECRET = process.env.WHATSAPP_APP_SECRET!;
const VERIFY_TOKEN = process.env.WHATSAPP_VERIFY_TOKEN!;
const seen = new Set<string>(); // use Redis or a database table in production

// 1. One-time check when you register the webhook in Meta's dashboard
app.get('/webhook', (req, res) => {
  if (req.query['hub.mode'] === 'subscribe' && req.query['hub.verify_token'] === VERIFY_TOKEN) {
    return res.status(200).send(String(req.query['hub.challenge']));
  }
  return res.sendStatus(403);
});

// 2. Every event: verify the signature on the RAW body, answer fast, work later
app.post('/webhook', express.raw({ type: 'application/json' }), (req, res) => {
  const received = req.get('x-hub-signature-256') ?? '';
  const expected =
    'sha256=' + crypto.createHmac('sha256', APP_SECRET).update(req.body).digest('hex');
  const valid =
    received.length === expected.length &&
    crypto.timingSafeEqual(Buffer.from(received), Buffer.from(expected));
  if (!valid) return res.sendStatus(401);

  res.sendStatus(200); // acknowledge before doing anything slow

  const payload = JSON.parse(req.body.toString('utf8'));
  for (const entry of payload.entry ?? []) {
    for (const change of entry.changes ?? []) {
      for (const message of change.value?.messages ?? []) {
        if (seen.has(message.id)) continue; // a retry, ignore it
        seen.add(message.id);
        void handleCustomerMessage(message); // your router, lookups and reply
      }
    }
  }
});
```

`handleCustomerMessage` is where your product lives: classify the message, look up the order, write a reply, and hand over when needed. Keep everything slow out of the request handler, and log every message ID so you can replay a bad day.

## How should the bot hand over to a person?

A hand-over works only if the person does not have to ask the customer everything again. Make the bot do four things:

1. Tell the customer plainly that a team member is taking over, and when to expect a reply in your working hours.
2. Attach a summary: order ID, what the customer wants, what the bot already tried.
3. Stop replying in that thread until a person hands it back.
4. Notify the right person or queue, not a shared inbox nobody watches.

## What will the Meta fees be?

Meta's per-message categories are on its [pricing page](https://developers.facebook.com/documentation/business-messaging/whatsapp/pricing), the India rates are in the INR rate card linked from that page, and we explain them in the [full cost breakdown](/blog/whatsapp-chatbot-cost-india). A support-heavy brand sends mostly service messages, which are replies inside the 24-hour window, plus shipping updates as templates.

> [!EXAMPLE]
> A brand handles 3,000 support chats a month, with about three bot replies each, so 9,000 service messages: (9,000 − 1,000 free) × ₹0.115 = ₹920. It also sends 2,500 shipping updates as templates, which cost ₹0.115 each if Meta classes them as utility: ₹287.50. Total Meta fees: ₹1,207.50 a month. If those same 2,500 messages were promotional, they would be marketing templates at ₹0.8631 each, or ₹2,157.75.

The last sentence of that example explains why support and promotions should stay separate. Meta decides a template's category from its content, so shipping updates stay shipping updates. Keep offers in clearly marked marketing templates sent to customers who have opted in.

## How do you roll it out without hurting customers?

A four-week plan that limits the damage a wrong answer can do:

| Week | What happens | What you check |
| --- | --- | --- |
| 1 | Shadow mode. The bot drafts replies and a person sends or edits them | How often a person has to change the draft |
| 2 | Automate "where is my order" only | Wrong or missing lookups |
| 3 | Add return requests and product questions | Hand-over summaries are useful to staff |
| 4 | Turn on follow-ups for unanswered enquiries | Opt-outs and complaints |

Do not widen the scope until a week of real chats has been read by a human. If the bot reads from policy documents, such as a returns policy, use the testing habits from [RAG for company documents](/blog/rag-for-company-documents).

## How do you measure success?

| Metric | Definition | Why it matters |
| --- | --- | --- |
| First-response time | Minutes from the customer's message to the first reply | Customers notice speed before accuracy |
| Resolved without a person | Chats that ended with no human message | The saving you are paying for |
| Hand-over rate | Chats passed to staff | Too high means the bot is not helping, too low may mean it is stuck |
| Wrong-answer rate | Wrong replies in a weekly sample of 50 chats you read yourself | The number that protects your brand |

Pick your own targets after two weeks of real data. Targets copied from someone else's slide are guesses.

## What does PandaPath build here?

Our [WhatsApp AI Bot](/services#whatsapp-ai-bot) service covers the conversation design, the webhook and CRM connections, and testing and rollout. It starts from ₹25,000 and is scoped at about two weeks, with Hindi and English conversation included. Courier, order-system and payment lookups are scoped per integration and quoted at a fixed price. The first step is a free 20-minute call, and the worked numbers above are a good thing to bring to it.
