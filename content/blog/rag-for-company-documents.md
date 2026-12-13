---
title: "RAG for company documents: what it is and how to build it"
seoTitle: "RAG for Company Documents: How It Works and What to Check"
description: "RAG lets an AI answer from your PDFs, SOPs and contracts and cite the page. Here is how it works, the chunking and citation code, and a test checklist."
slug: rag-for-company-documents
date: 2026-12-18
updated: 2026-12-18
author: PandaPath team
category: ai-for-business
tags: [rag, ai, knowledge-base, documents, search]
draft: true
cover: /images/blog/rag-for-company-documents.png
service: rag-knowledge-system
related: [how-to-hire-an-ai-developer-india]
factChecked: 2026-12-13
faq:
  - q: "What does RAG stand for?"
    a: "Retrieval-augmented generation. The system first retrieves passages from your own documents, then asks a language model to write an answer using only those passages. The term comes from a 2020 research paper by Patrick Lewis and colleagues, accepted at NeurIPS 2020."
  - q: "Is RAG better than fine-tuning a model on our documents?"
    a: "For facts that change, usually yes. In RAG the documents stay outside the model, so you update an answer by re-indexing a file and you can show the source. Fine-tuning changes the model itself and cannot cite a page. Many teams still use fine-tuning for tone or format, not for facts."
  - q: "Can a RAG system still get an answer wrong?"
    a: "Yes. It can retrieve the wrong passage or misread the right one. Citations let a person check in seconds, a rule to refuse when the sources are silent reduces invented answers, and a test set tells you how often it fails. Nothing removes the risk completely."
  - q: "How long does a RAG knowledge system take to build?"
    a: "PandaPath scopes its RAG Knowledge System at about three weeks, or roughly 65 to 100 engineering hours, from ₹40,000 at a fixed price. Messy source documents, many file types or strict access rules add to that."
  - q: "Does our data leave our control?"
    a: "It depends on the build. PandaPath deploys in the client's own cloud account, hands over the source code, and does not use client data to train public models. Whichever vendor you choose, ask where documents are stored and which model provider sees the text of each question."
sources:
  - title: "Retrieval-Augmented Generation for Knowledge-Intensive NLP Tasks (Lewis et al., NeurIPS 2020)"
    url: "https://arxiv.org/abs/2005.11401"
    publisher: "arXiv"
  - title: "Digital Personal Data Protection Rules 2025: backgrounder"
    url: "https://www.pib.gov.in/PressReleasePage.aspx?PRID=2190655"
    publisher: "Press Information Bureau, Government of India"
---

RAG, short for retrieval-augmented generation, lets an AI assistant answer questions from your own documents instead of from general internet knowledge, and show which page each answer came from. The system splits your PDFs, SOPs and contracts into passages, finds the few that match a question, and asks a language model to answer using only those passages. It pays off when your team keeps hunting through the same files for the same answers.

## Does your business actually need RAG?

Not every team does. RAG earns its cost when most of these are true:

- Answers live in documents that nobody can hold in their head: policies, contracts, runbooks, product specs, past proposals.
- The same questions come back weekly, from staff or from customers.
- A wrong answer costs something, so a person must be able to check the source.
- The documents change, and a static FAQ page would go stale.

If everything your team needs fits on one page, write the page. We tell clients the same: if your knowledge already fits on one page, you do not need a RAG system.

## How does a RAG system work?

There are two phases. The first runs when documents are added. The second runs on every question.

<figure class="diagram">
<svg viewBox="0 0 720 190" role="img" aria-labelledby="rag1t rag1d">
<title id="rag1t">The two phases of a RAG system</title>
<desc id="rag1d">Top row, ingestion: documents are cleaned and split into chunks, then stored in a vector and keyword index. Bottom row, each question: the question searches the index, the best chunks go to a language model, and the model returns an answer with citations.</desc>
<text class="dg-muted" x="10" y="16">1. When a document is added</text>
<rect class="dg-box" x="10" y="26" width="150" height="46" rx="10"/>
<text class="dg-text" x="85" y="54" text-anchor="middle">PDFs, Notion, docs</text>
<line class="dg-line" x1="160" y1="49" x2="215" y2="49"/>
<rect class="dg-box" x="215" y="26" width="170" height="46" rx="10"/>
<text class="dg-text" x="300" y="54" text-anchor="middle">Clean + split into chunks</text>
<line class="dg-line" x1="385" y1="49" x2="440" y2="49"/>
<rect class="dg-box-accent" x="440" y="26" width="270" height="46" rx="10"/>
<text class="dg-strong" x="575" y="54" text-anchor="middle">Vector + keyword index</text>
<text class="dg-muted" x="10" y="108">2. When someone asks a question</text>
<rect class="dg-box" x="10" y="118" width="150" height="46" rx="10"/>
<text class="dg-text" x="85" y="146" text-anchor="middle">Question</text>
<line class="dg-line" x1="160" y1="141" x2="215" y2="141"/>
<rect class="dg-box-accent" x="215" y="118" width="170" height="46" rx="10"/>
<text class="dg-strong" x="300" y="146" text-anchor="middle">Search: top chunks</text>
<line class="dg-line" x1="385" y1="141" x2="440" y2="141"/>
<rect class="dg-box" x="440" y="118" width="270" height="46" rx="10"/>
<text class="dg-text" x="575" y="146" text-anchor="middle">LLM answers + cites [1] [2]</text>
</svg>
<figcaption>Most quality problems come from the first phase. If the right chunk is not retrieved, no model can answer from it.</figcaption>
</figure>

