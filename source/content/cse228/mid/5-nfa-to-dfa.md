---
title: NFA to DFA: subset construction
short: NFA to DFA
desc: The three kinds of non-determinism, the table method step by step, and drawing the final DFA
lead: One DFA state stands for a whole set of NFA states. Fill a table row by row until no new set appears.
keys: subset construction powerset conversion convert nfa into dfa dead state empty set
---
## What must go {#idea} | 2
An NFA is non-deterministic in three ways. A DFA allows none of them.

1. A move **without reading** a symbol (ε-move)
2. **Several** moves on the same symbol
3. **No** move on a symbol

The idea: while the NFA runs, it is always in some *set* of states. There are only finitely many sets. So make **each set one state of the DFA**.

## The method {#method} | 3, 5–12
```flow
Write the transition table of the NFA
The first row of the new table is $\{q_0\}$, the start state
For each symbol, **join** the answers of all the NFA states in the set. The result is one new set
If that set has not been seen before, add it as a new row
Repeat until no new set appears
Every set that contains a final state of the NFA is a final state of the DFA. $\emptyset$ is the dead state
```

:::ex Small example: strings that end with a
**The NFA**
```fa static
start A
accept B
grid 110 80
A @ 0 0
B @ 1 0
A -> A : a,b | loop=up
A -> B : a | c=0
```
**The DFA**
```subset grid=130,92
alphabet a b
-> A | A,B | A
*B | - | -
A @ 0 0
AB @ 1 0
edge A AB c=.2
edge AB A c=.2
run bba ab a
```
Row {A}: on a → {A, B}, a **new** set. On b → {A}.
Row {A, B}: on a → {A, B} ∪ ∅ = {A, B}. On b → {A} ∪ ∅ = {A}. Nothing new, so stop.
{A, B} contains B, the final state of the NFA. So it is final.
:::

## Do it row by row {#practice}
Pick a table, or type your own NFA. Press **Next row** and try to predict each new set first.

```sim subset
```

## The lecture’s example {#lecture} | 4–18
:::cols 2
```fa static
start 1
accept 5
grid 118 100
1 @ 0 1
2 @ 1 1
3 @ 1 0
4 @ 1 2.15
5 @ 2 1
1 -> 1 : a | loop=up
1 -> 2 : a | c=0
1 -> 3 : a | c=0
1 -> 4 : a,b | c=0
1 -> 5 : a,b | c=-.16
2 -> 3 : a | c=-.16
3 -> 2 : b | c=-.16
2 -> 5 : b | c=0
4 -> 4 : b | loop=down
4 -> 5 : a | c=0
```
:::div
| q | a | b |
|---|---|---|
| → 1 | {1,2,3,4,5} | {4,5} |
| 2 | {3} | {5} |
| 3 | ∅ | {2} |
| 4 | {5} | {4} |
| * 5 | ∅ | ∅ |
:::
:::

Start with {1} and add a row for every new set:

```subset table
alphabet a b
-> 1 | 1,2,3,4,5 | 4,5
2 | 3 | 5
3 | - | 2
4 | 5 | 4
*5 | - | -
```

:::more See the finished DFA as a diagram
```subset diagram grid=112,104
alphabet a b
-> 1 | 1,2,3,4,5 | 4,5
2 | 3 | 5
3 | - | 2
4 | 5 | 4
*5 | - | -
1 @ 0 0
12345 @ 1.1 0
245 @ 2.3 0
35 @ 3.4 0
2 @ 4.4 0
3 @ 5.4 0
45 @ 1.1 1
4 @ 2.2 1.7
5 @ 3.3 1
∅ @ 4.4 1.7
edge 1 12345 c=0
edge 1 45 c=0
edge 12345 245 c=0
edge 12345 12345 loop=up
edge 245 35 c=0
edge 245 45 c=0
edge 45 5 c=0
edge 45 4 c=0
edge 4 5 c=0
edge 4 4 loop=down
edge 35 2 c=0
edge 35 ∅ c=0 t=.7
edge 2 3 c=.2
edge 3 2 c=.2
edge 2 5 c=0 t=.3
edge 3 ∅ c=0
edge 5 ∅ c=0
edge ∅ ∅ loop=down
run aab bb abab
```
:::

## When an entry is empty {#dead} | Class notes
If the NFA has no move, the set is ∅. In the DFA ∅ is an ordinary state: it is not final and every symbol leads back to it. That is the **dead state**.

:::ex Strings that start with a
The NFA has nothing for b in state A.
```subset grid=120,92
alphabet a b
-> A | B | -
*B | B | B
A @ 0 0
B @ 1 0
∅ @ 0 1.1
edge A B c=0
edge A ∅ c=0
edge B B loop=right
edge ∅ ∅ loop=right
run aab bba
```
:::

## How big can it get? {#size} | Class notes
An NFA with $n$ states has $2^n$ subsets. So the DFA has **at most $2^n$ states**. Usually many of them are never reached.

:::ex The third symbol from the right is a
The NFA needs 4 states. The DFA must remember the last three symbols, so it needs $2^3=8$.
```fa static
start A
accept D
grid 104 80
A @ 0 0
B @ 1 0
C @ 2 0
D @ 3 0
A -> A : a,b | loop=up
A -> B : a | c=0
B -> C : a,b | c=0
C -> D : a,b | c=0
```
```subset grid=108,100
alphabet a b
-> A | A,B | A
B | C | C
C | D | D
*D | - | -
A @ 0 1
AB @ 1 0
AD @ 1 2
AC @ 2 1
ABD @ 3.1 1
ABC @ 4.1 0
ACD @ 4.1 2
ABCD @ 5.2 1
edge A A loop=down
edge A AB c=0
edge AB ABC c=0
edge AB AC c=0
edge AC ABD c=.18
edge ABD AC c=.18
edge AC AD c=0
edge AD AB c=0
edge AD A c=0
edge ABD ABC c=0
edge ABC ABCD c=0
edge ABC ACD c=0 t=.3
edge ACD ABD c=0
edge ACD AD c=0
edge ABCD ABCD loop=up
edge ABCD ACD c=0
run abb babab bbb
```
:::

## If the NFA has ε-moves {#epsilon}
Take the [[nfa#epsilon|ε-closure]] every time: the start set is the closure of $q_0$, and after each symbol add everything reachable by ε. The rest of the method is the same.

## Common mistakes {#mistakes}
- Joining only the first state of the set. Every state in the set must be looked up.
- Treating {A, B} and {B, A} as two states. The order does not matter.
- Forgetting the row for **∅**. A DFA needs an arrow for every symbol.
- Marking only {D} as final. **Every** set that contains D is final.

This is question 2(c) every semester, for 3 marks: [[solved-fall-26#2c|Fall 26]], [[solved-spring-26#2c|Spring 26]], [[solved-fall-25#2c|Fall 25]].
