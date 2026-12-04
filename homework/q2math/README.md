# Year 7 · Quarter 2 Maths Study Guide

`q2math.tex` — **Study Guide: Units 4 to 8**: every Maths lesson taught in Quarter 2.
Unit 4 Decimals (4.1–4.5 and the Unit 4 Review), Unit 5 Angles and constructions
(5.1–5.3), Unit 6 Collecting data (6.1–6.2), Unit 7 Fractions (7.1–7.5) and Unit 8
Shapes and symmetry (8.1–8.4). Student copy only: **16 pages** (8 sheets,
double-sided). There is no answer key.

The teacher asked (4 December 2026) for "a similar math study guide" to the Science one
(`../q2sci/`), whose brief was *"go thru every unit (and sub units) we covered this
quarter, give the topics in each unit/subunit. Give a set of practice questions. be
thorough, but make this student facing and in the format of my homework"*. After the
outline he set the length: under 28 pages, then **16**, with *"I don't care if we need
clean page breaks per lesson"*. Then: *"i don't care about the answers. just finish the
study guide for my students"*, so the key was taken out.

| File | What it is |
| --- | --- |
| `q2math.pdf` | Student copy. **16 pages**. |

Build: `pwsh .claude/skills/new-homework/scripts/build-hw.ps1 q2math -SkipTeacher`.
English only. House style unchanged (`../hw-style.tex`).

## How a page works

Lessons run on, one after another. Each starts with an orange box whose tab carries the
lesson's number and title, holding the deck's copy-down panels (its `write` notes) in
the deck's own words, with a worked example where the deck has one. Then its questions,
tagged Focus / Practice / Challenge, with **marks in brackets** on every part (as on the
assessment; approved for the Science guide). No totals. "No calculator. Show all your
work." is on the cover, with blue word-help lines where the English decides the sum.

Two things differ from the Science guide, both to reach 16 pages: there is no separate
lesson heading (the box tab is the heading), and the plan's key words are not printed
(each one is already orange in its box).

## The assessment is not in this repo, on purpose

It lives in `Desktop\Y7Tests\Maths\Q2-Assessment\` (Units 4–8, 50 marks). This repo is
public, and that paper is Cambridge's own questions. The guide practises every skill it
tests with **new numbers and new contexts**; the list of what was kept off is at the top
of `q2math.tex`. Nothing is copied from the assessment, a Cambridge paper, the Workbook or
the End-of-unit tests.

## What's in it (48 questions)

| Pages | Lessons | Questions |
| --- | --- | --- |
| 1–4 | 4.1–4.2, 4.3–4.4, 4.5, Unit 4 Review | A1 compare and the swimming race · A2 line up the points · A3 mental method, change · A4 point out, point back · A5 short division with the 0 · A6 share a taxi · A7 decimal to fraction · A8 quick ways · A9 make it easy · A10 × and ÷ by a 2-digit number · A11 money, the mean · A12 the rice |
| 5–7 | 5.1, 5.2, 5.3 | B1 180° or 360° · B2 parallelogram, the outside angle · B3 X, F and Z · B4 angles with reasons · B5 measure three angles · B6 draw a perpendicular and a parallel, is it accurate? |
| 7–9 | 6.1, 6.2 | C1 categorical, discrete, continuous · C2 critique the boxes, which question gives a mean · C3 is there evidence? · C4 population, sample, sample size · C5 is this a good way? |
| 9–13 | 7.1, 7.2, 7.3, 7.4, 7.5 | D1 fill the box, = or ≠ · D2 improper and mixed · D3 which is bigger · D4 fractions equal to ¾ · D5–D7 adding fractions and mixed numbers · D8 is he correct? the fence · D9–D10 multiply, cross-cancel · D11 area, the rest · D12–D14 reciprocal, keep change flip, how many fit · D15 the easy way |
| 13–16 | 8.1, 8.2, 8.3, 8.4 | E1 lines and order of six shapes · E2 shade, then count · E3 quadrilaterals · E4 parts of a circle · E5 regular polygons · E6–E7 congruent triangles · E8 faces, edges, vertices · E9 what am I? · E10 views |

## Sources

Box text and contexts come from `classroom/content/y7-math/U04_1_4` to `U07_5` in PRA
Learn (the write panels, the decks' votes and stories), plus the 7.1 unit's common
denominator note. **Unit 8 has no deck**: at the teacher's word ("base unit 8 on the
workbook pages and the relevant problems from the unit test u made") its boxes are
written plainly from the Workbook's Exercises 8.1–8.4 (book pages 102–119) and its
questions are new items covering the skills of the Workbook, the Q2 assessment's Unit 8
items and Cambridge's End-of-unit 8 test. Fraction → decimal on the bus stop (the 7.1
unit) is left out. Only Mr Bowen appears by name.

## For whoever edits it next

- **It is exactly 16 pages.** Adding anything pushes it to 17. To see why a page broke
  where it did, measure: `pdflatex -jobname=measure "\def\MEASURE{}\input{q2math.tex}"`
  puts it all on one tall page and writes each lesson's and question's height to the
  log (`MEASURE` lines). A page holds 26.3 cm.
- Spare space on a page is shared out by `\flushbottom` and the stretch before each
  question, so a short page shows extra working room, not a hole at the foot.
- The six-sum drills are one grid per row so a page can break between rows.
- Construction drawings (5.3) are drawn to scale: KL is 7 cm and M is 2.5 cm from it.
  A printer set to "fit to page" shrinks them a little.
- Questions cut on the way to 16 pages (each one's skill is practised elsewhere in the
  guide): one fact four answers, a second change sum, × 9 again, 88° + 93°, the shelves,
  the ladder, drawing a 70° angle, the leading survey question, the pizza "at least",
  the race's order list, bigger or smaller with a proper fraction, the phone battery,
  pentagon and decagon, and the two-point "tangent".