The idea comes from a 2020 research paper, [Retrieval-Augmented Generation for Knowledge-Intensive NLP Tasks](https://arxiv.org/abs/2005.11401), which combined a language model with an external index of text that it retrieves from. Today's business systems use the same pattern with newer models and better search.

## How should documents be split into chunks?

Chunking is the decision with the biggest effect on answer quality, and the one most demos skip. A chunk that cuts a table in half, or loses the heading that says which product it applies to, cannot be retrieved or cited properly.

Three rules we follow:

1. **Split on structure first, size second.** Break at headings and sections, then cut long sections into pieces of a couple of hundred words with a small overlap.
2. **Carry metadata on every chunk.** Document title, section heading and page number travel with the text, so a citation can say "Leave Policy, Section 4, page 7".
3. **Keep tables and lists whole** where you can, and add the table caption to each piece.

```python
from dataclasses import dataclass

@dataclass
class Chunk:
    doc_id: str
    title: str
    section: str
    page: int
    text: str

def split_sections(doc_id, title, sections, max_words=220, overlap=40):
    """sections: list of (heading, page, text). Every chunk keeps heading and page."""
    chunks = []
    for heading, page, text in sections:
        words = text.split()
        start = 0
        while start < len(words):
            piece = words[start : start + max_words]
            chunks.append(Chunk(doc_id, title, heading, page, " ".join(piece)))
            if start + max_words >= len(words):
                break
            start += max_words - overlap
    return chunks
```

## Why use hybrid search instead of vectors alone?

Vector search finds passages that mean the same thing as the question, even with different words. It is weaker on exact strings such as a part number, a clause number or a person's name. Keyword search (BM25) is the opposite. Running both and merging the results covers each one's blind spot, which is why our RAG service uses hybrid dense-vector plus BM25 search.

## How do you make the answer cite its sources?

Number the retrieved chunks, put them in the prompt, and tell the model what to do when they are not enough. The refusal rule matters as much as the citation rule.

```python
def build_prompt(question, chunks):
    sources = "\n\n".join(
        f"[{i + 1}] {c.title} > {c.section} (p.{c.page})\n{c.text}"
        for i, c in enumerate(chunks)
    )
    return f"""Answer the question using ONLY the sources below.
Cite every claim with its source number, like [2].
If the sources do not contain the answer, reply exactly:
"I could not find this in the documents."

SOURCES
{sources}

QUESTION
{question}"""
```

Then check, in code, that each `[n]` in the answer points to a chunk you actually sent. An answer that cites a source number you did not provide should be rejected and retried.

## Who is allowed to see which document?

Access control belongs in retrieval, not in the prompt. If HR policies and customer contracts sit in one index, filter by department or role before you search, so a chunk the user may not read never reaches the model. We build this as department-scoped namespaces. Asking a model to "not reveal" restricted text is not a control.

If your documents hold personal data, plan consent, access and deletion before you ingest them. India notified the Digital Personal Data Protection Rules on 14 November 2025 with an 18-month phased compliance timeline, according to the [PIB backgrounder](https://www.pib.gov.in/PressReleasePage.aspx?PRID=2190655). Get legal advice for your own case.

## How do you know it works before you trust it?

Build a test set from real questions. A first set of 30 to 50 is enough to find the big problems. For each question, record the document and section that contains the answer, then measure.

```python
def hit_rate(cases, retrieve, k=5):
    """cases: list of (question, expected_doc_id, expected_section)."""
    hits = 0
    for question, doc_id, section in cases:
        top = retrieve(question, k)
        if any(c.doc_id == doc_id and c.section == section for c in top):
            hits += 1
    return hits / len(cases)
```

| Check | Question to answer | What a failure usually means |
| --- | --- | --- |
| Retrieval hit | Is the right chunk in the top five? | Chunking, or search settings, need work |
| Answer correct | Does the answer match what a person would say? | Prompt, model, or conflicting documents |
| Citation correct | Does the cited page support the claim? | The model cites loosely, so tighten the prompt and add a check |
| Honest refusal | Does it say "not found" for a question the documents do not cover? | The refusal rule is too weak |
| Permission | Does a restricted user ever see a restricted chunk? | A bug in the filter, which is a blocker |

Re-run the set whenever the documents, the model or the settings change. A number you can track beats a good feeling from five demo questions.

> [!TIP]
> Start with the 20 questions your team asks most, ranked by how often the answer is wrong or slow today. If the system cannot answer those well, nothing else matters yet.

## What goes wrong most often?

- **Scanned PDFs** without a text layer need OCR before they can be searched.
- **Out-of-date copies.** Two versions of a policy will both be retrieved. Retire old files or tag them with an effective date.
- **Tables and images** hold facts that plain text extraction can lose.
- **Questions that need several documents** at once, such as comparing two contracts, need more than top-five retrieval.

## What does PandaPath offer?

Our [RAG Knowledge System](/services#rag-knowledge-system) starts from ₹40,000 at a fixed price, with about three weeks and roughly 65 to 100 engineering hours of work: 35% on chunking and ingestion, 45% on hybrid search and citations, and 20% on access control and evaluation. It ships as a web console, a Slack bot or a WhatsApp assistant, and the deployment runs in your own cloud account. Our own [Knowledge Base RAG](/products/enterprise-knowledge-rag) product, built on Qdrant and pgvector, is listed as in development on our products page.

If you are unsure whether your documents justify it, the ₹6,000 [AI & Architecture Audit](/services#ai-business-audit) tells you, in writing, before you spend more.
