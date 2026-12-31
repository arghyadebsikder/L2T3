---
title: Designing a DFA
short: DFA design
desc: One method and the patterns that come in every exam: starts, contains, ends, counting, pairs, binary numbers and ID ranges
lead: Every design question is the same question. What must the machine remember about the part it has already read?
keys: design dfa starts with ends with contains substring even odd binary divisible by 3 trap product id range faculty prd student id
---
## The method {#method} | Practice list
```flow
Write two or three strings that must be **accepted** and two or three that must be **rejected**. Include the shortest one
Ask: **what do I need to remember** about the part already read? Every different answer is one state
Draw the path for the shortest accepted string
Fill in every missing symbol in every state. Go back to the longest part that is still useful, or to a trap
Mark the accepting states and test your strings again
```

| !The question says | The states remember | How many states |
|---|---|---|
| **starts with** a pattern of length n | how much has matched; one mistake → trap | n + 2 |
| **contains** a pattern | the longest part matched so far; once found, stay | n + 1 |
| **ends with** a pattern | the same, but keep going after a match | n + 1 |
| **does not contain** a pattern | “contains” with accept and reject swapped | n + 1 |
| a count that is even, odd, or a multiple of k | the count mod k | k |
| **exactly** or **at most** k times | the count up to k, then a trap | k + 2 |
| **at least** k times | the count up to k, then stay | k + 1 |
| two conditions together | both facts, as a pair | multiply the two numbers |

All the machines below are checked by a program against the rule in their caption.

## Starts with a pattern {#starts}
If the first symbols are wrong, nothing later can repair them. So the first mistake goes to a **trap**. After the whole pattern has matched, anything may follow.

```auto starts 01
cap Starts with 01
run 0110 00 1 ε
```

:::cols 2
```auto starts 011 norun gx=80
cap Starts with 011
```
```auto starts 0110 norun gx=70
cap Starts with 0110
```
```fa dfa=01
start q0
accept q3
trap qd
grid 100 74
q0 @ 0 1
q1 @ 1 0
q2 @ 1 2
q3 @ 2.2 1
qd @ 1 1
q0 -> q1 : 0 | c=0
q0 -> q2 : 1 | c=0
q1 -> q3 : 0 | c=0
q2 -> q3 : 1 | c=0
q1 -> qd : 1 | c=0
q2 -> qd : 0 | c=0
q3 -> q3 : 0,1 | loop=right
qd -> qd : 0,1 | loop=right
norun
check 01 9 : w.startsWith("00")||w.startsWith("11")
cap Starts with 00 or 11
```
```fa dfa=01
start q0
accept q1
trap qd
grid 100 84
q0 @ 0 0
q1 @ 1.2 0
qd @ 0.6 1.1
q0 -> q1 : 0 | c=0
q0 -> qd : 1 | c=0
q1 -> q1 : 0 | loop=right
q1 -> qd : 1 | c=0
qd -> qd : 0,1 | loop=down
norun
check 01 9 : w.length>0 && !w.includes("1")
cap Only 0s, at least one
```
:::

## Contains a pattern {#contains}
Do not start again from zero after a mistake. **Fall back to the longest end of the input that is still a beginning of the pattern.** Once the pattern is found, stay there.

```auto contains 011
cap Contains 011
run 10011 0100 011 010110
```

Why $q_2\xrightarrow{0}q_1$ and not $q_0$? In $q_2$ we have just read 01. After another 0 the input ends in 010, and that last 0 may be the start of a new 011.

:::cols 2
```auto contains 101 norun gx=86
cap Contains 101
```
```auto contains 000 norun gx=86
cap Contains three 0s in a row
```
```fa dfa=01
start q0
accept q6
grid 84 92
q0 @ 0 0
q1 @ 1 0
q2 @ 2 0
q3 @ 3 0
q4 @ 3 1.15
q5 @ 2 1.15
q6 @ 1.5 2.2
q0 -> q0 : 0 | loop=up
q0 -> q1 : 1 | c=0
q1 -> q1 : 1 | loop=up
q1 -> q2 : 0 | c=0
q2 -> q0 : 0 | c=.36
q2 -> q3 : 1 | c=0
q3 -> q3 : 1 | loop=up
q3 -> q4 : 0 | c=0
q4 -> q6 : 1 | c=0
q4 -> q5 : 0 | c=0
q5 -> q5 : 0 | loop=left
q5 -> q3 : 1 | c=0
q6 -> q6 : 0,1 | loop=left
norun
check 01 11 : w=>[...w].filter((_,i)=>w.substr(i,3)==="101").length>=2
cap Contains 101 at least twice (10101 counts as two)
```
:::

