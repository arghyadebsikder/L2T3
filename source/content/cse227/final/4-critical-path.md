---
title: Network diagram and critical path
short: Critical path
desc: Activity-on-arrow network, dummy activities, forward and backward pass, slack, critical path, change requests and a project lab
lead: This topic brings 15 marks in every Final. Learn five steps and you can solve every version of it.
keys: PERT CPM critical path slack early start early finish late start late finish ES EF LS LF dummy activity on arrow AOA event node forward pass backward pass critical value variance
---
## The parts {#parts} | 13, 15–16
| Word | Meaning |
|---|---|
| **Activity** | A task that takes time. Drawn as an **arrow** |
| **Event** (node) | The moment when activities end or begin. Drawn as a **circle** with a number |
| **Critical path** | The longest path through the network. It gives the shortest time in which the project can be finished |
| **Slack** | How long an activity can be delayed without delaying the project |

Every arrow carries its name, its time and four numbers:

```fig arckey cap="Above the arrow: ES – time – EF. Below the arrow: LF – time – LS. (Slide 16 writes the same as C [5, 9] above and 4 [8, 12] below.)"
```

$$ EF=ES+t \qquad LS=LF-t \qquad \text{slack}=LS-ES=LF-EF $$

:::note Is the critical path the shortest or the longest?
The slide says “the shortest time in which a project can be completed”. That time is the length of the **longest** path, because all other paths must also be finished.
:::

## Dummy activity {#dummy} | 17
A **dummy** is a dashed arrow with **0** time. It does no work. It only shows that something must wait. You need it in two cases.

**1. Two activities may not have the same start and the same end.**

```fig dummy
```

**2. Two activities share only a part of what they wait for.** Here $d$ waits for $a$, $b$ and $c$, but $e$ waits only for $a$ and $b$.

```fig dummy k=2
```

## Five steps {#method} | Method
:::ex Do them in this order
1. **Times.** If three times are given, compute $ET=(O+4M+P)/6$.
2. **Draw.** Begin with event 0. Give each activity its own arrow and its own end event. When an activity waits for two or more others, join their end events with dummies and start from there. All last activities meet in one final event.
3. **Forward pass** (left to right, write above): $ES$ = the **largest** EF of everything it waits for. $EF=ES+t$.
4. **Backward pass** (right to left, write below): $LF$ = the **smallest** LS of everything that needs it. $LS=LF-t$. The last activity begins with LF = project end.
5. **Critical path:** all activities with slack 0, from start to end.
:::

Watch the numbers appear one by one:

```sim pertlab view=step plan=Slide_example_3
```

## Example 1 {#example1} | 18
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

