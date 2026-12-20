---
title: NUSync
summary: An AI-powered platform that helps Northwestern design students find alumni mentors, redesigned through three rounds of user testing.
kind: school
status: shipped
year: "2026"
tools: [Figma, Canva, NotebookLM, Gemini, user testing]
featured: true
order: 3
stats:
  - { value: "3", label: "touchpoints tested" }
  - { value: "4", label: "person team" }
cover: ./img/nusync-cover.jpg
tags: [UX & Product, AI]
glance:
  - { k: "Course", v: "DSGN 395 Designing with AI, Northwestern, winter 2026" }
  - { k: "Team", v: "4 designers: Ami Takamatsu, Fai Poungpeth, Keshia Gunawan, Jason Jeong" }
  - { k: "Method", v: "Three touchpoints (poster, landing page, search) redesigned over three rounds of user testing" }
  - { k: "Tools", v: "Figma, Canva, NotebookLM, Gemini" }
  - { k: "Key lesson", v: "People's behavior beat their words: nobody said the poster had too much text, they just skipped it" }
---

*Built in Designing with AI (DSGN 395) with Ami Takamatsu, Fai Poungpeth, and Jason Jeong.*

## The problem

Design students at Northwestern don't know where to start. Professional resources are scattered, there's little career guidance, and reaching alumni or upperclassmen means knowing who to ask before you know what to ask.

## The idea

A single place to find design mentors by what you care about (interests, fields, skills, student orgs) instead of by names you don't know yet. It started as **MaDE Match**, for Manufacturing and Design Engineering students, and grew into **NUSync**.

![NUSync final landing page: Find Your Design Mentor](./img/nusync-final.jpg)

## What testing changed

We designed and tested three touchpoints: how students first hear about it, the landing page, and the search. Each one changed after watching real users.

**1. The poster.** Our first flyer explained everything. Students ignored the text and went straight for the QR code. So we stopped designing for reading and designed for scanning.

<div class="pair">

![First poster: dense text explaining MaDE Match](./img/nusync-poster-v1.jpg)

![Second poster: simplified, built around the QR code](./img/nusync-poster-v2.jpg)

</div>

**2. The landing page.** It tried to explain features and show analytics at once. Users kept scrolling to piece the story together. We merged the landing page and search into one experience.

**3. The search.** Results weren't always relevant, and it wasn't clear how to actually connect with someone. We improved matching and ranking so search understands intent, and made the connection flow obvious.

<div class="pair">

![First search: directory-style alumni search](./img/nusync-search-v1.jpg)

![Final search: intent-based search with featured alumni](./img/nusync-search-v2.jpg)

</div>

## Where we used AI, and where we didn't

The class was about designing *with* AI, so we tracked it stage by stage.

| Stage | Tools | What AI did | Where we stayed in charge |
| --- | --- | --- | --- |
| Research and ideation | Copilot, Canva, ChatGPT, Perplexity | First pass at the landscape and early ideas | Dropped suggestions that were generic |
| Storyboarding | Krea, Gemini, Nano Banana | Quick visual drafts of the student journey | Fixed the small details it missed |
| Interview synthesis | NotebookLM, ChatGPT | Structured and summarized notes | Used where output could be checked against what people said |
| Prototyping | Figma, Canva | Faster first drafts of screens | Real users decided what changed |
| Interviews and testing | None | n/a | AI can't capture a real user's voice or frustration |

Bias came up too. At one point the AI described a real professor as a Hispanic woman, a guess from its training data rather than a fact. That's why the rule below exists.

![Map of AI use across the design process](./img/nusync-ai.jpg)

Our rule of thumb: **trust AI** when the output can be checked against known facts, when it's structuring or summarizing, and when uncertainty is low. **Override it** when suggestions are generic, when it misses small details that matter, or when the decision depends on what real users think.

## What I learned

The most useful feedback was what people *did*, not what they said. Nobody told us the poster had too much text. They just skipped it.