## Does not contain a pattern {#not-contains}
Draw “contains”, then **swap** accepting and non-accepting states. The state where the pattern is complete becomes the trap. This works for every complete DFA.

```auto lacks 00
cap Does not contain 00
run 0101 100 ε 1011
```

:::ex Every 0 has a 1 just before it and just after it
```fa dfa=01
start q0
accept q0 q1
trap qd
grid 112 92
q0 @ 0 0
q1 @ 1 0
q2 @ 2 0
qd @ 1 1.2
q0 -> q1 : 1 | c=0
q0 -> qd : 0 | c=0
q1 -> q1 : 1 | loop=up
q1 -> q2 : 0 | c=.2
q2 -> q1 : 1 | c=.2
q2 -> qd : 0 | c=0
qd -> qd : 0,1 | loop=down
run 1011 10 0101 1
check 01 10 : w=>[...w].every((c,i)=>c==="1"||(w[i-1]==="1"&&w[i+1]==="1"))
```
$q_0$: nothing read. $q_1$: the last symbol was 1. $q_2$: a 0 is waiting for its 1.
:::

## Ends with a pattern {#ends}
Same fall-back idea as “contains”, but a match is not final. The machine must keep going, because more symbols may come.

```auto ends 01
cap Ends with 01
run 1101 010 01 0
```

:::cols 2
```auto ends 011 norun gx=88
cap Ends with 011
```
```auto ends 010 norun gx=88
cap Ends with 010
```
```auto ends 0110 norun gx=82
cap Ends with 0110
```
```auto ends 0011 norun gx=82
cap Ends with 0011
```
```fa dfa=01
start s
accept c d
grid 124 120
s @ 0 0.5
a @ 1 0
b @ 1 1
c @ 2 0
d @ 2 1
s -> a : 0 | c=0
s -> b : 1 | c=0
a -> a : 0 | loop=up
b -> b : 1 | loop=down
a -> c : 1 | c=0
b -> d : 0 | c=0
c -> d : 0 | c=.16
d -> c : 1 | c=.16
c -> b : 1 | c=0 t=.7
d -> a : 0 | c=0 t=.7
norun
check 01 10 : w.endsWith("01")||w.endsWith("10")
cap Ends with 01 or 10
```
```fa dfa=01
start s
accept e f
grid 104 124
s @ 0 0.5
a @ 1 0
b @ 1 1
c @ 2 0
d @ 2 1
e @ 3 0
f @ 3 1
s -> a : 0 | c=0
s -> b : 1 | c=0
a -> a : 0 | loop=up
b -> b : 1 | loop=down
a -> c : 1 | c=0
b -> d : 0 | c=0
c -> e : 0 | c=0
d -> f : 1 | c=0
c -> b : 1 | c=0 t=.68
d -> a : 0 | c=0 t=.68
e -> f : 1 | c=.16
f -> e : 0 | c=.16
e -> a : 0 | c=-.27
f -> b : 1 | c=.27
norun
check 01 10 : w.endsWith("010")||w.endsWith("101")
cap Ends with 010 or 101
```
:::

## Counting {#counting}
The states are the count. For even and odd only the remainder matters, so the machine goes round in a circle. For “at most” and “exactly” one symbol too many leads to a trap.

