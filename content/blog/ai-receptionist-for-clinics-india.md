---
title: "AI receptionist for clinics in India: what it can and cannot do"
seoTitle: "AI Receptionist for Clinics in India: Safe Uses, Limits and Costs"
description: "A clinic's AI receptionist should book, remind and answer front-desk questions on WhatsApp, and hand over anything clinical. Flow, escalation rules and costs."
slug: ai-receptionist-for-clinics-india
date: 2026-12-20
updated: 2026-12-20
author: PandaPath team
category: whatsapp-automation
tags: [clinics, healthcare, whatsapp, ai-receptionist, dpdp]
draft: true
cover: /images/blog/ai-receptionist-for-clinics-india.png
service: whatsapp-ai-bot
related: [whatsapp-business-app-vs-api]
factChecked: 2026-12-13
faq:
  - q: "Can an AI receptionist give medical advice?"
    a: "It should not. A safe design limits the assistant to front-desk jobs such as hours, fees, directions, booking, rescheduling and reminders, and hands any symptom, medicine or report question to a person. The clinic's doctor should approve the exact wording it uses for hand-offs and emergencies."
  - q: "Is it acceptable to message patients on WhatsApp?"
    a: "Meta requires that you message only people who have opted in. Under India's DPDP Rules, a business must also give a clear consent notice that states the specific purpose. Ask your lawyer how both apply to your clinic, and record each patient's opt-in."
  - q: "What does an AI receptionist cost to run each month?"
    a: "The Meta fee for a clinic with 600 appointments a month can be a few hundred rupees in our worked example (₹368), plus AI model usage and hosting. The build is the larger cost: PandaPath's WhatsApp AI Bot starts from ₹25,000 for a standard scope, and calendar or practice-software links are quoted at a fixed price after scoping."
  - q: "Does it work in Hindi and English?"
    a: "PandaPath's WhatsApp AI Bot standard scope covers natural conversation in Hindi and English. Other languages are scoped separately."
  - q: "What happens when the assistant does not understand?"
    a: "It says so, offers the clinic's phone number or a callback, and passes the chat to a staff member with the conversation attached. A good build never leaves a patient in a loop."
sources:
  - title: "Digital Personal Data Protection Rules 2025: backgrounder"
    url: "https://www.pib.gov.in/PressReleasePage.aspx?PRID=2190655"
    publisher: "Press Information Bureau, Government of India"
  - title: "WhatsApp Business Platform pricing"
    url: "https://developers.facebook.com/documentation/business-messaging/whatsapp/pricing"
    publisher: "Meta for Developers"
  - title: "INR list rates: Cost per message in INR on the WhatsApp Business Platform, effective October 1, 2026 (rate card file under Rate cards and volume tiers)"
    url: "https://developers.facebook.com/documentation/business-messaging/whatsapp/pricing#rate-cards-and-volume-tiers"
    publisher: "Meta for Developers"
  - title: "Template categorization"
    url: "https://developers.facebook.com/documentation/business-messaging/whatsapp/templates/template-categorization"
    publisher: "Meta for Developers"
---

An AI receptionist for a clinic should do front-desk work on WhatsApp: answer questions about hours, fees and directions, book and reschedule appointments, and send reminders. It should never diagnose, suggest medicines, interpret reports or handle an emergency, and it should hand those to a person quickly. This post is a design walk-through, not the story of a clinic client, and nothing in it is medical or legal advice.

## What can an AI receptionist safely handle?

The safe list is the repetitive questions that staff answer all day and that have the same answer for everyone.

| Task | Safe to automate? | Notes |
| --- | --- | --- |
| Opening hours, location, parking, fees | Yes | Read from one maintained source so it never goes stale |
| Booking, rescheduling, cancelling | Yes | Connect to the real calendar so slots are never double-booked |
| Appointment confirmation and reminders | Yes | Sent as approved WhatsApp templates |
| Pre-visit instructions the clinic wrote | Yes | Word for word, not paraphrased by the model |
| Collecting name, age group and reason for visit | Yes, minimal | Ask only what the front desk needs to book |
| Which doctor to see for a symptom | No | A clinical judgement, so hand over |
| Medicine, dose or test-result questions | No | Hand over to the doctor's team |
| Anything that sounds urgent | No | Fixed emergency message plus an immediate alert to staff |

## What should it never do?

- Diagnose, triage a symptom or suggest what to take.
- Interpret a report, image or prescription.
- Promise an outcome or a wait time it cannot know.
- Store more health detail than the booking needs.
- Pretend to be a person. Say at the start that it is an automated assistant.

## How does a conversation flow?

The assistant classifies each message into a small number of intents. Booking and information go down the automated path. Anything clinical, unclear or urgent goes to staff.

