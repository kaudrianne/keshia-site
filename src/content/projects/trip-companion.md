---
title: The Itinerary, Rebuilt for the Road
summary: Our family tour came as a 4-page PDF. I rebuilt it as a one-screen phone companion that always knows which day it is.
kind: personal
status: shipped
year: "2026"
tools: [HTML/CSS/JavaScript, Time zones (Intl API), Google Maps links, AI-assisted coding]
featured: false
order: 6
tags: [UX & Product]
stats:
  - { value: "17", label: "days, one screen each" }
  - { value: "4", label: "countries, auto local time" }
  - { value: "~43h", label: "of bus time made visible" }
---

## The problem

Most school breaks, my family joins a group tour of Europe. The itinerary arrives as a 4-page PDF, written day by day in Indonesian paragraphs. It's complete, but on the road it answers the wrong questions. Standing in a train station on my phone, I didn't need the paragraph about Mozart. I needed four things fast:

- **Where are we today, and what's next?**
- **How long are we on the bus?** (One day is a 7-hour drive, mentioned only in that day's header.)
- **Is there free time?**
- **Which meals are covered, and which do I need to find?** Breakfast hides behind a code, "(MP)", and lunch and dinner are mostly left out.

Pulling those answers out of the PDF meant pinching, zooming and translating several times a day, across four countries and their time zones.

## What I built

A single page that opens on **today**. It works out the trip day from the local date wherever the group is, so it stays right across time zones without me touching anything.

![The companion on Day 4 in Salzburg: today's plan, free evening, local time next to New York and Jakarta, and meals marked as included or to find](./img/trip-day4.jpg)

- **A date strip** across the top, like a calendar app. Tap any of the 17 days; past days stay one tap away.
- **A short timeline** for the day, where the next timed stop is highlighted as the day goes on.
- **Drive time and free time as labels**, not sentences: "Bus 7h", "Free · Evening".
- **Meals as a status**: Hotel, Booked, or Find. Every "Find" opens a map search near where we'll actually be at that meal, not near the hotel.
- **Clocks** for local time, New York (where I live) and Jakarta (where we're from).

## Build, test, rebuild

**Version 1** put everything on one long page: a dashboard of every day, a route summary, a chart of drive hours and a checklist of questions for the tour leader. It had all the information and still wasn't usable. Using it on the first morning, I found the flow confusing, the text too long, and the green color hard to look at.

**Version 2** started from one question: what do I need in the five seconds I look at my phone? The answer was one day at a time. I moved to a calendar-style day picker, cut each block of text down to a line, and moved the route and drive-time summaries into collapsible sections. I also added the places I'd chosen myself, a bakery, a bistro, coffee stops and the Christmas market, as starred stops in the day's plan.

![Christmas Eve: drive time, a holiday-hours note and the booked dinner, with nothing else competing for attention](./img/trip-day7.jpg)

## What I'd do next

- Let the whole group add their own stops and see each other's picks.
- Generate the page straight from the operator's PDF, so the next trip takes minutes instead of an evening.

[See the live companion →](/trips/europe-winter/)

*The public version leaves out hotels, flights, bookings and anything else private.*