:::cols 2
```fa dfa=01
start E
accept E
grid 130 92
E @ 0 0 "even"
O @ 1 0 "odd"
E -> O : 0 | c=.2
O -> E : 0 | c=.2
E -> E : 1 | loop=up
O -> O : 1 | loop=up
norun
check 01 10 : w.split("0").length%2===1
cap Even number of 0s
```
```fa dfa=01
start q0
accept q2
q0 @ 0 0
q1 @ 1 0
q2 @ 2 0
q0 -> q0 : 1 | loop=up
q0 -> q1 : 0 | c=0
q1 -> q1 : 1 | loop=up
q1 -> q2 : 0 | c=0
q2 -> q2 : 0,1 | loop=up
norun
check 01 10 : w.split("0").length>2
cap At least two 0s
```
```fa dfa=01
start q0
accept q2
trap qd
grid 88 92
q0 @ 0 0
q1 @ 1 0
q2 @ 2 0
qd @ 3 0
q0 -> q0 : 1 | loop=up
q0 -> q1 : 0 | c=0
q1 -> q1 : 1 | loop=up
q1 -> q2 : 0 | c=0
q2 -> q2 : 1 | loop=up
q2 -> qd : 0 | c=0
qd -> qd : 0,1 | loop=up
norun
check 01 10 : w.split("0").length===3
cap Exactly two 0s
```
```fa dfa=01
start q0
accept q0 q1 q2
trap qd
grid 88 92
q0 @ 0 0
q1 @ 1 0
q2 @ 2 0
qd @ 3 0
q0 -> q0 : 1 | loop=up
q0 -> q1 : 0 | c=0
q1 -> q1 : 1 | loop=up
q1 -> q2 : 0 | c=0
q2 -> q2 : 1 | loop=up
q2 -> qd : 0 | c=0
qd -> qd : 0,1 | loop=up
norun
check 01 10 : w.split("0").length<=3
cap At most two 0s
```
:::

## Two conditions at once {#pairs} | Class notes
Remember both facts as a **pair**. For the parity of 0s and 1s there are $2\times2=4$ states. The first letter tells the 0s (**E**ven or **O**dd), the second the 1s. Reading 0 changes the first letter, reading 1 changes the second.

```fa dfa=01
start EE
accept EE
grid 140 112
EE @ 0 0
EO @ 1 0
OE @ 0 1
OO @ 1 1
EE -> EO : 1 | c=.16
EO -> EE : 1 | c=.16
OE -> OO : 1 | c=.16
OO -> OE : 1 | c=.16
EE -> OE : 0 | c=.16
OE -> EE : 0 | c=.16
EO -> OO : 0 | c=.16
OO -> EO : 0 | c=.16
run 0011 0110 01 ε
check 01 10 : w.split("0").length%2===1 && w.split("1").length%2===1
cap Even number of 0s and even number of 1s
```

The arrows never change. Only the accepting states change:

| Language | Accepting states |
|---|---|
| even 0s **and** even 1s | EE |
| odd 0s **and** odd 1s | OO |
| even 0s **and** odd 1s | EO |
| even 0s **or** odd 1s | EE, EO, OO |