<figure class="diagram">
<svg viewBox="0 0 700 220" role="img" aria-labelledby="cl1t cl1d">
<title id="cl1t">Conversation flow for a clinic's WhatsApp receptionist</title>
<desc id="cl1d">A patient message is classified. Information and booking requests are handled by the assistant and end in a confirmation and a reminder. Clinical, urgent or unclear messages go to clinic staff, with an emergency message sent first for urgent ones.</desc>
<rect class="dg-box" x="10" y="85" width="120" height="50" rx="10"/>
<text class="dg-text" x="70" y="115" text-anchor="middle">Patient message</text>
<line class="dg-line" x1="130" y1="110" x2="180" y2="110"/>
<rect class="dg-box-accent" x="180" y="80" width="130" height="60" rx="10"/>
<text class="dg-strong" x="245" y="108" text-anchor="middle">Classify</text>
<text class="dg-muted" x="245" y="126" text-anchor="middle">intent + urgency</text>
<line class="dg-line" x1="310" y1="95" x2="370" y2="40"/>
<line class="dg-line" x1="310" y1="125" x2="370" y2="180"/>
<rect class="dg-box" x="370" y="15" width="150" height="50" rx="10"/>
<text class="dg-text" x="445" y="45" text-anchor="middle">Info or booking</text>
<line class="dg-line" x1="520" y1="40" x2="560" y2="40"/>
<rect class="dg-box" x="560" y="15" width="130" height="50" rx="10"/>
<text class="dg-text" x="625" y="45" text-anchor="middle">Confirm + remind</text>
<rect class="dg-box-accent" x="370" y="155" width="150" height="50" rx="10"/>
<text class="dg-strong" x="445" y="185" text-anchor="middle">Staff takes over</text>
<line class="dg-line" x1="520" y1="180" x2="560" y2="180"/>
<rect class="dg-box" x="560" y="155" width="130" height="50" rx="10"/>
<text class="dg-text" x="625" y="178" text-anchor="middle">Urgent: fixed</text>
<text class="dg-text" x="625" y="194" text-anchor="middle">message first</text>
</svg>
<figcaption>The classifier's job is to send the right messages to people. When it is unsure, it chooses a person.</figcaption>
</figure>

## Which messages should go straight to a person?

Write these rules with the clinic's lead doctor, not with a developer alone. A keyword list is a safety net, not a classifier, so run it alongside the model and let either one trigger a hand-over.

| Trigger | What the assistant does |
| --- | --- |
| Words or phrases about severe pain, breathing trouble, heavy bleeding, collapse or self-harm | Sends the clinic's approved emergency message, then alerts staff at once |
| A symptom, medicine or report question | Says a team member will reply, and passes the chat on |
| Anger, a complaint or a billing dispute | Passes it to a named staff member |
| The same question asked twice, or low confidence | Offers a callback or the clinic's phone number |
| A language the assistant does not handle | Hands over to staff |

> [!WARNING]
> The emergency message is written by the clinic, reviewed by a doctor, and stored as fixed text. The AI model never composes it.

## What does a conversation look like?

The conversation below is an illustration written for this post. It is not a real patient.

```text
Patient:   Hi, do you have a slot this Saturday morning?
Assistant: Hello, I'm the clinic's automated assistant. I can help with
           bookings and clinic information. Saturday has 10:00 and
           11:30 free with Dr. Rao. Which would you like?
Patient:   11:30
Assistant: Booked: Saturday 11:30 with Dr. Rao. I'll send a reminder
           the day before. To change it, just reply here.
Patient:   Also, I've had a fever for 3 days. What should I take?
Assistant: I can't advise on symptoms or medicines. I'm passing your
           message to our team now, and they will reply here. If you
           feel very unwell, please call the clinic or go to the
           nearest hospital.
```

The last reply is the point of the whole design. The assistant keeps the booking and gives the clinical question to a person, without guessing.

## What about patient data and consent?

Health-related chats are sensitive, so collect the minimum and say why. India's Digital Personal Data Protection Rules were notified on 14 November 2025, with compliance phased in over 18 months. The [PIB backgrounder](https://www.pib.gov.in/PressReleasePage.aspx?PRID=2190655) says a business must give a separate, clear consent notice stating the specific purpose, and lists penalties of up to ₹250 crore for failing to keep reasonable security safeguards. It also describes verifiable parental consent for children's data, with exceptions for essential services such as healthcare. How the exceptions apply to a particular clinic is a question for a lawyer.

Practical rules we would build in:

1. Send a short notice and get a clear opt-in before the first message. Meta also requires that you message only users who have opted in.
2. Ask only for what booking needs. Do not ask for symptoms in chat.
3. Limit who can read chat logs, and set how long they are kept.
4. Keep the AI provider's data terms on file, and keep personal details out of the text you send to a model wherever you can.

## What does it cost to run?

Meta charges per delivered business message, and the rates for India are in Meta's INR rate card, linked from its [pricing page](https://developers.facebook.com/documentation/business-messaging/whatsapp/pricing#rate-cards-and-volume-tiers). Our [cost breakdown](/blog/whatsapp-chatbot-cost-india) explains the categories.

> [!EXAMPLE]
> A clinic handles 600 booked appointments a month. Each booking chat has about five bot replies, which makes 3,000 service messages: (3,000 − 1,000 free) × ₹0.115 = ₹230. Each appointment also gets one confirmation and one reminder, which is 1,200 template messages. If Meta classifies them as utility, that is 1,200 × ₹0.115 = ₹138. Total Meta fees: ₹368 a month. Meta decides each template's category when it reviews it, so submit the real templates before you trust this line. AI model usage, hosting and any provider fee are extra.

## What does the build involve?

A clinic receptionist is a standard WhatsApp assistant with three clinic-specific parts: a connection to the appointment calendar, the escalation rules above, and the consent flow. PandaPath's [WhatsApp AI Bot](/services#whatsapp-ai-bot) starts from ₹25,000 and takes about two weeks for a standard scope, with Hindi and English conversation included. Links to practice-management software and extra flows are quoted at a fixed price after a scoping call. If you want the scope and the safety rules written down before you commit, the ₹6,000 [AI & Architecture Audit](/services#ai-business-audit) produces them.
