---
title: "How much does a WhatsApp chatbot cost in India in 2026?"
seoTitle: "WhatsApp Chatbot Cost in India (2026): Meta Fees, Build and AI"
description: "A WhatsApp chatbot in India has three costs: Meta's per-message fees (₹0.115 to ₹0.8631), a one-time build, and AI usage. Rates from Meta, with a worked example."
slug: whatsapp-chatbot-cost-india
date: 2026-12-16
updated: 2026-12-16
author: PandaPath team
category: whatsapp-automation
tags: [whatsapp, pricing, india, chatbot, whatsapp-business-api]
draft: true
cover: /images/blog/whatsapp-chatbot-cost-india.png
service: whatsapp-ai-bot
factChecked: 2026-12-13
faq:
  - q: "Is the WhatsApp Business API free?"
    a: "No. Meta charges for each delivered message that a business sends. Messages from customers to you are free, and the first 1,000 service messages per month on each business phone number are free, but marketing, utility and authentication templates are charged from the first message."
  - q: "How much does one WhatsApp marketing message cost in India?"
    a: "Meta's India rate card lists marketing template messages at ₹0.8631 each, effective 1 October 2026. Utility and authentication templates are ₹0.115 each. Meta can change rates only on 1 January, 1 April, 1 July and 1 October, and says rate-card changes come with a month's notice."
  - q: "Do I pay when a customer messages me first?"
    a: "The customer's message is free. Your replies inside the 24-hour customer service window are service messages. The first 1,000 service messages a month on each number are free, then each costs ₹0.115 on Meta's India rate card."
  - q: "How long does it take to build a WhatsApp chatbot?"
    a: "PandaPath's WhatsApp AI Bot service is scoped at about two weeks for a standard build, and starts from ₹25,000. Extra integrations, languages or conversation flows add time and cost, and the price is agreed in writing before work starts."
  - q: "Can the monthly cost change after launch?"
    a: "Yes. Meta's per-message rates can move each quarter, and your own message volume, template mix and AI model choice move the total too. Build a small calculator with your real volumes and re-run it whenever Meta publishes a new rate card."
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
  - title: "Messaging limits"
    url: "https://developers.facebook.com/documentation/business-messaging/whatsapp/messaging-limits"
    publisher: "Meta for Developers"
---

A WhatsApp chatbot in India has three separate costs: Meta's per-message fees, a one-time build, and the AI model that writes the replies. On Meta's India rate card, effective 1 October 2026, a utility, authentication or service message costs ₹0.115 and a marketing message costs ₹0.8631. A business that handles 2,000 customer conversations a month can land near ₹1,350 in Meta fees. The build is the bigger number, and PandaPath's WhatsApp AI Bot starts from ₹25,000.

## What are the three costs of a WhatsApp chatbot?

Most quotes mix these together, which is why two quotes for "a WhatsApp bot" can differ by a factor of ten. Split them and each line becomes easy to question.

| Cost | When you pay | What drives it |
| --- | --- | --- |
| Meta message fees | Every month | Message count, and which category each message falls into |
| Build and setup | Once (plus changes later) | Number of conversation flows, integrations, languages |
| AI model usage | Every month, per reply | Model choice, length of replies, how much context you send |
| Hosting and your provider's fee | Every month | Whoever runs the webhook server and any platform you use |

The last row is where surprises hide. Some providers add a platform fee or a mark-up on Meta's rates, so ask for their fee schedule in writing before you sign.

## What does Meta charge per message in India?

Since 1 July 2025 Meta charges per delivered message rather than per 24-hour conversation. Only messages a business sends are charged. Messages from customers to you are free.

| Category | What it is | India rate (INR per message) |
| --- | --- | --- |
| Service | A free-form reply inside the 24-hour window that opens when a customer messages you | ₹0.115, first 1,000 a month per number free |
| Utility | Template for a transactional or informational update, such as an order confirmation | ₹0.115 |
| Authentication | Template that delivers a one-time code | ₹0.115 |
| Marketing | Template for offers, promotions or re-engagement | ₹0.8631 |

