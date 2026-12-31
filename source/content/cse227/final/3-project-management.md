---
title: Managing the project
short: Project Gantt
desc: Projects, project managers, system service request, the four phases, expected time with PERT, and the Gantt chart
lead: A good plan answers three questions: what has to be done, how long does each part take, and what must wait for what.
keys: project manager SSR system service request deliverable initiation planning execution closedown gantt network PERT optimistic pessimistic realistic expected time
---
## Why it matters {#why} | 3, 6
**Project management** may be the most important part of system development. It helps to

- meet the expectations of the customer,
- stay inside the **budget** and the **time**.

| Word | Meaning |
|---|---|
| **Project** | A planned set of related activities to reach an objective, with a beginning and an end |
| **Project management** | A controlled process of initiating, planning, executing and closing down a project |
| **Project manager** | A systems analyst with management and leadership skills who leads all four phases |
| **Deliverable** | The end product of an SDLC phase, for example the SRS |

```fig boxes cap="The four phases of project management"
size 600 52
a "1 Initiation|set up the team" 0 2 126 48
b "2 Planning|tasks, time, budget" 158 2 126 48 acc
c "3 Execution|do and monitor" 316 2 126 48
d "4 Closedown|review and close" 474 2 126 48
a -> b
b -> c
c -> d
```

## How a project starts {#ssr} | 4–5
- **System service request (SSR):** a standard form to ask for a new system or a change in an old one. It has the contact person, a problem statement and a service request statement.
- **Feasibility study:** checks whether the request makes economic and operational sense. See [[feasibility-analysis|Feasibility analysis]].

```screen paper
title SYSTEM SERVICE REQUEST
row Requested by: [Farhana Akter] | Department: [Purchasing] | Date: [12 Nov 2026 cal]
row Contact: [Ext. 4-3267 · farhana@…] | Location: [Head office, room 204]
row Type of request: (x) New system ( ) Enhancement ( ) Error correction
row Urgency: ( ) Immediate (x) Problems exist, but can be worked around ( ) Can wait
row Problem statement: [Orders are written by hand. 1 in 10 has a mistake and vendors are paid late.]
row Service request: [Please study our purchasing work and develop a system for orders and payments.]
row IS liaison: [R. Karim, ext. 4-6204] | Sponsor: [Director, Purchasing]
```

## What the manager balances {#art} | 7
The slide draws nine things around “the art of project management”:

| People | Work | Surroundings |
|---|---|---|
| Expectations of customers and management | Documentation and communication | Organizational change and complexity |
| Managing people | Methodologies and tools | Technological change |
| Contractors and vendors | Systems development life cycle | Time and resource limits |

## Expected time with PERT {#et} | 11–12
**PERT** = program evaluation review technique. Nobody knows exactly how long a task will take. So make three guesses:

- **O** optimistic: everything goes well,
- **M** (or *r*) most likely, realistic,
- **P** pessimistic: everything goes wrong.

$$ ET=\frac{O+4M+P}{6} $$

The realistic guess counts four times.

| Activity | O | M | P | ET |
|---|---|---|---|---|
| 1 Requirements collection | 1 | 5 | 9 | (1 + 20 + 9) ÷ 6 = **5** |
| 2 Screen design | 5 | 6 | 7 | (5 + 24 + 7) ÷ 6 = **6** |
| 3 Report design | 3 | 6 | 9 | (3 + 24 + 9) ÷ 6 = **6** |
| 4 Database design | 1 | 2 | 3 | (1 + 8 + 3) ÷ 6 = **2** |
| 5 User documentation | 3 | 6 | 7 | (3 + 24 + 7) ÷ 6 = **5.67** |
| 6 Programming | 4 | 5 | 6 | (4 + 20 + 6) ÷ 6 = **5** |
| 7 Testing | 1 | 3 | 5 | (1 + 12 + 5) ÷ 6 = **3** |
| 8 Installation | 1 | 1 | 1 | (1 + 4 + 1) ÷ 6 = **1** |

:::fix
Slide 12 prints 5.5 for user documentation. $34\div6=\mathbf{5.67}$.
:::

## Gantt chart {#gantt} | 9–10
A **Gantt chart** is a calendar with one bar for each activity. The length of the bar is the time.

**How to draw it**

1. Draw a time line at the bottom.
2. Start every activity that waits for nothing at week 0.
3. Every other activity starts when the **last** activity it waits for has finished.
4. Write the name and the time in the bar, for example A (4).

**Example 1 of the slides**

```plan ex1
A | - | 4 | User requirements
B | A | 2 | Feasibility study
C | A | 1 | Prioritize the requirements
D | B, C | 5 | Analysis of the system
E | D | 2 | Specification
F | E | 5 | Software design
G | E | 1 | Hardware study
H | F | 7 | Coding
I | G | 3 | Hardware installation
J | I | 2 | LAN establishment
K | H, J | 2 | Deployment
L | K | 5 | Maintenance
```

| Activity | Waits for | Weeks | Activity | Waits for | Weeks |
|---|---|---|---|---|---|
| A User requirements | – | 4 | G Hardware study | E | 1 |
| B Feasibility study | A | 2 | H Coding | F | 7 |
| C Prioritize requirements | A | 1 | I Hardware installation | G | 3 |
| D Analysis of the system | B, C | 5 | J LAN establishment | I | 2 |
| E Specification | D | 2 | K Deployment | H, J | 2 |
| F Software design | E | 5 | L Maintenance | K | 5 |

```gantt ex1
cap D starts at week 6, because B ends later than C. K starts at week 25, because H ends later than J.
```

## Gantt or network? {#compare} | 9
| Gantt chart | Network diagram |
|---|---|
| Shows how **long** each task takes | Shows what **depends** on what |
| Shows which tasks overlap in time | Does not show overlap, but shows parallel paths |
| Shows slack inside the bar’s row | Shows slack in the numbers of the boxes or arrows |
| Easy to read for everybody | Needed to find the critical path |

The network of the same example is on the next page: [[critical-path#example1|Critical path]].

:::bn
Gantt chart আঁকার একটাই নিয়ম: কোনো কাজ শুরু হবে যার যার জন্য অপেক্ষা করছে তাদের মধ্যে **সবচেয়ে শেষে** যে শেষ হয় তার পরে।

যেমন D অপেক্ষা করে B আর C-র জন্য। B শেষ হয় 6-এ, C শেষ হয় 5-এ। তাই D শুরু হবে 6-এ।

Time তিনটা দেওয়া থাকলে (O, M, P) আগে $\frac{O+4M+P}{6}$ দিয়ে একটা সংখ্যা বানাও, তারপর chart আঁকো।
:::
