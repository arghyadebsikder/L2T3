---
title: Non-deterministic finite automata
short: NFA
desc: Several choices at once, the extended transition function, and how to design an NFA quickly
lead: An NFA may have several next states, or none. It accepts if at least one path works, so drawing one is often much easier than a DFA.
keys: nondeterministic ndfa epsilon move extended transition function delta hat design nfa keywords words
---
## What changes {#definition} | Lecture 3: 5–7
An NFA is also a 5-tuple $(Q,\Sigma,\delta,q_0,F)$. Only the transition function is different. It gives a **set** of states:

$$ \delta:Q\times\Sigma\to2^Q $$

$2^Q$ is the set of all subsets of $Q$. So for one state and one symbol there can be

- **several** next states,
- **one** next state, or
- **none** ($\emptyset$): that path simply stops.

:::ex The example from the lecture
```fa nfa
start a
accept c
grid 130 110
a @ 0 0
b @ 1 0
c @ 2 0
a -> a : 0 | loop=up
a -> b : 0,1 | c=.2
b -> a : 1 | c=.2
b -> c : 0,1 | c=.2
c -> b : 0 | c=.2
c -> c : 0,1 | loop=up
run 011 01 0
```

| State | 0 | 1 |
|---|---|---|
| → a | {a, b} | {b} |
| b | {c} | {a, c} |
| * c | {b, c} | {c} |

On input 0, state a goes to a **and** to b. That is the non-determinism.
:::

## DFA and NFA side by side {#compare} | Lecture 3: 8
| | DFA | NFA |
|---|---|---|
| Next state | Exactly one for each symbol | Zero, one or many |
| Function | $\delta:Q\times\Sigma\to Q$ | $\delta:Q\times\Sigma\to2^Q$ |
| ε-moves | Not allowed | Allowed |
| Missing arrow | Not allowed, use a trap state | Allowed, that path dies |
| Backtracking | Allowed | Not always possible |
| Space | More, usually more states | Less, usually fewer states |
| Accepts when | The one path ends in a final state | **At least one** path ends in a final state |

Both have the same power. Every NFA can be turned into a DFA: [[nfa-to-dfa|next lesson]].

## How an NFA reads a string {#compute} | Lecture 3: 9, 13–14
Follow all paths at the same time. After each symbol keep the **set** of states you can be in. At the end, if the set contains a final state, accept.

```fa nfa
start q1
accept q4
grid 112 92
q1 @ 0 0
q2 @ 1 0
q3 @ 2 0
q4 @ 3 0
q1 -> q1 : 0,1 | loop=up
q1 -> q2 : 1 | c=0
q2 -> q3 : 0,1 | c=0
q3 -> q4 : 0,1 | c=0
run 000100 1000 11
check 01 9 : w[w.length-3]==="1"
cap The third symbol from the end is 1
```

All paths for the input **000100**. The top path never leaves $q_1$. The lower path guesses that the 1 is the third symbol from the end, and it is right.

```fa static
start a0
accept c3
grid 78 74
a0 @ 0 0 "q₁"
a1 @ 1 0 "q₁"
a2 @ 2 0 "q₁"
a3 @ 3 0 "q₁"
a4 @ 4 0 "q₁"
a5 @ 5 0 "q₁"
a6 @ 6 0 "q₁"
c1 @ 4 1 "q₂"
c2 @ 5 1 "q₃"
c3 @ 6 1 "q₄"
a0 -> a1 : 0 | c=0
a1 -> a2 : 0 | c=0
a2 -> a3 : 0 | c=0
a3 -> a4 : 1 | c=0
a4 -> a5 : 0 | c=0
a5 -> a6 : 0 | c=0
a3 -> c1 : 1 | c=0
c1 -> c2 : 0 | c=0
c2 -> c3 : 0 | c=0
norun
```

:::note Two words from the lecture
**String acceptance:** after reading the whole string we can be in a final state.
**Language acceptance:** the machine accepts *every* string of the language and rejects *every* other string.
:::

## Extended transition function {#extended} | Class folder: chapter 2.3
$\delta$ reads one symbol. The **extended** function $\hat\delta$ reads a whole string and gives the set of states where we can be.

$$ \hat\delta(q,\varepsilon)=\{q\}\qquad\hat\delta(q,wa)=\bigcup_{p\,\in\,\hat\delta(q,w)}\delta(p,a) $$

In words: take every state in the current set, look up the next symbol for each one, and join the answers.

:::ex Input 011 on the lecture’s NFA
| !Read | How | Set of states |
|---|---|---|
| ε | start | $\{a\}$ |
| 0 | $\delta(a,0)$ | $\{a,b\}$ |
| 01 | $\delta(a,1)\cup\delta(b,1)=\{b\}\cup\{a,c\}$ | $\{a,b,c\}$ |
| 011 | $\delta(a,1)\cup\delta(b,1)\cup\delta(c,1)=\{b\}\cup\{a,c\}\cup\{c\}$ | $\{a,b,c\}$ |

The last set contains $c\in F$, so 011 is **accepted**.
:::

