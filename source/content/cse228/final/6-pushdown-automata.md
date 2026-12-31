---
title: Pushdown automata
short: PDA
desc: What a stack adds, the transition function, instantaneous descriptions, and when a PDA accepts
lead: A pushdown automaton is an NFA with a stack. The stack has no size limit, so the machine can count and compare.
keys: pda pushdown automaton stack push pop transition function instantaneous description id turnstile acceptance final state empty stack dpda deterministic npda bottom marker z0
---
## An automaton with a stack {#idea} | PDA 1: 3–6
A finite automaton remembers only its state. A **pushdown automaton** (PDA) also has a **stack**: a pile where only the top symbol can be seen.

```fig pdaparts
```

| Part | What it does |
|---|---|
| Input tape | Read only, from left to right, one symbol at a time |
| Finite control | Holds the current state |
| Stack | **Push** puts a symbol on top, **pop** takes the top one away. Last in, first out |

To check $a^nb^n$, push one symbol for each a and pop one for each b. If the stack is empty exactly at the end, the counts were equal. A DFA cannot do this, because it has no place to keep the count.

:::bn
Stack-কে থালার স্তূপ ভাবো। নতুন থালা **উপরে** রাখি (push), নিতেও হয় **উপর থেকে** (pop)। প্রতিটা a-এর জন্য একটা থালা রাখলাম, প্রতিটা b-এর জন্য একটা তুললাম। শেষে স্তূপ খালি হলে a আর b সমান।
:::

## Formal definition {#definition} | PDA 1: 7–9
$$ M=(Q,\Sigma,\Gamma,\delta,q_0,Z_0,F) $$

| Symbol | Meaning |
|---|---|
| $Q$ | the states |
| $\Sigma$ | the input alphabet |
| $\Gamma$ | the stack alphabet, the symbols that can lie on the stack |
| $\delta$ | the transition function, $\delta:Q\times(\Sigma\cup\{\varepsilon\})\times\Gamma\to$ sets of pairs from $Q\times\Gamma^*$ |
| $q_0$ | the start state |
| $Z_0$ | the start symbol of the stack. It lies at the bottom from the beginning |
| $F$ | the final states |

### One move
$\delta(q_1,a,b)=(q_2,c)$ means: in state $q_1$, read a, with b on top of the stack. Pop b, push c, go to $q_2$. In a diagram the arrow gets the label $a,b\to c$.

```fig pdalabel
```

The new stack symbols are written with the **top on the left**. $AZ_0$ means: A lies on top of $Z_0$.

| You want to | Label | Why |
|---|---|---|
| Push A on $Z_0$ | $a,Z_0\to AZ_0$ | $Z_0$ is popped and put back, A comes on top |
| Push A on A | $a,A\to AA$ | one A becomes two |
| Push two A's | $a,A\to AAA$ | one A becomes three |
| Pop | $b,A\to\varepsilon$ | A is popped, nothing is pushed |
| Leave the stack alone | $a,A\to A$ | A is popped and put back |
| Move without reading | $\varepsilon,Z_0\to Z_0$ | ε means that no input symbol is used |

:::note Two ways to write a PDA
The exam papers and the PDA 1 slides start with $Z_0$ on the stack. The PDA 2 slides start with an **empty** stack and push a marker \$ first. There $a,\varepsilon\to A$ means “push A, whatever is on top”.

| | Exam papers, PDA 1 | PDA 2, Context-free slides |
|---|---|---|
| Stack at the start | $Z_0$ | empty, the first move pushes \$ |
| Push A | $a,A\to AA$ | $a,\varepsilon\to A$ |
| Pop A | $b,A\to\varepsilon$ | $b,A\to\varepsilon$ |
| Check the bottom | $\varepsilon,Z_0\to Z_0$ | $\varepsilon,\$\to\varepsilon$ |
:::

## Instantaneous descriptions {#id} | PDA 1: 10–11
An **instantaneous description** (ID) is a photo of the machine at one moment. It is a triple:

$$ (q,\;w,\;\alpha) $$

- $q$: the current state
- $w$: the input that is **not read yet**
- $\alpha$: the whole stack, top on the left

The sign $\vdash$ (turnstile) means one move, $\vdash^*$ means any number of moves. If $\delta(q,a,X)$ gives $(p,\alpha)$, then

$$ (q,\;aw,\;X\beta)\vdash(p,\;w,\;\alpha\beta) $$

The read symbol disappears from the input, the top symbol X is replaced by α, and everything below stays.