These rupee amounts come from Meta's own INR rate card, the "INR list rates" file titled "Cost per message in INR on the WhatsApp Business Platform, effective October 1, 2026", which is linked under "Rate cards and volume tiers" on [Meta's pricing page](https://developers.facebook.com/documentation/business-messaging/whatsapp/pricing#rate-cards-and-volume-tiers). The page itself explains the categories, the free tier and the change calendar, but the rupee figures are only in that file. We read both on 13 December 2026 (the page is dated 11 December 2026). Three details change the arithmetic:

- **The 24-hour window.** A customer's message opens a window in which you may reply with free-form text. Outside it, only approved templates can be sent.
- **The free tier.** The first 1,000 service messages per month on each business phone number are free. It resets every month and does not roll over. Meta says that without a payment method on file, it delivers service messages only within that free tier.
- **Click-to-WhatsApp ads.** If a customer messages you from a Click-to-WhatsApp ad and you reply inside the customer service window, Meta opens a free entry point window that can stay open for up to seven days. Marketing, utility, authentication and service messages inside it are not charged. Meta Business Agent messages still are.

> [!CHECKED]
> Rates verified against Meta's INR rate card file and its pricing page on 13 December 2026. Meta may change prices only on 1 January, 1 April, 1 July and 1 October. Re-open the page before you quote a client or sign a contract.

## What will 2,000 conversations a month cost in Meta fees?

Here is a worked example with assumptions stated up front. The numbers are an illustration, not a client's bill.

> [!EXAMPLE]
> A shop gets 2,000 customer conversations a month. Each conversation has about four free-form replies from the bot, so 8,000 service messages. The shop also sends 1,000 order confirmations and delivery updates (utility) and 500 promotional templates (marketing).
>
> Service: (8,000 − 1,000 free) × ₹0.115 = ₹805.00. Utility: 1,000 × ₹0.115 = ₹115.00. Marketing: 500 × ₹0.8631 = ₹431.55. Total: ₹1,351.55 a month.

The 500 promotional templates are about 5% of the shop's 9,500 outbound messages but about 32% of its Meta bill, because each one costs more than seven times a service message. That ratio is why teams that send many offers over WhatsApp see their fee line grow faster than their support line.

You can drop your own volumes into a few lines of code. Keep the rates in one object so a quarterly change is a one-line edit.

```ts
// Meta WhatsApp Business Platform fees for India, INR per delivered message.
// Source: Meta's INR rate card ("INR list rates", effective 1 Oct 2026), linked from
// Meta's pricing page. Checked 13 Dec 2026. Re-check every quarter.
const RATE_INR = {
  service: 0.115,
  utility: 0.115,
  authentication: 0.115,
  marketing: 0.8631,
} as const;

const FREE_SERVICE_PER_MONTH = 1000; // per business phone number

type MonthlyVolumes = {
  service: number;
  utility: number;
  authentication: number;
  marketing: number;
};

export function metaMonthlyFeeInr(v: MonthlyVolumes): number {
  const billableService = Math.max(0, v.service - FREE_SERVICE_PER_MONTH);
  return (
    billableService * RATE_INR.service +
    v.utility * RATE_INR.utility +
    v.authentication * RATE_INR.authentication +
    v.marketing * RATE_INR.marketing
  );
}

// The example above: returns 1351.55
metaMonthlyFeeInr({ service: 8000, utility: 1000, authentication: 0, marketing: 500 });
```

## What does the AI part cost?

The AI model is billed separately from Meta, by whichever company supplies the model, and its price depends on the model and how long each reply is. Two routes exist.

1. **Your own assistant on a model API.** Cost per reply is the tokens you send in (instructions, conversation history, retrieved catalogue text) times the input price, plus the tokens you get back times the output price. Use the provider's current pricing page for both numbers, and measure a few hundred real conversations before you estimate a month.
2. **Meta Business Agent.** Since 1 July 2026 Meta offers its own AI agent that answers from knowledge sources you provide. Meta prices it at US$2.00 per million tokens and estimates 20,000 to 25,000 tokens per message, which works out to roughly 4 to 5 US cents per message. Convert that at the day's exchange rate before you budget; it is many times the ₹0.115 of a service message. The free tier does not apply to it.

In a comparison example on its pricing page, Meta puts a high-complexity third-party model at around 9 US cents per message. Treat that as Meta's estimate for its own product, not as a benchmark. The honest way to know your number is to log token counts on a pilot.

## What does the build cost?

A custom build is a one-time cost, plus changes later. PandaPath's [WhatsApp AI Bot service](/services#whatsapp-ai-bot) starts from ₹25,000 and is scoped at about two weeks, or roughly 40 to 65 engineering hours. We publish how that effort splits: conversation design 25%, bot and CRM webhooks 55%, testing and rollout 20%. The price is fixed in writing before work starts.

What moves a build up from the starting price:

- Each extra integration (CRM, payments, booking calendar, order system).
- More languages. Hindi and English are covered in the standard scope.
- More conversation flows, or flows that need approvals and handover to a human.
- A knowledge base big enough to need [retrieval over your own documents](/blog/rag-for-company-documents).

If you cannot tell which of these apply to you, the ₹6,000 [AI & Architecture Audit](/services#ai-business-audit) is a two-hour session that produces a written scope and a fixed quote. Its fee is credited against your first build.

## What else can surprise you on the bill?

- **A payment method.** Without one on file, Meta delivers service messages only up to the free 1,000 a month.
- **INR billing.** Meta's pricing page says eligible customers must migrate all their messaging accounts to INR by 31 December 2026, and that messages from accounts still billed in other currencies stop being delivered from 1 January 2027. Check whether your account is affected.
- **Messaging limits.** A new business portfolio can message 250 unique customers a day outside the service window. That grows to 2,000 after business verification or after 2,000 quality template deliveries in 30 days, per [Meta's messaging limits page](https://developers.facebook.com/documentation/business-messaging/whatsapp/messaging-limits).
- **Template review and category.** Templates need Meta's approval, so budget time for wording changes. Meta also assigns each template its category, so a message you meant as utility can be classed as marketing and charged at the higher rate. Submit your real templates and read the category Meta gives them before you budget.
- **Taxes.** Ask your accountant how GST and other taxes apply to Meta's invoice. This post does not give tax advice.

## How do you estimate your own number in ten minutes?

1. Count last month's inbound customer chats on any channel. That is your conversations.
2. Multiply by the replies per conversation you expect the bot to send.
3. List the confirmations and status updates you send manually today. Those are likely utility templates, subject to Meta's review.
4. List the offers you send. Those are marketing templates, and the most expensive line.
5. Run the numbers through the calculator above, then add your model's token cost and your provider's fee.

Then compare the total with the hours your team spends answering the same questions. That comparison, not the sticker price, tells you whether the bot pays for itself.
