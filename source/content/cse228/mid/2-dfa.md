---
title: Finite automata and DFA
short: DFA
desc: The five parts of a DFA, diagrams and tables, tracing a string, and completeness
lead: A machine with a few states that reads a string once, from left to right, and says yes or no.
keys: deterministic finite automaton transition function state diagram transition table trace accept reject trap dead 5-tuple
---
## Finite automaton {#fa} | 2–4
A **finite automaton** is an abstract machine with a fixed number of states. It reads one symbol at a time. After the whole input it accepts or rejects. The current state is all the memory it has.

**Metro turnstile.** A coin unlocks it, a push locks it again. The same action gives a different result in a different state.

```fa
start L
accept U
grid 170 100
L @ 0 0 "Locked"
U @ 1 0 "Unlocked"
L -> U : C | c=.2 show=coin
U -> L : P | c=.2 show=push
L -> L : P | loop=up show=push
U -> U : C | loop=up show=coin
norun
```

There are two families: **DFA** (one state at a time) and **NFA** (several states at the same time). This lesson is about DFA.

## Deterministic means one choice {#deterministic} | 5, 15
**Deterministic:** for every state and every symbol there is **exactly one** next state. No guessing, and no moves without reading a symbol.

- $q_0\xrightarrow{0}q_1$ and $q_0\xrightarrow{0}q_2$ together: **not** deterministic. Same state, same symbol, two destinations.
- $q_0\xrightarrow{0}q_1$ and $q_0\xrightarrow{1}q_2$: fine.

## Formal definition {#definition} | 6–7, 14, 16
$$ M=(Q,\Sigma,\delta,q_0,F) $$

| Part | Meaning |
|---|---|
| $Q$ | A finite set of states |
| $\Sigma$ | The input alphabet |
| $\delta:Q\times\Sigma\to Q$ | The transition function. $\delta(q_0,1)=q_1$ means: in $q_0$, read 1, go to $q_1$. |
| $q_0$ | The start state, one only |
| $F\subseteq Q$ | The accepting (final) states |

## Diagram and table {#diagram} | 8, 17–18, 26
| In the diagram | Meaning |
|---|---|
| Circle | A state |
| Arrow from nowhere | The start state |
| Double circle | An accepting state |
| Labelled arrow | A transition |
| Loop | Stay in the same state |

In a **transition table** the rows are states and the columns are symbols. → marks the start and * marks an accepting state. The diagram is good for tracing. The table is good for checking that nothing is missing.

## Example: strings that end in 1 {#ends-in-1} | 19–20, 23
$q_0$: empty so far, or the last symbol was 0. $q_1$: the last symbol was 1.

```fa dfa=01
start q0
accept q1
grid 130 100
q0 @ 0 0
q1 @ 1 0
q0 -> q1 : 1 | c=.2
q1 -> q0 : 0 | c=.2
q0 -> q0 : 0 | loop=up
q1 -> q1 : 1 | loop=up
run 101 11011 1010 ε
check 01 10 : w.endsWith("1")
```

| State | 0 | 1 |
|---|---|---|
| → $q_0$ | $q_0$ | $q_1$ |
| * $q_1$ | $q_0$ | $q_1$ |

$$ L(M)=\{w\in\{0,1\}^*\mid w\text{ ends in }1\} $$

Accepted: 1, 01, 101, 111. Rejected: ε, 0, 10, 100.

## Tracing a string {#trace} | 9–10, 21–22
```flow
Start at $q_0$
Read the input from left to right. Use $\delta$ for each symbol
When nothing is left, look at the state. In $F$ → accept. Otherwise → reject
```

:::cols
:::ex 101
$q_0\xrightarrow{1}q_1\xrightarrow{0}q_0\xrightarrow{1}q_1$
$q_1\in F$, so **accepted**.
:::
:::ex 1010
$q_0\xrightarrow{1}q_1\xrightarrow{0}q_0\xrightarrow{1}q_1\xrightarrow{0}q_0$
$q_0\notin F$, so **rejected**.
:::
:::

It does not matter that the machine passed through $q_1$ on the way. Only the **last** state counts.

## Complete DFA and the trap state {#complete} | 24
Every state needs a transition for **every** symbol. With 4 states and 3 symbols you need $4\times3=12$ transitions; with 5 states and 2 symbols, 10.

If a string can no longer be accepted, send it to a **trap state** (dead state): a non-accepting state that loops to itself on every symbol.

:::ex Strings that start with *a*
```fa dfa=ab
start A
accept B
trap C
grid 120 92
A @ 0 0
B @ 1 0
C @ 0 1.1
A -> B : a | c=0
A -> C : b | c=0
B -> B : a,b | loop=right
C -> C : a,b | loop=right
run aab bba a ε
check ab 9 : w.startsWith("a")
```
aab: $A\to B\to B\to B$, accepted. bba: $A\to C\to C\to C$, rejected.
:::

## More examples from class {#examples} | Lectures 2 and 3
:::cols
```fa dfa=01
start q0
accept q2
q0 @ 0 0
q1 @ 1 0
q2 @ 2 0
q0 -> q0 : 1 | loop=up
q0 -> q1 : 0 | c=0
q1 -> q1 : 0 | loop=up
q1 -> q2 : 1 | c=0
q2 -> q2 : 0,1 | loop=up
run 1101 110
check 01 10 : w.includes("01")
cap Contains 01
```
```fa dfa=ab
start A
accept C
A @ 0 0
B @ 1 0
C @ 2 0
A -> B : a,b | c=0
B -> C : a,b | c=0
C -> C : a,b | loop=up
run ab b
check ab 8 : w.length >= 2
cap Length at least 2
```
```fa dfa=01
start q0
accept q1
q0 @ 0 0
q1 @ 1 0
q0 -> q0 : 0 | loop=up
q0 -> q1 : 1 | c=0
q1 -> q1 : 0,1 | loop=up
run 0010 000
check 01 9 : w.includes("1")
cap At least one 1
```
:::

A DFA given by its table: $Q=\{a,b,c\}$, start $a$, $F=\{c\}$.

```fa dfa=01
start a
accept c
grid 120 100
a @ 0 0
b @ 1 0
c @ 2 0
a -> a : 0 | loop=up
a -> b : 1 | c=.2
b -> a : 1 | c=.2
b -> c : 0 | c=.2
c -> b : 0 | c=.2
c -> c : 1 | loop=up
run 10 1001 11
```

| State | 0 | 1 |
|---|---|---|
| → a | a | b |
| b | c | a |
| * c | b | c |

## Check yourself {#recap} | 11, 29
1. How many start states can a DFA have? **Exactly one.** Accepting states: any number.
2. What does a double circle mean? **Accepting state.**
3. When is a string accepted? **When the state after the last symbol is in F.**
4. When does a DFA accept ε? **When the start state is accepting.**

Next: [[dfa-design|designing a DFA]] for a given language.
