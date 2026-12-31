---
title: Turing machines
short: Turing
desc: Tape, head and moves, instantaneous descriptions, and a marking recipe for counting languages
lead: Give a finite control an endless tape that it can read and write in both directions, and it can compute everything a real computer can.
keys: tm turing machine tape head blank transition function church turing thesis 0^n 1^n 2^n marking x y z design turing complete alan turing id
---
## From a stack to a tape {#idea} | Turing machine: 2–13
A PDA can only look at the top of its stack, and what it pops is gone. A **Turing machine** (TM) has a tape instead. The head can read **and write**, and it can move left **and right**, as often as it likes.

```fig tmparts
```

| | Finite automaton | Pushdown automaton | Turing machine |
|---|---|---|---|
| Memory | only the state | state and stack | state and endless tape |
| Head | reads, moves right | reads, moves right | reads and **writes**, moves **both ways** |
| Languages | regular | context-free | everything an algorithm can recognise |
| Example | $a^*b^*$ | $a^nb^n$ | $a^nb^nc^n$ |

:::note Church–Turing thesis
Every algorithm can be carried out by a Turing machine. No stronger model has ever been found. A programming language that can do the same as a Turing machine, like C or Java, is called **Turing-complete**. A TM may be slower than a real computer, but it can compute the same things.
:::

## Formal definition {#definition} | Turing machine: 14–18, Course 2 TM: 4–6
$$ M=(Q,\Sigma,\Gamma,\delta,q_0,B,F) $$

| Symbol | Meaning |
|---|---|
| $Q$ | the states |
| $\Gamma$ | the tape alphabet: everything that may stand on the tape |
| $B$ | the blank. It is in $\Gamma$ but **not** in $\Sigma$. Some slides write # or ␣ |
| $\Sigma$ | the input alphabet, a part of $\Gamma$ without the blank |
| $\delta$ | the transition function |
| $q_0$ | the start state |
| $F$ | the final states |

### One move
$$ \delta(q,X)=(p,Y,D) $$

In state $q$, with X under the head: write Y over it, move the head one cell in direction D (L or R), and go to state $p$. In a diagram the arrow from $q$ to $p$ gets the label $X/Y,D$. If the symbol does not change, we write only $X,D$.

### Start and end
- **Start:** the input stands on the tape, all other cells are blank, and the head is on the first letter.
- **Accept:** the machine reaches a final state.
- **Reject:** there is no move for the symbol under the head, and the state is not final.
- A TM may also run **forever**. Then it does not accept.

### Instantaneous description
Write the tape and put the state **directly before the cell** that is under the head. $X\,q_1\,011$ means: the tape holds $X011$, the state is $q_1$, and the head is on the 0.

## Example 1: 0ⁿ1ⁿ {#anbn} | Turing machine: 19–24
**Idea.** Mark the first 0 with X. Run right to the first 1 and mark it with Y. Run back and repeat. If every 0 finds a 1 and nothing is left over, accept.

```tm T1
start q0
accept q4
grid 165 108
q0 @ 0 1
q1 @ 1 0
q2 @ 2 1
q3 @ 1 1.75
q4 @ 2 1.75
q0 -> q1 : 0/X, R
q1 -> q1 : 0, R ; Y, R | loop=up
q1 -> q2 : 1/Y, L
q2 -> q2 : 0, L ; Y, L | loop=right
q2 -> q0 : X, R
q0 -> q3 : Y, R | side=-1
q3 -> q3 : Y, R | loop=down
q3 -> q4 : B, R
run 0011 0111 001 000111
check 01 10 : w => { const k = w.match(/^(0+)(1+)$/); return !!k && k[1].length === k[2].length }
```

| State | Its job |
|---|---|
| $q_0$ | on the first unmarked 0: mark it. If there is only Y, all 0's are done: go and check |
| $q_1$ | run right over 0's and Y's, find a 1, mark it |
| $q_2$ | run left over 0's and Y's to the last X, step right |
| $q_3$ | only Y's may be left until the blank |
| $q_4$ | accept |

The same machine as a table:

```delta T1 sym=01XYB
```