### First machine: aⁿbⁿ, n ≥ 1
```pda M1
start q0
accept q2
grid 165 100
q0 @ 0 0
q1 @ 1 0
q2 @ 2 0
q0 -> q0 : a, Z0 → AZ0 ; a, A → AA | loop=up
q0 -> q1 : b, A → ε
q1 -> q1 : b, A → ε | loop=up
q1 -> q2 : ε, Z0 → Z0
run aabb aab abb ba
check ab 10 : w => { const k = w.match(/^(a+)(b+)$/); return !!k && k[1].length === k[2].length }
```

- $q_0$ is the **push** phase: one A for each a.
- The first b changes to $q_1$ and already pops one A. $q_1$ is the **pop** phase.
- When only $Z_0$ is left and the input is finished, go to the final state.

The IDs for $aabb$. This is exactly what the exam asks for:

```ids M1 aabb
expect yes
```

And for $aab$, which has one b too few:

```ids M1 aab
expect no
```

The input is finished, but the machine is in $q_1$ and an A lies on top. There is no move for that, so $aab$ is **rejected**.

:::tip Always finish the sentence
After the last ID write why it stops: “All input is read and $q_2$ is a final state, so the string is **accepted**”, or “no move is possible and … , so it is **rejected**”.
:::

## When does a PDA accept? {#accept} | PDA 1: 17, PDA 2: 3
There are two definitions. In both of them **all input must be read**.

| | By final state | By empty stack |
|---|---|---|
| Condition | the state is in $F$ | nothing is left on the stack, not even $Z_0$ |
| Does not matter | what is left on the stack | which state it is |
| Last move | $\varepsilon,Z_0\to Z_0$ into a final state | $\varepsilon,Z_0\to\varepsilon$ |

The same language with an empty stack. This is the machine of PDA 1, slides 16–17. It has no final state:

```pda M2
start q0
empty
grid 165 100
q0 @ 0 0
q1 @ 1 0
q0 -> q0 : a, Z0 → AZ0 ; a, A → AA | loop=up
q0 -> q1 : b, A → ε
q1 -> q1 : b, A → ε ; ε, Z0 → ε | loop=up
run aaabbb aab
check ab 10 : w => { const k = w.match(/^(a+)(b+)$/); return !!k && k[1].length === k[2].length }
```

Both kinds are equally strong: they accept exactly the context-free languages. If the question lists $F$, use the final state.

A string is rejected when **no** path accepts it. Look for one of these ends:

| The run stops because | Example with the first machine |
|---|---|
| no move fits the next symbol | $abb$: the second b meets $Z_0$ |
| the input is finished, but the state is not final | $aab$: an A is left |
| a final state is reached too early | input is left over, and there is no move from there |

## A second example: aⁿb²ⁿ {#example} | PDA 1: 12–13
Every a must pay for **two** b's. So push two symbols for each a and pop one for each b.

```pda M3
start q0
accept q2
stack Z
grid 165 100
q0 @ 0 0
q1 @ 1 0
q2 @ 2 0
q0 -> q0 : a, Z → aaZ ; a, a → aaa | loop=up
q0 -> q1 : b, a → ε
q1 -> q1 : b, a → ε | loop=up
q1 -> q2 : ε, Z → ε
run aaabbbbbb abb aabbb
check ab 11 : w => { const k = w.match(/^(a+)(b+)$/); return !!k && 2 * k[1].length === k[2].length }
```

```delta M3
The first a: push two a's
Every other a: one a on top becomes three, so two more
The first b: pop one, now the pop phase begins
Every other b: pop one
Input finished and only Z left: accept
```

```ids M3 aaabbbbbb
expect yes
```

This slide uses the letter a also as a stack symbol. That is allowed: $\Sigma$ and $\Gamma$ may share symbols.

## Deterministic or not {#dpda} | Context-free slides: 42–43, PDA 2: 5
A PDA may have several moves for the same situation, like an NFA. It accepts if **at least one** path accepts.

A **deterministic** PDA (DPDA) has at most one possible move in every situation. For finite automata this made no difference. For pushdown automata it does:

| Language | Deterministic? | Why |
|---|---|---|
| $\{wcw^R\}$ | yes | the letter c shows where the middle is |
| $\{ww^R\}$ | **no** | the machine has to **guess** the middle |

:::note
Not every PDA has an equal deterministic PDA. So NFA = DFA, but PDA ≠ DPDA.
:::

The next lesson builds both machines: [[pda-design#mirror|mirror strings]].
