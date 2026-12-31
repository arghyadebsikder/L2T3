---
title: Designing a pushdown automaton
short: PDA design
desc: A recipe for counting, mirror strings and choices, plus the way from a grammar to a PDA
lead: Decide what to push, what pops it, and where the phases change. Almost every exam question follows the same plan.
keys: design pda recipe ratio a^2n b^3n mirror wcw^r ww^r nondeterministic guess the middle cfg to pda pda to cfg equal number of 0 and 1 i=j or j=k 0^n 1^m 0^n
---
## The recipe {#recipe}
```flow
Cut the string into **phases**. Give each phase its own state.
Decide what to **push** in the first phase, so that each later symbol has something to pop.
The first symbol of the next phase changes the state **and already does its work**.
At the end only $Z_0$ may be left: $\varepsilon,Z_0\to Z_0$ into the final state.
Test it with the shortest string, one good string and two bad ones.
```

| Language | While reading a | While reading b |
|---|---|---|
| $a^nb^n$ | push A | pop A |
| $a^nb^{2n}$ | push AA | pop A |
| $a^{3n}b^n$ | count to three with states, then push one A | pop A |
| $a^{2n}b^{3n}$ | after every **second** a push AAA | pop A |

:::tip Any ratio
For $a^{xn}b^{yn}$: use $x$ states to count the a's in groups of $x$. After each full group push $y$ symbols. Every b pops one.
:::

### Example: a²ⁿb³ⁿ, n ≥ 1
```pda R1
start q0
accept q3
grid 165 105
q0 @ 0 0
q1 @ 0 1.15
q2 @ 1 0
q3 @ 2 0
q0 -> q1 : a, Z0 → Z0 ; a, A → A | c=.17
q1 -> q0 : a, Z0 → AAAZ0 ; a, A → AAAA | c=.17
q0 -> q2 : b, A → ε
q2 -> q2 : b, A → ε | loop=up
q2 -> q3 : ε, Z0 → Z0
run aabbb aaaabbbbbb aaabbb aabb
check ab 11 : w => { const k = w.match(/^(a+)(b+)$/); return !!k && k[1].length % 2 === 0 && 3 * k[1].length === 2 * k[2].length }
```

$q_0$ means “an even number of a's so far”, $q_1$ means “odd”. A b in $q_1$ has no move, so an odd number of a's is rejected.

```ids R1 aabbb
expect yes
```

## A middle part that is skipped: $0^n1^m0^n$ {#skip} | PDA 1: 14–15
Push all 0's. Read the 1's and leave the stack alone. Then pop one 0 for each 0. Three phases need three states.

```pda S1
start q0
accept q3
grid 150 100
q0 @ 0 0
q1 @ 1 0
q2 @ 2 0
q3 @ 3 0
q0 -> q0 : 0, Z0 → 0Z0 ; 0, 0 → 00 | loop=up
q0 -> q1 : 1, 0 → 0
q1 -> q1 : 1, 0 → 0 | loop=up
q1 -> q2 : 0, 0 → ε
q2 -> q2 : 0, 0 → ε | loop=up
q2 -> q3 : ε, Z0 → Z0
run 0011100 010 0110 001010
check 01 11 : w => { const k = w.match(/^(0+)(1+)(0+)$/); return !!k && k[1].length === k[3].length }
```

```ids S1 0011100
expect yes
```

```pda S1bad hide
start q0
accept q2
grid 150 100
q0 @ 0 0
q1 @ 1 0
q2 @ 2 0
q0 -> q0 : 0, Z0 → 0Z0 ; 0, 0 → 00 | loop=up
q0 -> q1 : 1, 0 → 0
q1 -> q1 : 1, 0 → 0 ; 0, 0 → ε | loop=up
q1 -> q2 : ε, Z0 → Z0
yes 001010 0011100
```

:::fix
PDA 1, slide 15 has two misprints: $\delta(q_0,1,0)=(q_1,0)$ is written twice (the second one belongs to $q_1$), and the last rule must start in $q_1$, not $q_0$. There is also a real mistake. The slide uses **one** state $q_1$ for skipping 1's and for popping 0's. Such a machine also accepts $001010$, because after a pop it may read a 1 again. A separate state for the last phase, $q_2$ above, repairs it.
:::

## Mirror strings {#mirror} | PDA 2: 24–25, Context-free slides: 24, 43
A stack gives everything back in **reverse** order. That is exactly what a mirror needs.

### With a mark in the middle: $wcw^R$
Push the first half. The letter c only changes the state. Then every symbol must be **equal to the top** of the stack.

```pda W1
start q0
accept q2
grid 190 110
q0 @ 0 0
q1 @ 1 0
q2 @ 2 0
q0 -> q0 : 0, ε → 0 ; 1, ε → 1 | loop=up
q0 -> q1 : c, ε → ε
q1 -> q1 : 0, 0 → ε ; 1, 1 → ε | loop=up
q1 -> q2 : ε, Z0 → Z0
run 011c110 c 01c01
check 01c 8 : w => { const p = w.split('c'); return p.length === 2 && p[1] === [...p[0]].reverse().join('') }
```