:::tip In the exam
[[solved-fall-25#2b|Fall 25]] asked “odd 1s and odd 0s”. [[solved-fall-26#2b|Fall 26]] asked “even a’s **or** odd b’s”. It is one drawing.
:::

## First and last symbol {#first-last}
The first symbol decides the row, once and for all. Inside the row the state is the last symbol.

:::cols 2
```fa dfa=01
start q0
accept q1 q3
grid 104 104
q0 @ 0 0.5
q1 @ 1 0
q2 @ 2 0
q3 @ 1 1
q4 @ 2 1
q0 -> q1 : 0 | c=0
q0 -> q3 : 1 | c=0
q1 -> q1 : 0 | loop=up
q1 -> q2 : 1 | c=.18
q2 -> q1 : 0 | c=.18
q2 -> q2 : 1 | loop=up
q3 -> q3 : 1 | loop=down
q3 -> q4 : 0 | c=.18
q4 -> q3 : 1 | c=.18
q4 -> q4 : 0 | loop=down
norun
check 01 10 : w.length>0 && w[0]===w[w.length-1]
cap Starts and ends with the same symbol
```
```fa dfa=01
start q0
accept q2 q4
grid 104 104
q0 @ 0 0.5
q1 @ 1 0
q2 @ 2 0
q3 @ 1 1
q4 @ 2 1
q0 -> q1 : 0 | c=0
q0 -> q3 : 1 | c=0
q1 -> q1 : 0 | loop=up
q1 -> q2 : 1 | c=.18
q2 -> q1 : 0 | c=.18
q2 -> q2 : 1 | loop=up
q3 -> q3 : 1 | loop=down
q3 -> q4 : 0 | c=.18
q4 -> q3 : 1 | c=.18
q4 -> q4 : 0 | loop=down
norun
check 01 10 : w.length>0 && w[0]!==w[w.length-1]
cap Starts and ends with different symbols
```
```fa dfa=01
start q0
accept q1
trap qd
grid 104 92
q0 @ 0 0
q1 @ 1 0
q2 @ 2 0
qd @ 0 1.1
q0 -> q1 : 0 | c=0
q0 -> qd : 1 | c=0
q1 -> q1 : 0 | loop=up
q1 -> q2 : 1 | c=.18
q2 -> q1 : 0 | c=.18
q2 -> q2 : 1 | loop=up
qd -> qd : 0,1 | loop=right
norun
check 01 10 : w.length>0 && w[0]==="0" && w[w.length-1]==="0"
cap Starts and ends with 0
```
```fa dfa=bd
start q0
accept q3
trap qd
grid 92 88
q0 @ 0 0
q1 @ 1 0
q2 @ 2 0
q3 @ 1.5 1.1
qd @ 3 0
q0 -> q1 : b,d | c=0
q1 -> q2 : b | c=0
q1 -> q3 : d | c=0
q2 -> q3 : d | c=0
q2 -> qd : b | c=0
q3 -> q3 : b,d | loop=right
qd -> qd : b,d | loop=up
norun
check bd 9 : w[1]==="d"||w[2]==="d"
cap Over {b, d}: d in the 2nd or 3rd position
```
:::

## Binary numbers {#binary}
Read the number from the left. A new bit $b$ turns the value $v$ into $2v+b$.

- **Even** number: the last bit is 0. **Odd** number: the last bit is 1. So these are “ends with” questions with two states.
- **Divisible by 3:** remember the remainder. From remainder $r$ the next one is $(2r+b)\bmod 3$.

```fa dfa=01
start r0
accept r0
grid 120 100
r0 @ 0 0
r1 @ 1 0
r2 @ 2 0
r0 -> r0 : 0 | loop=up
r0 -> r1 : 1 | c=.2
r1 -> r0 : 1 | c=.2
r1 -> r2 : 0 | c=.2
r2 -> r1 : 0 | c=.2
r2 -> r2 : 1 | loop=up
run 110 1001 111 1111
check 01 10 : parseInt(w||"0",2)%3===0
cap Divisible by 3
```

| Remainder | read 0 → $2r$ | read 1 → $2r+1$ |
|---|---|---|
| → * 0 | 0 | 1 |
| 1 | 2 | 0 |
| 2 | 1 | 2 |

Example 110 (= 6): $0\to1\to0\to0$, accepted.

## ID numbers and ranges {#ranges}
These look long but they are easy: check **one character at a time**. Only the digits at the edge of the range need a separate branch.

:::ex Two digits from 01 to 99
Everything is allowed except 00. So only a first digit 0 needs a branch of its own.
```fa dfa=0123456789
start A
accept D
trap T
grid 120 92
A @ 0 0.5
B @ 1 0
C @ 1 1
D @ 2 0.5
T @ 2 -0.6
A -> B : 0 | c=0
A -> C : 1-9 | c=0
B -> D : 1-9 | c=0
C -> D : 0-9 | c=0
B -> T : 0 | c=0
D -> T : 0-9 | c=0
T -> T : 0-9 | loop=right
run 07 42 00 100
check 0123456789 3 : w.length===2 && w!=="00"
```
:::

For the fixed part of an ID, such as `PRD-2`, draw one state after each character. Every wrong character goes to the trap. In the answer you may draw the trap once and write “any other symbol”.

Full solutions: [[solved-fall-25#2b|PRD-201 to PRD-299]] and [[solved-fall-26#2b|FACULTY-001 to FACULTY-982]].

## Before you hand it in {#mistakes}
- Every state has **exactly one** arrow for **every** symbol. Count them: states × symbols.
- There is one start arrow and at least one double circle.
- Test **ε** and the shortest accepted string.
- Test a string that has the pattern and then one more symbol. “Ends with” must leave the accepting state, “contains” must stay.
- For “or” with two patterns, both patterns are followed at the same time, not one after the other.
