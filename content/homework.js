// The printed homework packets shown under the Homework button on the home page,
// in display order (oldest first). These are PDFs to open or print, not lesson
// decks — they have no slides — so they live here rather than in the lesson
// registry.
//
// Only the STUDENT copy of each packet is linked. The teacher answer-key PDFs
// (homework/<packet>/<packet>-teacher.pdf) are deliberately NOT imported, so
// they never reach the deployed, public site.
//
// The PDFs are imported with `?url` so Vite fingerprints them and prefixes the
// `/classroom/` base automatically. Never hand-write a /homework/... path.
import hw01 from '../homework/hw01/hw01.pdf?url'
import hw02 from '../homework/hw02/hw02.pdf?url'
import hw03 from '../homework/hw03/hw03.pdf?url'
import hw03x from '../homework/hw03x/hw03x.pdf?url'
import hw04 from '../homework/hw04/hw04.pdf?url'
import hw04x from '../homework/hw04x/hw04x.pdf?url'
import hw05 from '../homework/hw05/hw05.pdf?url'
import hw05x from '../homework/hw05x/hw05x.pdf?url'
import hw06 from '../homework/hw06/hw06.pdf?url'
import hw06x from '../homework/hw06x/hw06x.pdf?url'
import hw07 from '../homework/hw07/hw07.pdf?url'
import hw07x from '../homework/hw07x/hw07x.pdf?url'
import hw08 from '../homework/hw08/hw08.pdf?url'
import hw08x from '../homework/hw08x/hw08x.pdf?url'
import hw09 from '../homework/hw09/hw09.pdf?url'
import hw09fr from '../homework/hw09/hw09-fr.pdf?url'
import hw09x from '../homework/hw09x/hw09x.pdf?url'
import hw09xfr from '../homework/hw09x/hw09x-fr.pdf?url'
import q1rev from '../homework/q1rev/q1rev.pdf?url'
import q1sci from '../homework/q1sci/q1sci.pdf?url'
import alg13 from '../homework/alg13/alg13.pdf?url'
import alg13p3 from '../homework/alg13p3/alg13p3.pdf?url'
import lab31 from '../homework/lab31/lab31.pdf?url'
import hw10 from '../homework/hw10/hw10.pdf?url'
import hw10x from '../homework/hw10x/hw10x.pdf?url'
import hw10fr from '../homework/hw10/hw10-fr.pdf?url'
import hw10xfr from '../homework/hw10x/hw10x-fr.pdf?url'
import hw11 from '../homework/hw11/hw11.pdf?url'
import hw11x from '../homework/hw11x/hw11x.pdf?url'
import hw11fr from '../homework/hw11/hw11-fr.pdf?url'
import hw11xfr from '../homework/hw11x/hw11x-fr.pdf?url'
import y5m05l3 from '../homework/y5m05-l3/y5m05-l3.pdf?url'
import hw12 from '../homework/hw12/hw12.pdf?url'
import hw12x from '../homework/hw12x/hw12x.pdf?url'
import hw13 from '../homework/hw13/hw13.pdf?url'
import hw13x from '../homework/hw13x/hw13x.pdf?url'
import hw14 from '../homework/hw14/hw14.pdf?url'
import q2sci from '../homework/q2sci/q2sci.pdf?url'
import q2math from '../homework/q2math/q2math.pdf?url'

