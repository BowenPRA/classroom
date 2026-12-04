# Year 7 · Quarter 2 Science Study Guide

`q2sci.tex` — **Study Guide: Units 3, 4 and 5**: every Science lesson taught in Quarter 2.
Unit 3 Forces and energy (3.1–3.7, with Designing a Lab, The River Tide Lab, Models:
Space and the two Models lessons on half-life), Unit 4 Grouping and identifying organisms
(4.1–4.5, with Our Class Key), Unit 5 Properties of materials (5.1–5.5). 5.6 (indicators
and pH) was not taught and is left out.

The teacher asked (4 December 2026): *"go thru every unit (and sub units) we covered this
quarter, give the topics in each unit/subunit. Give a set of practice questions. be
thorough, but make this student facing and in the format of my homework"*. He approved an
outline. The first build gave every lesson its own page and came to 26 pages; he found
that "way too long" for Year 7 and asked for **14 pages**, saying clean page breaks for
every unit were not needed.

| File | What it is |
| --- | --- |
| `q2sci.pdf` | Student copy. **14 pages** (7 sheets, double-sided). |
| `q2sci-teacher.pdf` | Student copy plus a 3-page answer key with what to watch for. **17 pages.** |
| `images/ghs-*.pdf` | Five UN GHS hazard pictograms (public domain). Four are hw15's files; `ghs-oxidising.pdf` is drawn from the 5.5 deck's SVG path data by `images/ghs-oxidising.tex`. |

English only, no French copy. Build:
`pwsh .claude/skills/new-homework/scripts/build-hw.ps1 q2sci` (house style unchanged).

## How it works

Each unit has two parts:

- **What you need to know**: every lesson's copy-down panels (the deck's `write` notes)
  in the deck's own words, condensed, in two small columns.
- **Practice**: the strongest questions, tagged Focus / Practice / Challenge as in q1sci.

The layout flows. Breaks are fixed only where they were already falling (`\clearpage` with
`\vfill` between questions on pages 4, 5, 12, 13 and 14), so spare space is spread rather
than left at the foot of a page.

**Marks are in brackets** on every part, as on the assessment. That is a change from the
house style (no marks on homework); the teacher accepted it on the outline. No totals.
Question numbers are a counter per section, and the key refers to them with `\ref`.

## The assessment is not in this repo, on purpose

It lives in `Desktop\Y7Tests\Science\Q2-Assessment\`. This repo is public. The guide
practises the skills the assessment tests with **new items and new contexts**: none of its
questions and none of its things. Nothing is copied from a Cambridge paper or the
Learner's Book.

## What's in it

| Page | | |
| --- | --- | --- |
| 1–2 | Unit 3 notes | 3.1 to 3.7 and Models: Half-Life |
| 2–3 | A1–A4 | mass or weight + which way is down · W = m × 10, the astronaut, contact force · one bang, flat paper, a fair test · support or contradict + a model's limitation |
| 4–6 | A5–A11 | planet speeds (describe the pattern with numbers) · tide graph · biggest tides, deepest water · store or transfer · energy-change diagrams · two lamps in %, dissipated · half-lives |
| 6–7 | Unit 4 notes | 4.1 to 4.5 |
| 7–9 | B1–B7 | which of the seven · alive or not, breathing vs respiration · virus replication and both sides · one species or two (zorse), how to be sure · a six-animal garden key + the crab · pairs 2 and 5 as a numbered key · good key questions, measuring a length |
| 9–10 | Unit 5 notes | 5.1 to 5.5 |
| 10–12 | C1–C8 | which property · Mr Bowen's bad ideas · solid, liquid or gas at 25 °C, whereas · element, compound or alloy (particle boxes), why an alloy is harder · choose a way to separate · filter, then heat safely · acid or alkali · five bottles, five signs |
| 13–14 | D1–D3 | Mr Bowen's week (nine mistakes, find eight) · true or false · a key for four elements |

## Gaps closed in the 14-page version

The 26-page build did not practise five skills the assessment tests. These are now in:
element / compound / alloy from particle pictures (C4), a pattern in data described with
numbers (A5 c), heating safely in an evaporating basin (C6 c), measuring equipment (B7 c)
and the oxidising sign beside the flammable one (C8).

## Cut from the 26-page build

Tide words, our river plot, the ball on a string, air resistance gap fill, Mr Bowen's
model as its own question, joules, will it last a year, event or process, which way heat
goes, useful or wasted table, the clocks, the 3.2 gap fill, the numbered fruit key, test
Mr Bowen's key, alloy matching, railway tracks, sand and sugar, acid words, Mr Bowen in
the lab, add lots of water, Mr Bowen cooks rice and explain it. Event or process and
air resistance in space survive as true-or-false items.

## Sources and rules

Notes and contexts come from `classroom/content/y7-science/U03_*` to `U05_5` in PRA Learn
(the write panels, the plans' vocab, the decks' votes and stories). Contexts already used
in HW 10–15 were avoided where possible: hw13's sea animals and hw14's melting-point
substances are not reused. Only Mr Bowen appears by name. Source is pure ASCII; edit it
with an editor, not a shell script.

Every answer was checked against the decks and the drawn figures (the tide curve, the
Moon pictures, the particle boxes, the keys).
