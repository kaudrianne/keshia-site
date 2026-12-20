---
title: Car-Free, Not Carefree
summary: A decision briefing for LA Metro's marketing chief on what Metro can promise LA28 riders, and what it can't yet. An interactive built from 702 Games sessions at 24 venue sites.
kind: school
status: shipped
year: "2026"
tools: [GTFS transit data, Interactive HTML, JavaScript, Data storytelling]
featured: false
order: 0
cover: ./img/la28-cover.jpg
tags: [Analytics, UX & Product, Strategy]
interactive: /widgets/la28/
glance:
  - { k: "Audience", v: "Metro's Chief Marketing Officer (PR and communications, not a product team)" }
  - { k: "The decision", v: "What should marketing tell fans about getting to each venue, so every message is one Metro can keep?" }
  - { k: "Team", v: "Group of 5 in Storytelling with Data (APAN 5800, Columbia)" }
  - { k: "My part", v: "Data analysis, with Kaichun Wang and Jiaqi Liu. Sparsh Gupta and Aryaman Kundu shaped the slides and story." }
stats:
  - { value: "702", label: "Games sessions analyzed" }
  - { value: "7 of 24", label: "venues a 10-min walk from rail" }
  - { value: "222 of 444", label: "sessions with 30+ min platform waits" }
---

## The brief

Metro isn't selling a product for LA28. It's making a promise: take the train and you'll get there. The audience for this project was the person who has to put that promise on posters, apps and social feeds, so the question was never "what does the data say?" It was **"what can marketing safely say, venue by venue?"**

Our first proposal read like an analysis you could do anything with. Our professor's feedback was blunt: name the decisions this informs. So the finished page opens with **four decisions** before it shows a single chart:

1. **One clear message per venue.** Walk, shuttle or Games bus. Never just "take Metro".
2. **Get fans to leave in waves.** Post-session shows and staggered exits are the one lever marketing actually controls.
3. **Don't promise rail-only at the giants.** The Rose Bowl, SoFi, Dodger Stadium, the Coliseum and Carson need Games buses and extra trains first.
4. **Fund the data.** Four data sources would turn our estimates into promises Metro can print.

<figure class="widget widget-hero">
  <iframe src="/widgets/la28/" style="height: 820px" loading="lazy" title="Car-Free, Not Carefree: the full interactive briefing"></iframe>
  <figcaption>The full briefing. Scroll inside the frame, change the what-if answers, or <a href="/widgets/la28/" target="_blank" rel="noopener">open it full screen ↗</a>.</figcaption>
</figure>

## What the data said

**Not every venue is equally easy to reach.** Using Metro's rail schedule data (GTFS), we measured the walk from each venue to its nearest station. Seven of the 24 venue sites are within a 10-minute walk, so Metro can promise those with confidence. Thirteen need a Games shuttle after the train. Four are 6–11 km from the nearest station, so the honest message is "Games bus only" and rail shouldn't be mentioned at all.

![Map of LA Metro rail lines across LA County with the 24 LA28 venue sites](./img/la28-map.jpg)

<p class="caption">Where Metro rail reaches, and where it doesn't. Walk times are estimates, and eight venues sit near a cut-off, so the page says to confirm them with on-site walks before anything is printed.</p>

**The problem is capacity, not timing.** We followed one evening: athletics finals at the Coliseum on July 22. About 16,200 fans head for the Expo Park / USC station over 45 minutes. The first train is never the issue; across all Games sessions it arrives within about 4 minutes. But a light-rail train holds 450 people and light rail tops out near 12–15 trains an hour, so the platform fills. In our expected case, the unluckiest fan waits about 3.5 hours. Messaging alone can't fix that.

**Marketing still has one lever.** If fans leave in waves, with a post-session show that keeps them in their seats, the longest platform wait drops. That helps, but it doesn't close the gap. The rest needs more trains and buses, which is why decision three exists.

## Letting the reader test the assumptions

Everything above rests on estimates, and a decision-maker should be able to see how much. So instead of asking for trust, the page asks two questions and re-runs every number on it:

- *How do fans leave the venue?* All at once over 30 minutes, normal over 45, or in waves over 75.
- *How many fans ride Metro?* Low (20%), expected (30%) or campaign success (40%).

![What-if controls: how fans leave the venue and how many ride Metro, with the headline numbers updating](./img/la28-whatif.jpg)

<p class="caption">In our expected case, 222 of 444 sessions have platform waits over 30 minutes, and 343 shuttle buses are needed at the busiest moment (33% of the 1,050-bus Games fleet).</p>

## From findings to a to-do list

The page ends where a CMO's week starts: the five biggest rail crowds, what to fund at each, and a quick win. At 25 quieter late sessions, moving a single train cuts the first wait from up to 19 minutes to about 3.

![Table of the five venues with the biggest rail crowds and what to do at each](./img/la28-act.jpg)

<p class="caption">Rose Bowl, SoFi, the Coliseum, Dodger Stadium and Crypto.com Arena: what today's trains can't clear, and what to fund.</p>

## What we knew, and what we didn't

Alongside the findings, the page separates **solid facts** from **estimates until validated**:

- *Solid, from public data:* which venues are walk, shuttle or bus-only; when all 702 sessions end and at which station; how many trains run in the hour after.
- *Estimates:* how many fans ride rail and how fast they leave; exact platform-to-gate walk times; 2028 train and bus service levels.

That list became the ask. Event-day ridership data (from World Cup 2026, Dodger, SoFi and Coliseum events), routed walks, the 2028 Games timetable, and a live event-day message desk would turn every estimate into a number Metro can print. The method notes at the bottom of the page show how each figure was calculated.

## What I learned

- **Start with the decision, not the chart.** Putting the four decisions first changed how every later scene was written.
- **Say what you don't know, and where the number comes from.** For a reader deciding what to promise the public, a visible estimate is more useful than a confident one.
- **Interactivity should answer the reader's "what if?"** The controls exist because the first thing a skeptical executive asks is what happens if people behave differently.

*A student analysis by Group 1: Sparsh Gupta, Keshia Gunawan, Aryaman Kundu, Jiaqi Liu and Kaichun Wang (transit coverage analysis by Kaichun). Not an LA Metro or LA28 publication.*
