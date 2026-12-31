---
title: Encoders
short: Encoders
desc: 4-to-2 and octal-to-binary encoders, why they fail, and the priority encoder in any order
lead: A decoder turns a number into one active line. An encoder does the opposite: it looks at which line is active and writes its number in binary.
keys: priority encoder valid bit octal to binary dont care k-map alarm
---
## What an encoder is {#what} | Encoder note
An **encoder** is a combinational circuit with up to $2^n$ inputs and $n$ outputs. **One** input line is active, and the outputs give the **index** of that line in binary.

```fig boxes cap="Same numbers, opposite direction"
size 500 142
n1 "binary number|10" 0 8 124 48 none
a "Decoder|n → 2ⁿ" 180 6 130 52
l1 "one active line|Y₂" 366 8 130 48 none
l2 "one active line|Y₂" 0 86 124 48 none
b "Encoder|2ⁿ → n" 180 84 130 52 acc
n2 "binary number|10" 366 86 130 48 none
n1 -> a
a -> l1
l2 -> b
b -> n2
```

| Encoder | Inputs | Outputs | Use |
|---|---|---|---|
| 4 to 2 | $Y_3$ to $Y_0$ | $A_1,A_0$ | four switches or alarms |
| 8 to 3 | $Y_7$ to $Y_0$ | $A_2,A_1,A_0$ | octal to binary |
| 10 to 4 | 0 to 9 | 4 bits | decimal keypad to BCD |

## 4-to-2 encoder {#four-to-two} | Encoder note
Only one input is 1 at a time.

| Y₃ | Y₂ | Y₁ | Y₀ | A₁ | A₀ |
|---|---|---|---|---|---|
| 0 | 0 | 0 | **1** | 0 | 0 |
| 0 | 0 | **1** | 0 | 0 | 1 |
| 0 | **1** | 0 | 0 | 1 | 0 |
| **1** | 0 | 0 | 0 | 1 | 1 |

Look down each output column. $A_1$ is 1 for lines 2 and 3. $A_0$ is 1 for lines 1 and 3. So each output is just an OR:

$$ A_1=Y_3+Y_2 \qquad A_0=Y_3+Y_1 $$

```circuit
in Y3 Y2=1 Y1 Y0
A1 = OR Y3 Y2 @ 1 2
A0 = OR Y3 Y1 @ 1 10
out A1 A0
check A1 : Y3+Y2
check A0 : Y3+Y1
gap 8 2
cap $Y_2$ is on, so the output is 10. $Y_0$ is not connected to anything: it gives 00, the same as “nothing pressed”.
```

## Octal to binary encoder {#octal} | Encoder note
Eight lines, three output bits. Use the same rule: **OR together every line whose number has a 1 in that bit.**

| Line on | A₂ | A₁ | A₀ |
|---|---|---|---|
| Y₀ | 0 | 0 | 0 |
| Y₁ | 0 | 0 | 1 |
| Y₂ | 0 | 1 | 0 |
| Y₃ | 0 | 1 | 1 |
| Y₄ | 1 | 0 | 0 |
| Y₅ | 1 | 0 | 1 |
| Y₆ | 1 | 1 | 0 |
| Y₇ | 1 | 1 | 1 |

$$ A_2=Y_7+Y_6+Y_5+Y_4 $$
$$ A_1=Y_7+Y_6+Y_3+Y_2 $$
$$ A_0=Y_7+Y_5+Y_3+Y_1 $$

```circuit
in Y7 Y6 Y5=1 Y4 Y3 Y2 Y1 Y0
A2 = OR Y7 Y6 Y5 Y4 @ 1 2
A1 = OR Y7 Y6 Y3 Y2 @ 1 14
A0 = OR Y7 Y5 Y3 Y1 @ 1 26
out A2 A1 A0
check A2 : Y7+Y6+Y5+Y4
check A1 : Y7+Y6+Y3+Y2
check A0 : Y7+Y5+Y3+Y1
gap 9 2
cap Line 5 is on, so the output is 101. Now also switch on line 2 and see what goes wrong.
```

