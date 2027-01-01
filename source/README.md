# L2T3: source files

The public site is made from the Markdown files in `content/`. You only need this folder to change a lesson or add a new one.

```
npm install
npm run build      → writes the finished site to  site/
```

The live site is the root of the repository. To publish, delete the old course folders and `assets/` in the root, then copy what is **inside** `source/site/` there. Never set `OUT` to the root itself: the build empties its output folder first.

The build stops with a message if a link, a formula, a diagram or an answer check is wrong.

## Addresses

| Page | Long | Short |
|---|---|---|
| Course, Mid | `/digital-logic-design-cse223/mid/` | `/cse223/mid/` |
| Course, Final | `/digital-logic-design-cse223/final/` | `/cse223/final/` |
| Lesson | `/digital-logic-design-cse223/final/counters/` | `/cse223/final/counters/` |
| Course only | `/digital-logic-design-cse223/` | `/cse223/` |

- The short form is a small page that sends the visitor to the long form. A `#section` at the end is kept.
- The course address without `mid` or `final` opens the part that was used last in this browser (Mid the first time).
- Names and codes of the courses are in `content/courses.json`.

## Add a lesson

Make a file `content/<course>/<mid or final>/<number>-<name>.md`. The number gives the order and is not part of the address. Solved papers use 91, 92, 93.

```
---
title: Context-free grammars
short: CFG                      (text on the button in the header)
desc: One line for lists and search
lead: The first sentence under the title
keys: extra words for search
---
## First section {#first} | 2–5        (2–5 = slide numbers)
Text, **bold**, lists, tables, $inline$ and $$display$$ formulas.
```

A solved paper also has `key: F26`, `meta:` and `paper:` (link). Its sections look like this:
`## 1(a) | 5 marks · CO1 | context-free-grammars#first Link text, other-lesson#part Second link`

**Links:** `[[counters#ripple|text]]` stays in the same part. `[[mid/k-maps|text]]` and `[[final/counters|text]]` go to the other part. `[[cse225/final/tdm|text]]` goes to another course.

**Dollar signs:** write `\$5` for money. `$...$` is always a formula. The build stops when normal text ends up inside a formula.

**Steps with reasons:** `$$ \begin{aligned} F &= A+AB && \text{factor}\\ &= A && 1+B=1 \end{aligned} $$`. On a phone the reason goes under its line.

## Boxes

| Write | Result |
|---|---|
| `:::note Title` … `:::` | Grey box. Also `def`, `tip`, `fix` (slide correction), `bn` (Bangla box), `ask` (question), `ans` (answer), `ex` (example) |
| `:::cols` or `:::cols 2` | Side by side. Each part is `:::div` … `:::` |
| `:::more Question` | Opens on tap (and when the page is printed) |

## Drawing blocks

A block starts with three backticks and its name. The quickest way to learn one is to copy it from an existing lesson.

**All courses**

| Block | Result |
|---|---|
| `flow` | Steps with arrows, one line each |
| `fig NAME` | A ready figure. `fig boxes` draws your own boxes and arrows, `fig plot` your own curve |
| `sim NAME` | A simulation from `assets/js/sims-*.js` |

**CSE223, CSE224 Digital logic**

| Block | Result |
|---|---|
| `circuit` | Gates, MUX, decoder, latches, flip-flops. `check F : 1,3,5` or `check F : A+BC` tests the output, `trace Q1 Q0 : 00 \| 01 \| 10` tests every clock pulse |
| `kmap`, `truth` | K-map with groups (`expect` tests the answer), truth table |
| `clock` | Waveform. `Q = JK+ J K CLK : 0` is a rising-edge JK flip-flop that starts at 0. `hide Q` and `blank` make a question, `expect Q 0110` tests it |
| `pld prom`, `pld pla`, `pld pal`, `pldtable` | Programmable logic arrays and their tables |

**CSE225 Data communication**

| Block | Result |
|---|---|
| `wave`, `wsteps`, `spectrum` | Line coding, its steps, a spectrum |
| `fig key`, `con`, `bands`, `hier`, `crc`, `ham`, `chan`, `msgs`, `cdma` … | Keying, constellations, FDM bands, hierarchy, CRC division, Hamming code, ALOHA frames, message exchange, CDMA |

**CSE227 Systems analysis**

| Block | Result |
|---|---|
| `dfd`, `tree`, `dtable` | Data flow diagram, decision tree, decision table |
| `plan NAME` | The activity table, once for each project: `D \| A, C \| 5` or `(2,4,6)` for three estimates |
| `gantt NAME`, `pert NAME`, `cpm NAME fwd` | Gantt chart, network, calculation. `cpm` also takes `bwd`, `all`, `et`, `var`, `paths`. `add=D:3` makes D three weeks longer, `was=1` shows the old plan in grey, `expect 28 : A B E` tests length and path |
| `invoice`, `screen` | Invoice (the total is checked), a drawn form or web page |

**CSE228 Theory of computation**

| Block | Result |
|---|---|
| `fa`, `auto`, `re`, `subset`, `relist`, `recheck` | Automata and regular expressions, checked against a rule |
| `cfg NAME` | Grammar rules `S -> aSb \| ε`. `check ab 9 : rule`, `same OTHER 8`, `trees w 2`, `is cnf` test it |
| `derive NAME w=aabb`, `ptree NAME w=aabb`, `cyk NAME aabb` | Derivations, parse tree, CYK table |
| `gramlist`, `gwork` | List of grammars, practice for simplification |
| `pda NAME`, `tm NAME` | Pushdown automaton, Turing machine. Labels `a, Z0 → AZ0` and `0/X, R`. `check ab 9 : rule` or `sweep` tests the language |
| `ids NAME w`, `delta NAME`, `tape NAME w`, `rules NAME` | Trace, transition table, tape pictures, the list of moves in a question |

Example:

````
```cfg G
S -> aSb | ab
check ab 9 : /^(a+)(b+)$/.test(w) && w.split('a').length === w.split('b').length
```
```ptree G w=aabb
```
````

## Tables on a phone

The build and `app.js` choose the form: a normal table when it fits, cards when the cells are long, a turned table when there are few rows and many columns. Put `!` before the first heading (`| !Task | … |`) to always keep a normal table.

## Folders

- `content/` lessons and solved papers, `content/courses.json` the list of courses
- `assets/css/site.css` the whole design, light, dark and print
- `assets/js/shell.js` header, `app.js` pins, marker, own text selection on touch screens, copy, bookmarks, search, `sims-*.js` simulations
- `content/simulations.md` the list behind `/simulations/`: title, short text and search words. A new simulation in a lesson needs a line here
- `lib/` the drawing and checking code for diagrams, and `textext.js`, which turns a formula into text for search and copying
- `build.mjs` turns all of it into `site/`