The tape for the input $0011$ at the important moments:

```tape T1 0011
0 | The head is on the first 0.
1 | The 0 became X. Now look for a 1.
3 | The first 1 became Y, the head turns around.
5 | $q_2$ found the X and stepped right. The next round begins.
8 | The second 1 became Y as well.
10 | $q_0$ sees a Y: no 0 is left. Check the rest.
end | Only Y's until the blank. Accepted.
```

And all IDs:

```ids T1 0011
expect yes
```

:::bn
কৌশলটা জোড়া মেলানোর মতো। একটা 0 কাটলাম (X), তার জোড়া একটা 1 কাটলাম (Y), আবার শুরুতে ফিরে এলাম। যখন আর কোনো 0 নেই, তখন দেখি কাটা হয়নি এমন কোনো 1 রয়ে গেল কি না। না থাকলে accept।
:::

## Example 2: strings that end with 0 {#ends} | Turing machine: 25
Run right to the blank, step back once, and look at the last letter.

```tm T2
start q0
accept q2
grid 165 100
q0 @ 0 0
q1 @ 1 0
q2 @ 2 0
q0 -> q0 : 0, R ; 1, R | loop=up
q0 -> q1 : B, L
q1 -> q2 : 0, R
run 10110 101 0
check 01 9 : w.endsWith('0')
```

This language is regular, so a DFA could do it as well. A Turing machine can do everything a DFA can.

## The marking recipe {#recipe}
All three papers ask for a machine that compares counts. The plan never changes.

```flow
**One round** marks one matching group: so many letters from each block as the ratio says.
**Go right.** A state that looks for the next letter runs over all letters and marks that may stand in between.
**Take several** letters of the same kind with several states, one after the other.
**Go left** over everything to the last X, then one step right. This is $q_0$ again.
**Check.** When $q_0$ sees a mark instead of a fresh letter, run right over the marks. If the blank comes, accept.
```

| Language | One round marks |
|---|---|
| $0^n1^n$ | one 0, one 1 |
| $0^n1^n2^n$ | one 0, one 1, one 2 |
| $x^ny^{2n}z^n$, [[solved-fall-25#3b|Fall 25]] | one x, two y, one z |
| $a^{2p}b^{3p}$, [[solved-fall-26#3b|Fall 26]] | two a, three b |
| $0^n1^{3n}2^{3n}$, [[solved-spring-26#4b|Spring 26]] | one 0, three 1, three 2 |

:::tip Give each block its own mark
Use X for the first block, Y for the second, Z for the third. Then the machine always knows where it is, and a wrong order such as $0\,2\,1$ gets stuck.
:::

## Example 3: 0ⁿ1ⁿ2ⁿ {#three} | Turing machine: 26
This language is [[beyond-context-free#anbncn|not context-free]], so no PDA can do it. The Turing machine only needs one state more than for $0^n1^n$.

```tm T3
start q0
accept q5
grid 165 112
q0 @ 0 0
q1 @ 1 0
q2 @ 2 0
q3 @ 1 1
q4 @ 0 1.75
q5 @ 1 1.75
q0 -> q1 : 0/X, R
q1 -> q1 : 0, R ; Y, R | loop=up
q1 -> q2 : 1/Y, R
q2 -> q2 : 1, R ; Z, R | loop=up
q2 -> q3 : 2/Z, L | c=0
q3 -> q3 : 0, L ; 1, L ; Y, L ; Z, L | loop=right
q3 -> q0 : X, R | c=0
q0 -> q4 : Y, R | c=0 side=-1
q4 -> q4 : Y, R ; Z, R | loop=down
q4 -> q5 : B, R
run 012 001122 0122 00112
check 012 9 : w => { const k = w.match(/^(0+)(1+)(2+)$/); return !!k && k[1].length === k[2].length && k[2].length === k[3].length }
```

```tape T3 001122
0 | Start.
5 | One round: one 0, one 1 and one 2 are marked, and the head turns around.
9 | Back at the last X, one step right. The second round begins.
end | Everything is marked. Accepted.
```

## Test your own machine {#lab}
```sim mlab k=tm
```