Here $0,\varepsilon\to0$ is a short form. With the exam notation one arrow becomes three, one for each possible top symbol: $0,Z_0\to0Z_0$, $\ 0,0\to00$, $\ 0,1\to01$. The full list is in [[solved-fall-26#4a|Fall 26, question 4(a)]].

### Without a mark: $ww^R$
Now nobody tells the machine where the middle is. So it **guesses**: at any moment it may jump to the pop phase without reading.

```pda W2
start q1
accept q4
stack -
grid 165 110
q1 @ 0 0
q2 @ 1 0
q3 @ 2 0
q4 @ 3 0
q1 -> q2 : ε, ε → $
q2 -> q2 : 0, ε → 0 ; 1, ε → 1 | loop=up
q2 -> q3 : ε, ε → ε
q3 -> q3 : 0, 0 → ε ; 1, 1 → ε | loop=up
q3 -> q4 : ε, $ → ε
run 0110 110011 0101
check 01 9 : w => w.length % 2 === 0 && w === [...w].reverse().join('')
```

If one guess is right, that path accepts and the string is accepted. All other paths get stuck, and that does not matter.

:::note Why the marker \$?
PDA 2, slide 22 asks “Does this work?” about a machine without the marker. Without it the machine cannot see that its stack is empty. It would also accept strings that still have symbols on the stack.
:::

## Two possibilities at once: i = j or j = k {#choice} | PDA 2: 26–30
For $\{a^ib^jc^k\mid i=j\ \text{or}\ j=k\}$ the machine guesses at the start which of the two it will check. Each branch is an easy machine.

```pda O1
start s
accept p3 r4
stack -
grid 160 78
s @ 0 1
p1 @ 1 0
p2 @ 2 0
p3 @ 3 0
r1 @ 1 2
r2 @ 2 2
r3 @ 3 2
r4 @ 4 2
s -> p1 : ε, ε → $
p1 -> p1 : a, ε → a | loop=up
p1 -> p2 : ε, ε → ε
p2 -> p2 : b, a → ε | loop=up
p2 -> p3 : ε, $ → ε
p3 -> p3 : c, ε → ε | loop=up
s -> r1 : ε, ε → $ | side=-1
r1 -> r1 : a, ε → ε | loop=down
r1 -> r2 : ε, ε → ε
r2 -> r2 : b, ε → b | loop=down
r2 -> r3 : ε, ε → ε
r3 -> r3 : c, b → ε | loop=down
r3 -> r4 : ε, $ → ε
run aabbc abbcc aabbcc abbc
check abc 7 : w => { const k = w.match(/^(a*)(b*)(c*)$/); return !!k && (k[1].length === k[2].length || k[2].length === k[3].length) }
```

Top branch: compare a's with b's, then read any number of c's. Bottom branch: skip the a's, compare b's with c's.

## Any order: as many 0's as 1's {#equal} | Context-free slides: 25
The stack holds the **surplus**. If the top is a 0, there were more 0's so far. A new 0 is added, a new 1 cancels one.

```pda EQ
start q0
accept q1
grid 210 120
q0 @ 0 0
q1 @ 1 0
q0 -> q0 : 0, Z0 → 0Z0 ; 1, Z0 → 1Z0 ; 0, 0 → 00 ; 1, 1 → 11 ; 0, 1 → ε ; 1, 0 → ε | loop=up
q0 -> q1 : ε, Z0 → Z0
run 0110 100110 0111
check 01 10 : w => w.split('0').length === w.split('1').length
```

## From a grammar to a PDA {#cfg2pda} | Context-free slides: 26–28
Every context-free grammar has a PDA with only three states. The stack holds what still has to be made.

| Move | When | What it does |
|---|---|---|
| $\varepsilon,\varepsilon\to S\$$ | once, at the start | push the marker and the start symbol |
| $\varepsilon,A\to\alpha$ | for **every rule** $A\to\alpha$ | replace the variable on top by a right side |
| $a,a\to\varepsilon$ | for **every terminal** $a$ | the next input letter matches the top, both go away |
| $\varepsilon,\$\to\varepsilon$ | once, at the end | nothing is left to make: accept |

For $S\to aSbS\mid\varepsilon$:

```pda GP
start p
accept f
stack -
grid 190 110
p @ 0 0
q @ 1 0
f @ 2 0
p -> q : ε, ε → S$
q -> q : ε, S → aSbS ; ε, S → ε ; a, a → ε ; b, b → ε | loop=up
q -> f : ε, $ → ε
run aabb abab aab
check ab 8 : w => { let d = 0; for (const c of w) { d += c === 'a' ? 1 : -1; if (d < 0) return false } return d === 0 }
```

Watch the stack: the machine follows a **leftmost derivation**. The letters that are already read, together with the stack, are the sentential form.

## From a PDA to a grammar {#pda2cfg} | Context-free slides: 29–33
The other direction works too. First change the machine so that it has one final state, empties its stack, and pushes or pops one symbol in every move. Then the variable $A_{pq}$ makes all strings that take the machine from $p$ to $q$ with the same stack before and after.

| Rule | When |
|---|---|
| ${A_{pq}\to a\,A_{rs}\,b}$ | reading $a$ pushes a symbol on the way $p\to r$, reading $b$ pops the **same** symbol on the way $s\to q$ |
| ${A_{pq}\to A_{pr}A_{rq}}$ | for all states $p,q,r$ |
| ${A_{pp}\to\varepsilon}$ | for all states $p$ |

For the machine of $0^n1^n$ in the slides this gives $A_{14}\to A_{23}\mid\varepsilon$ and $A_{23}\to01\mid0A_{23}1$.

:::ans The main theorem
A language is context-free **if and only if** some pushdown automaton recognises it.
:::

A finite automaton is a PDA that never touches its stack: write $a,\varepsilon\to\varepsilon$ instead of $a$ on every arrow. This shows again that every regular language is context-free.

## Test your own machine {#lab}
```sim mlab p=my
```