:::tip In the exam
This is question 1(b) every semester: [[solved-fall-26#1b|Fall 26]], [[solved-spring-26#1b|Spring 26]], [[solved-fall-25#1b|Fall 25]]. Write one line for each symbol, starting with $\hat\delta(q_0,\varepsilon)$, and finish with “contains a final state, so accepted” or “rejected”.
:::

## Designing an NFA {#design} | NFA construction sheet
An NFA can **guess**. It stays in the start state as long as it wants and leaves when the important part begins. You never draw the fall-back arrows and never draw a trap.

| Language | Shape |
|---|---|
| starts with $w$ | path for $w$, then a loop |
| ends with $w$ | loop first, then the path for $w$ |
| contains $w$ | loop, path for $w$, loop |
| one of several words | one path for each word, all from the start state |
| at most k times | k + 1 states in a row, all accepting, no arrow after the last |

The ten machines from the class sheet, over $\{a,b\}$:

:::cols
```fa static
start A
accept B
grid 96 80
A @ 0 0
B @ 1 0
A -> B : a | c=0
B -> B : a,b | loop=up
check ab 8 : w.startsWith("a")
cap 1. Starts with a
```
```fa static
start A
accept B
grid 96 80
A @ 0 0
B @ 1 0
A -> A : a,b | loop=up
A -> B : a | c=0
check ab 8 : w.endsWith("a")
cap 2. Ends with a
```
```fa static
start A
accept B
grid 96 80
A @ 0 0
B @ 1 0
A -> A : a,b | loop=up
A -> B : a | c=0
B -> B : a,b | loop=up
check ab 8 : w.includes("a")
cap 3. Contains a
```
:::
:::cols
```fa static
start A
accept C
grid 80 80
A @ 0 0
B @ 1 0
C @ 2 0
A -> B : a | c=0
B -> C : b | c=0
C -> C : a,b | loop=up
check ab 8 : w.startsWith("ab")
cap 4. Starts with ab
```
```fa static
start A
accept C
grid 80 80
A @ 0 0
B @ 1 0
C @ 2 0
A -> A : a,b | loop=up
A -> B : a | c=0
B -> C : b | c=0
check ab 8 : w.endsWith("ab")
cap 5. Ends with ab
```
```fa static
start A
accept C
grid 80 80
A @ 0 0
B @ 1 0
C @ 2 0
A -> A : a,b | loop=up
A -> B : a | c=0
B -> C : b | c=0
C -> C : a,b | loop=up
check ab 8 : w.includes("ab")
cap 6. Contains ab
```
:::
:::cols 2
```fa static
start A
accept C
grid 96 80
A @ 0 0
B @ 1 0
C @ 2 0
A -> B : a | c=0
B -> B : a,b | loop=up
B -> C : b | c=0
check ab 8 : w.startsWith("a")&&w.endsWith("b")
cap 7. Starts with a and ends with b
```
```fa static
start A
accept C E
grid 96 84
A @ 0 0.5
B @ 1 0
C @ 2 0
D @ 1 1
E @ 2 1
A -> B : a | c=0
B -> B : a,b | loop=up
B -> C : b | c=0
A -> D : b | c=0
D -> D : a,b | loop=down
D -> E : a | c=0
check ab 8 : w.length>0&&w[0]!==w[w.length-1]
cap 8. Starts and ends with different symbols
```
```fa static
start A
accept D
grid 84 80
A @ 0 0
B @ 1 0
C @ 2 0
D @ 3 0
A -> A : a,b | loop=up
A -> B : b | c=0
B -> C : b | c=0
C -> D : b | c=0
D -> D : a,b | loop=up
check ab 9 : w.includes("bbb")
cap 9. Contains three b’s in a row
```
```fa static
start A
accept E
grid 78 80
A @ 0 0
B @ 1 0
C @ 2 0
D @ 3 0
E @ 4 0
A -> A : a,b | loop=up
A -> B : a | c=0
B -> C : b | c=0
C -> D : a | c=0
D -> E : b | c=0
E -> E : a,b | loop=up
check ab 9 : w.includes("abab")
cap 10. Contains abab
```
:::

:::ex A list of words
Accept exactly the words `on` and `off`. One path for each word. Nothing else needs to be drawn.
```fa nfa
start S
accept B E
grid 104 76
S @ 0 0.5
A @ 1 0
B @ 2 0
C @ 1 1
D @ 2 1
E @ 3 1
S -> A : o | c=0
A -> B : n | c=0
S -> C : o | c=0
C -> D : f | c=0
D -> E : f | c=0
run on off of o
```
:::

This is question 2(a) in [[solved-fall-25#2a|Fall 25]] and [[solved-fall-26#2a|Fall 26]].

## ε-moves {#epsilon}
An **ε-move** changes the state without reading a symbol. It is only allowed in an NFA. It is handy for joining machines together.

```fa nfa
start q0
accept q1
grid 130 92
q0 @ 0 0
q1 @ 1 0
q0 -> q0 : 0 | loop=up
q0 -> q1 : ε | c=0
q1 -> q1 : 1 | loop=up
run 0011 11 ε 10
check 01 9 : /^0*1*$/.test(w)
cap Some 0s, then some 1s
```

The **ε-closure** of a state is the state itself and everything you can reach from it with ε-moves only. Here the closure of $q_0$ is $\{q_0,q_1\}$. So before reading anything the machine is in both states, and ε is accepted.

ε-moves are the main tool for turning a regular expression into an NFA: [[re-and-automata#thompson|RE to NFA]].