## What goes wrong {#problems} | Encoder note
:::cols
:::ex Nothing is on
All inputs 0 gives 000.
But $Y_0=1$ also gives 000.
The output cannot tell the two apart.
:::
:::ex Two lines are on
$Y_3=1$ and $Y_6=1$ together:
011 OR 110 = **111**.
The answer is 7, which nobody pressed.
:::
:::

The cure for both is a **priority encoder**: it obeys only the most important active line, and a **valid bit V** says whether any line is on at all.

## Priority encoder {#priority} | Encoder note
Priority here: $Y_3>Y_2>Y_1>Y_0$. If a higher line is on, the lower lines do not matter, so they are written as **X**.

| Y₃ | Y₂ | Y₁ | Y₀ | A₁ | A₀ | V |
|---|---|---|---|---|---|---|
| 0 | 0 | 0 | 0 | X | X | 0 |
| 0 | 0 | 0 | **1** | 0 | 0 | 1 |
| 0 | 0 | **1** | X | 0 | 1 | 1 |
| 0 | **1** | X | X | 1 | 0 | 1 |
| **1** | X | X | X | 1 | 1 | 1 |

These 5 rows stand for all 16 input rows: each X means “both 0 and 1”.

:::cols 2
:::div
```kmap
vars Y3 Y2 Y1 Y0
of Y3+Y2
dc 0
expect Y2 + Y3
cap $A_1=Y_3+Y_2$
```
:::
:::div
```kmap
vars Y3 Y2 Y1 Y0
of Y3+Y2'Y1
dc 0
expect Y3 + Y2'Y1
cap $A_0=Y_3+Y_2'Y_1$
```
:::
:::

$$ A_1=Y_3+Y_2 \qquad A_0=Y_3+Y_2'Y_1 \qquad V=Y_3+Y_2+Y_1+Y_0 $$

```circuit
in Y3 Y2=1 Y1=1 Y0
A1 = OR Y3 Y2 @ 3 1
n = NOT Y2 @ 1 8
t = AND n Y1 @ 2 9
A0 = OR Y3 t @ 3 8
V = OR Y3 Y2 Y1 Y0 @ 3 16
out A1 A0 V
check A1 : Y3+Y2
check A0 : Y3+Y2'Y1
check V : Y3+Y2+Y1+Y0
label n "Y₂′"
gap 6 2
cap Lines 2 and 1 are both on. Line 2 wins: output 10, V = 1.
```

:::bn
সাধারণ encoder ধরে নেয় একসাথে শুধু একটা line on থাকবে। দুইটা on হলে সে দুই number-এর bit গুলো OR করে ফেলে, তাই ভুল উত্তর আসে।

Priority encoder-এ লাইনের গুরুত্ব ঠিক করা থাকে। বড় priority-র line on থাকলে নিচের গুলো কী আছে তা আর দেখা হয় না, তাই table-এ **X** লেখা হয়। আর **V = 0** মানে কোনো line-ই on নেই, তখন A₁A₀ পড়ার দরকার নেই।
:::

## Any priority order {#any-order} | Exam method
The exam usually changes the order. The output is still the **index** of the winning line, so only the X positions move.

```flow
Write the inputs in priority order, highest first
Give each input a row: it is 1, everything above it is 0, everything below it is X
Write its index in binary in the output columns
For each output bit, OR the rows that have a 1. Each row is: this input AND the complements of the inputs above it
Simplify with $X+X'Y=X+Y$
```

Example for $I_2>I_3>I_1>I_0$. The winners are $I_2$, then $I_2'I_3$, then $I_2'I_3'I_1$, then $I_2'I_3'I_1'I_0$.

$$ A_1=I_2+I_2'I_3=I_2+I_3 $$
$$ A_0=I_2'I_3+I_2'I_3'I_1=I_2'(I_3+I_1) $$

Try any order. Tap two inputs to swap them.

```sim prio o=2310
```

Both recent papers asked this with a different order: [[solved-fall-26#1a|Fall 26 Q1(a)]] and [[solved-spring-26#1b|Spring 26 Q1(b)]].

:::tip In the exam
Write four things: the compact table with X, one equation for each output, the circuit, and one line that says what V means (or “at least one input is active”, if the question says so).
:::