export const HOMEWORK = [
  {
    id: 'hw01',
    label: 'HW 1',
    title: 'Integers and Cells',
    subtitle: 'Maths 1.1 · Science 1.1',
    pdf: hw01,
  },
  {
    id: 'hw02',
    label: 'HW 2',
    title: 'Signs, Multiples and Cells',
    subtitle: 'Maths 1.2–1.3 · Science 1.2–1.3',
    pdf: hw02,
  },
  {
    id: 'hw03',
    label: 'HW 3',
    title: 'Factors, Tests and Tissues',
    subtitle: 'Maths 1.4–1.5 · Science 1.4',
    pdf: hw03,
  },
  // Goes out with HW 3, for students who will get more out of Unit 1 with extra
  // practice on the two operations it runs on. Listed right after it rather
  // than at the end, because the two are handed out together.
  {
    id: 'hw03x',
    label: 'EX 3',
    title: 'The Two That Do the Work',
    subtitle: 'Extra · multiplication and division',
    pdf: hw03x,
  },
  {
    id: 'hw04',
    label: 'HW 4',
    title: 'Squares, Cubes and Roots',
    subtitle: 'Maths 1.5–1.6 · no science',
    pdf: hw04,
  },
  // Goes out with HW 4. Two-digit multiplication is not beside Unit 1 — every
  // square past 12 x 12 is one, and the check at the end of HW 4 is two of them.
  {
    id: 'hw04x',
    label: 'EX 4',
    title: 'Two Rows, Then Add',
    subtitle: 'Extra · two-digit multiplication and division',
    pdf: hw04x,
  },
  // The whole of Unit 1 in one packet, and the only one that leads with science —
  // the maths runs to five of its eight pages, and opening on the long section
  // makes a review packet look unfinishable.
  {
    id: 'hw05',
    label: 'HW 5',
    title: 'Unit 1, All of It',
    subtitle: 'Science 1.1–1.4 · Maths 1.1–1.6',
    pdf: hw05,
  },
  // Goes out with HW 5. The sequel to EX 4: that sheet divided by counting up in
  // multiples, this one is the written long division, which is what a four-digit
  // dividend needs.
  {
    id: 'hw05x',
    label: 'EX 5',
    title: 'Bring Down the Next Digit',
    subtitle: 'Extra · two-digit multiplication and long division',
    pdf: hw05x,
  },
  // Unit 2, both subjects, and the place they meet. Section C is the reason this
  // packet exists: volume is the one quantity Maths and Science handed the class
  // in the same week, from opposite ends, so the packet ends by putting them
  // together on cm, cm2 and cm3.
  {
    id: 'hw06',
    label: 'HW 6',
    title: 'Letters and Particles',
    subtitle: 'Maths 2.1–2.2 · Science 2.1–2.2 · volume',
    pdf: hw06,
  },
  // Goes out with HW 6. Built on the scaffolds in the workbook's own Focus pages:
  // fill-in-the-box part-sentences, the first one done for you, and the middle
  // line printed as a skeleton so it cannot be skipped.
  {
    id: 'hw06x',
    label: 'EX 6',
    title: 'One Letter at a Time',
    subtitle: 'Extra · expressions, substituting, volume',
    pdf: hw06x,
  },
  // Unit 2 again, both subjects, and the two rules they turned out to share:
  // a symbol says what kind and a number says how many, and a number in front
  // multiplies everything after it. Section E is the reason this packet exists —
  // counting the atoms in 3CO2 is expanding a bracket, on the same grid.
  {
    id: 'hw07',
    label: 'HW 7',
    title: 'What Kind, and How Many',
    subtitle: 'Maths 2.3–2.4 · Science 2.5–2.6 · where they meet',
    pdf: hw07,
  },
  // Goes out with HW 7. Two-digit multiplication taught as the GRID rather than
  // the column method of EX 4 and EX 5, because the grid is what 2.4 needs: the
  // same picture carries 4 x 16 and 4(x + 3), and the sheet ends by proving it.
  {
    id: 'hw07x',
    label: 'EX 7',
    title: 'Split, Multiply, Add',
    subtitle: 'Extra · two-digit multiplication, dividing, brackets',
    pdf: hw07x,
  },
  // Science at the front, because Section C reads Section A's table: the eight
  // liquids placed on the pH scale in A1 are the eight that C2 filters with
  // < and >. Section F is the reason this packet exists -- the pH scale, the
  // number line, the measuring cylinder and the graph axis are one object, and
  // all four ask how much one small line is worth before they tell you anything.
  {
    id: 'hw08',
    label: 'HW 8',
    title: 'Where It Lands on the Line',
    subtitle: 'Science 2.7–2.8 · Maths 2.5–2.6, 3.1–3.2 · reading a scale',
    pdf: hw08,
  },
  // Goes out with HW 8. One pair of digits standing in four places: 0.46, 4.6,
  // 46 and 460. Part 4 is the mass ladder, which came out of HW 8 for the page
  // target, so the two sheets are set together rather than one instead of the
  // other.
  {
    id: 'hw08x',
    label: 'EX 8',
    title: 'The Point Never Moves',
    subtitle: 'Extra · reading decimals, powers of 10, rounding, mg to t',
    pdf: hw08x,
  },
  // Unit 4, all of it, with Science 3.1 used only as a place to do decimals.
  // Section F is the reason this packet exists: four stopwatch times each for a
  // heavy and a light ball, the light ball has the fastest single time, and both
  // means are 0.45 s -- the decimals answer "do heavy things fall faster?".
  {
    id: 'hw09',
    label: 'HW 9',
    title: 'Lighter on the Moon',
    subtitle: 'Maths 4.1–4.5 and the review · Science 3.1 in decimals',
    pdf: hw09,
  },
  // Goes out with HW 9. Every Unit 4 method printed as a frame to fill in: column
  // grids with the point column drawn, division frames with the point already
  // placed, then the same frames with it taken away.
  {
    id: 'hw09x',
    label: 'EX 9',
    title: 'Where the Point Goes',
    subtitle: 'Extra · lining up, point out and back, straight up, the words',
    pdf: hw09x,
  },
  // The same two packets built with \FRENCH defined: every question keeps its
  // English and gains a grey French line underneath, with the English key word
  // left in. Same questions, same answers, with more room to write: HW 9 is 14
  // pages and EX 9 is 10, both even so they print on whole double-sided sheets.
  {
    id: 'hw09fr',
    label: 'FR 9',
    title: 'Lighter on the Moon — English / Français',
    subtitle: 'HW 9 with a French line under every question',
    pdf: hw09fr,
  },
  {
    id: 'hw09xfr',
    label: 'FR X9',
    title: 'Where the Point Goes — English / Français',
    subtitle: 'EX 9 with a French line under every question',
    pdf: hw09xfr,
  },
  // The review before the Quarter 1 Assessment: maths only, every question tagged
  // Focus / Practice / Challenge like the Workbook. The assessment itself is NOT in
  // this repo (it would be public) and shares no question with this packet.
  {
    id: 'q1rev',
    label: 'Q1',
    title: 'Q1 Review: Units 1 to 3',
    subtitle: 'Maths 1.1–3.2 · Focus, Practice, Challenge',
    pdf: q1rev,
  },
  // The Science half of the same review, in the Extra packets' green. Its
  // assessment is also outside this repo; the few question types the two share
  // are listed there, not here.
  {
    id: 'q1sci',
    label: 'Q1 S',
    title: 'Q1 Review: Science Units 1 and 2',
    subtitle: 'Science 1.1–2.8 · Focus, Practice, Challenge',
    pdf: q1sci,
  },
  // Not a Year 7 packet: a single landscape sheet for the Algebra Track, handed
  // out DURING lesson 1.3 and used twice in it. It lives here because this is
  // the shelf everything printable is printed from. There is no teacher copy —
  // the student picks their own cities, so there is no key to print.
  {
    id: 'alg13',
    label: 'A1.3',
    title: 'The Circle Map',
    subtitle: 'Algebra Track 1.3 · one per student, in class',
    pdf: alg13,
  },
  // The Project 3 working sheet. Two sides: the Hoi An map at 1 cm = 250 m on
  // the front, the write-up and the Early Years clue card on the back. Print
  // double-sided, one per student.
  {
    id: 'alg13p3',
    label: 'P3',
    title: 'Somebody Is 2.7 km Away',
    subtitle: 'Algebra Track Project 3 · print double-sided',
    pdf: alg13p3,
  },
  // The Science 3.1 lab, done in class in groups of three: the ruler catch, two
  // objects dropped in the lab, then the same two from the balcony, and a letter
  // to Aristotle. Four pages, one per student, print double-sided.
  {
    id: 'lab31',
    label: 'LAB',
    title: 'Drop It!',
    subtitle: 'Science 3.1 lab · ruler, lab and balcony · print double-sided',
    pdf: lab31,
  },
  // Unit 4 again with new numbers, then Science 3.2, 3.3 and the football model.
  // Section F is the reason this packet exists: the Earth goes 30.3 km/s in
  // January and 29.3 in July, and the mean, 29.8, rounds to the book's 30.
  {
    id: 'hw10',
    label: 'HW 10',
    title: 'Faster in January',
    subtitle: 'Maths Unit 4 review · Science 3.2–3.3 and the football model, in decimals · reading graphs',
    pdf: hw10,
  },
  // Goes out with HW 10, after Coffee, Carbon and Stars. Halving only, like the
  // deck: Mr Bowen's coffee in 5-hour steps, an interview at home (one drink,
  // looked up on the label or Google, halved to bedtime), carbon dating, the
  // Sun, then caffeine and sleep: a short guide and a letter to Mr Bowen.
  // It was the stand-alone challenge "CH" (homework/caffeine) until 24 Oct.
  {
    id: 'hw10x',
    label: 'EX 10',
    title: 'Why Is Mr Bowen Still Awake?',
    subtitle: 'Extra · Science Models · caffeine, an interview, carbon dating, the Sun, sleep',
    pdf: hw10x,
  },
  {
    id: 'hw10fr',
    label: 'FR 10',
    title: 'Faster in January — English / Français',
    subtitle: 'HW 10 with a French line under every question',
    pdf: hw10fr,
  },
  // EX 10 built with \FRENCH defined, as FR X9 is: same questions, 14 pages.
  {
    id: 'hw10xfr',
    label: 'FR X10',
    title: 'Why Is Mr Bowen Still Awake? — English / Français',
    subtitle: 'EX 10 with a French line under every question',
    pdf: hw10xfr,
  },
  // Maths 5.1–5.2 and Science 3.4–3.6, then a section where they meet: the two
  // tidal bulges 180° apart, a pizza whose degrees are joules, a turbine and a fan.
  {
    id: 'hw11',
    label: 'HW 11',
    title: '180° Apart',
    subtitle: 'Maths 5.1–5.2 · Science 3.4–3.6 · maths and science together',
    pdf: hw11,
  },
  // Goes out with HW 11: the same science in Unit 4 decimals, printed as frames,
  // plus a light touch of 5.1's angles.
  {
    id: 'hw11x',
    label: 'EX 11',
    title: 'How High Does It Bounce?',
    subtitle: 'Extra · tides, bouncing balls, joules and angles, in decimals',
    pdf: hw11x,
  },
  {
    id: 'hw11fr',
    label: 'FR 11',
    title: '180° Apart — English / Français',
    subtitle: 'HW 11 with a French line under every question',
    pdf: hw11fr,
  },
  {
    id: 'hw11xfr',
    label: 'FR X11',
    title: 'How High Does It Bounce? — English / Français',
    subtitle: 'EX 11 with a French line under every question',
    pdf: hw11xfr,
  },
  // Year 5 Mathematics (Mr. David), the first teacher course after Mr Bowen's Year 7:
  // the worksheet for Unit 5 lesson 3, Below Zero in Words (content/y5-math/U05_L3).
  // Four pages; the answer key (y5m05-l3-teacher.pdf) stays off the site like the others.
  // Teacher packets are named after their lesson: docs/TEACHER-COURSES.md, "Naming".
  {
    id: 'y5m05-l3',
    label: 'Y5 M5 L3',
    title: 'Below Zero in Words',
    subtitle: 'Year 5 Mathematics · Mr. David · Unit 5 · temperatures, floors, money and the difference',
    pdf: y5m05l3,
  },
  // Maths 5.3 with no protractor (a printed one to read, a grid, 360 as a check)
  // and a short 5.1–5.2 review; Science 4.1 and 4.2. English only, eight pages.
  {
    id: 'hw12',
    label: 'HW 12',
    title: 'None of the Seven',
    subtitle: 'Maths 5.3 (no protractor) and a 5.1–5.2 review · Science 4.1–4.2',
    pdf: hw12,
  },
  // Goes out with HW 12: adding and taking away (whole numbers and Unit 4
  // decimals, printed as boxes to fill) and angles that are a take-away.
  {
    id: 'hw12x',
    label: 'EX 12',
    title: 'What’s Left of 180°?',
    subtitle: 'Extra · add and take away, decimals, a walk and a shop, angles on a straight line',
    pdf: hw12x,
  },
  // Maths 7.1 Part 1 at full stretch; 6.1's three kinds of data from six
  // animals of Viet Nam, which become the key questions; Science 4.4–4.5, a
  // dichotomous key built from the same table. English only, eight pages.
  {
    id: 'hw13',
    label: 'HW 13',
    title: 'Count It, Measure It, Key It',
    subtitle: 'Maths 7.1 fractions · 6.1 animal data · Science 4.4–4.5 keys',
    pdf: hw13,
  },
  // Goes out with HW 13: equivalent fractions and improper / mixed numbers in
  // pictures and printed boxes, then a little data and keys.
  {
    id: 'hw13x',
    label: 'EX 13',
    title: 'The Same Amount',
    subtitle: 'Extra · equivalent fractions, improper fractions and mixed numbers, a little on keys',
    pdf: hw13x,
  },
  // Science 5.1–5.2 first (property words, the test bench, whereas, the test
  // circuit, melting and boiling points), then Maths 7.2 adding mixed numbers,
  // same and easy different denominators. One packet, no Extra. English, eight pages.
  {
    id: 'hw14',
    label: 'HW 14',
    title: 'Test It, Then Add It',
    subtitle: 'Science 5.1–5.2 metals and non-metals · Maths 7.2 adding mixed numbers',
    pdf: hw14,
  },
  // The study guides before the Quarter 2 Assessments: notes per unit, then
  // practice with marks in brackets. Both assessments live outside this repo
  // (Desktop\Y7Tests) and share no question with these guides. Student copies
  // only; the Science teacher copy is not imported.
  {
    id: 'q2sci',
    label: 'Q2 S',
    title: 'Q2 Study Guide: Science Units 3, 4 and 5',
    subtitle: 'Science 3.1–5.5 · notes, then practice · 14 pages',
    pdf: q2sci,
  },
  {
    id: 'q2math',
    label: 'Q2',
    title: 'Q2 Study Guide: Maths Units 4 to 8',
    subtitle: 'Maths 4.1–8.4 · notes, then practice · 16 pages',
    pdf: q2math,
  },
]