The activities and the Gantt chart are in [[project-management#gantt|Managing the project]].

```pert ex1 num=task
expect 32 : A B D E F H K L
cap Critical path {nodes}
```

```cpm ex1 all
```

:::ans Answer
Critical path: **A → B → D → E → F → H → K → L**
Critical value: 4 + 2 + 5 + 2 + 5 + 7 + 2 + 5 = **32 weeks**
:::

- **d₁** joins C to B, because D waits for both.
- **d₂** joins J to H, because K waits for both.
- C has 1 week of slack. G, I and J have 6 weeks, but they **share** it: if G uses all 6, nothing is left for I and J.

## Example 2 {#example2} | 19
```plan ex2
A | - | 10
B | - | 5
C | - | 7
D | A, B | 7
E | C | 6
F | E | 4
G | D, F | 10
H | G | 4
I | G | 9
J | H, I | 10
```

| Activity | A | B | C | D | E | F | G | H | I | J |
|---|---|---|---|---|---|---|---|---|---|---|
| Waits for | – | – | – | A, B | C | E | D, F | G | G | H, I |
| Weeks | 10 | 5 | 7 | 7 | 6 | 4 | 10 | 4 | 9 | 10 |

```gantt ex2
```

```pert ex2 num=task
expect 46 : A D G I J | C E F G I J
cap Two critical paths: {nodes}
```

```cpm ex2 paths
```

:::ans Answer
Critical value = **46 weeks**. There are **two** critical paths: A → D → G → I → J and C → E → F → G → I → J.
:::

:::fix
The solution on slide 19 marks only 0 → 3 → 5 → 6 → 7 → 9 → 10 (C–E–F–G–I–J). But A + D = 10 + 7 = 17 and C + E + F = 7 + 6 + 4 = 17. So A and D have no slack either, and **A–D–G–I–J is also critical**.
:::

## Example 3 {#example3} | 20
```plan ex3
A | - | 3
B | - | 5
C | - | 7
D | A | 8
E | B | 5
F | C | 5
G | E | 4
H | F | 5
I | D | 6
J | G, H | 4
```

| Activity | A | B | C | D | E | F | G | H | I | J |
|---|---|---|---|---|---|---|---|---|---|---|
| Waits for | – | – | – | A | B | C | E | F | D | G, H |
| Weeks | 3 | 5 | 7 | 8 | 5 | 5 | 4 | 5 | 6 | 4 |

```gantt ex3
```

```pert ex3 num=task
expect 21 : C F H J
cap Critical path {nodes}. I and J both end the project, so a dummy brings I to the final event.
```

```cpm ex3 all
```

:::ans Answer
Critical path **C → F → H → J** = 7 + 5 + 5 + 4 = **21 weeks**
:::

## When the client changes the plan {#change} | Asked in every Final
“The client adds 3 weeks to activity X. Is the delay avoidable?” Compare the extra time with the slack:

| Case | Result |
|---|---|
| extra ≤ slack | **No delay.** The slack absorbs it. The critical path stays the same |
| extra > slack | The project is late by **extra − slack**. The critical path now goes through X |
| X is critical (slack 0) | Every extra week makes the project a week late |

If the delay hits a critical activity, it can only be won back by **crashing**: more people, overtime, or doing parts in parallel in the critical activities that follow.

What happens to the others?

- An activity **after** X starts later, so its slack becomes **smaller**.
- If the whole project gets longer, activities on **other** paths get **more** slack.

## Project lab {#lab} | Practice
Choose a plan from the slides or from a past paper. Delay an activity. Or edit the table with your own question.

```sim pertlab view=net plan=Fall_26
```

Solved papers: [[solved-fall-26#2i|Fall 26 Q2]], [[solved-spring-26#3ai|Spring 26 Q3]], [[solved-fall-25#3i|Fall 25 Q3]].

## Quiz 3 Question 1 {#quiz} | Quiz 3
:::more The question: AI-based healthcare system, three times for each activity
| Activity | Waits for | O | M | P |
|---|---|---|---|---|
| A Requirement analysis | – | 2 | 3 | 4 |
| B System design | A | 3 | 5 | 7 |
| C Database design | A | 2 | 4 | 12 |
| D Frontend development | B | 3 | 4 | 5 |
| E Backend development | B, C | 4 | 6 | 8 |
| F API development | C | 2 | 3 | 10 |
| G System integration | D, E | 2 | 3 | 4 |
| H Security testing | E, F | 3 | 5 | 7 |
| I User acceptance testing | G, H | 2 | 3 | 4 |
| J Deployment | I | 1 | 2 | 3 |

Find TE and variance, draw the network, list all paths, and give ES, EF, LS, LF and slack.
:::

```plan q3
A | - | 2,3,4
B | A | 3,5,7
C | A | 2,4,12
D | B | 3,4,5
E | B, C | 4,6,8
F | C | 2,3,10
G | D, E | 2,3,4
H | E, F | 3,5,7
I | G, H | 2,3,4
J | I | 1,2,3
```

**a) Expected time and variance.** $TE=\frac{O+4M+P}{6}$ and $\text{variance}=\left(\frac{P-O}{6}\right)^2$

```cpm q3 var
```

**b) Network**

```pert q3
expect 24 : A B E H I J | A C E H I J
cap Critical events {nodes}
```

**c) All paths**

```cpm q3 paths
```

**d) Times and slack**

```cpm q3 all
```

:::ans Answer
The project takes **24 weeks**. There are two critical paths: **A–B–E–H–I–J** and **A–C–E–H–I–J**. D has 4 weeks of slack, F and G have 2.
:::

:::bn
পুরো অঙ্কটা দুইটা শব্দে মনে রাখো: সামনে গেলে **বড়টা** (max), পেছনে এলে **ছোটটা** (min)।

**Forward:** বাম থেকে ডানে যাও। কোনো কাজ যাদের জন্য অপেক্ষা করে তাদের মধ্যে সবচেয়ে বড় EF-টাই তার ES।
**Backward:** ডান থেকে বামে আসো। তার পরের কাজগুলোর মধ্যে সবচেয়ে ছোট LS-টাই তার LF।

Slack 0 মানে এই কাজে এক দিনও দেরি করা যাবে না। এমন সব কাজ মিলে critical path।

Dummy হলো শুধু “অপেক্ষা করো” লেখা একটা দড়ি, কোনো কাজ না, সময়ও 0।
:::
