---
title: Multiplexers
short: MUX
desc: 2×1 to 16×1 multiplexers, bigger ones from smaller ones, and building any function with a MUX
lead: Many inputs, one output. The select lines hold a number, and the input with that number goes to the output.
keys: mux data selector select lines 4x1 8x1 16x1 implement function implementation table
---
## What a multiplexer is {#what} | Multiplexer note
A **multiplexer (MUX)** is a combinational circuit with $2^n$ data inputs, $n$ select lines and **one** output. It is also called a **data selector**. Think of a rotary switch: the select lines turn the knob.

| MUX | Data inputs | Select lines | Output |
|---|---|---|---|
| 2 × 1 | $I_0,I_1$ | $S$ | 1 |
| 4 × 1 | $I_0$ to $I_3$ | $S_1,S_0$ | 1 |
| 8 × 1 | $I_0$ to $I_7$ | $S_2,S_1,S_0$ | 1 |
| 16 × 1 | $I_0$ to $I_{15}$ | $S_3$ to $S_0$ | 1 |

## 4 × 1 multiplexer {#four-to-one} | Multiplexer note
:::cols 2
:::div
| S₁ | S₀ | Y |
|---|---|---|
| 0 | 0 | I₀ |
| 0 | 1 | I₁ |
| 1 | 0 | I₂ |
| 1 | 1 | I₃ |
:::
:::div
```circuit
in I0 I1=1 I2 I3=1 S1 S0=1
Y = MUX2 I0 I1 I2 I3 S1 S0 "4 × 1|MUX" @ 1 2
out Y
```
:::
:::

$$ Y=S_1'S_0'I_0+S_1'S_0I_1+S_1S_0'I_2+S_1S_0I_3 $$

Each term is **one minterm of the selects AND one data input**. Only one minterm can be 1, so only one data input gets through.

```circuit
in I0 I1=1 I2 I3=1 S1 S0=1
n1 = NOT S1 @ 1 22
n0 = NOT S0 @ 1 28
a = AND I0 n1 n0 @ 2 0
b = AND I1 n1 S0 @ 2 9
c = AND I2 S1 n0 @ 2 18
d = AND I3 S1 S0 @ 2 27
Y = OR a b c d @ 3 13
out Y
check Y : S1'S0'I0+S1'S0I1+S1S0'I2+S1S0I3
label n1 "S₁′"
label n0 "S₀′"
gap 10 2
cap Inside a 4 × 1 MUX: 2 NOT, 4 AND, 1 OR. With $S_1S_0=01$ only the second AND gate is open, so $Y=I_1$.
```

## Bigger MUX from smaller ones {#bigger} | Multiplexer note
**The low select bits go to every first-stage MUX. The top select bit picks between their outputs.**

```circuit
in I0 I1 I2 I3=1 I4 I5 I6=1 I7 S1=1 S0 S2=1
a = MUX2 I0 I1 I2 I3 S1 S0 "4 × 1|MUX" @ 1 0
b = MUX2 I4 I5 I6 I7 S1 S0 "4 × 1|MUX" @ 1 26
Y = MUX1 a b S2 "2 × 1|MUX" @ 2 17
out Y
gap 6 2
cap 8 × 1 MUX from two 4 × 1 and one 2 × 1. $S_2S_1S_0=110$ picks $I_6$: the lower MUX offers $I_6$, and $S_2=1$ takes the lower MUX.
```

16 × 1 works the same way: two 8 × 1 share $S_2,S_1,S_0$ and a 2 × 1 is driven by $S_3$.

```fig boxes cap="16 × 1 MUX from two 8 × 1 and one 2 × 1"
size 560 230
a "8 × 1|MUX" 150 16 110 84
b "8 × 1|MUX" 150 130 110 84
c "2 × 1|MUX" 370 74 100 80
i "I₀ to I₇" 20 46 80 24 none
j "I₈ to I₁₅" 20 160 80 24 none
y "Y" 520 102 24 24 none
i -> a
j -> b
a -> c : 0 | side y2=-20
b -> c : 1 | side y2=20
c -> y
text 205 118 "S₂ S₁ S₀ to both"
text 420 176 "S₃"
```

$$ \text{number of } 4\times1 \text{ needed for } 16\times1 = \tfrac{16}{4}+\tfrac{4}{4}=5 $$

## A function with a MUX {#functions} | MUX example
A MUX output is $\sum(\text{select minterm})\cdot I$. So put some variables on the selects, and feed each input with whatever is left.

```flow
Choose the select variables. The question often fixes them
Make one row for each select code
In each row write the minterms of F that have that code
Write F for that row using only the leftover variables: 0, 1, a variable, its complement, or a small gate
```

**Example.** $F(A,B,C,D)=\sum(0,1,3,4,8,9,15)$ with an 8 × 1 MUX. Selects are $B,C,D$, so $A$ is left over.

| B C D | A = 0 row | A = 1 row | Input |
|---|---|---|---|
| 000 | **0** ✓ | **8** ✓ | $I_0=1$ |
| 001 | **1** ✓ | **9** ✓ | $I_1=1$ |
| 010 | 2 | 10 | $I_2=0$ |
| 011 | **3** ✓ | 11 | $I_3=A'$ |
| 100 | **4** ✓ | 12 | $I_4=A'$ |
| 101 | 5 | 13 | $I_5=0$ |
| 110 | 6 | 14 | $I_6=0$ |
| 111 | 7 | **15** ✓ | $I_7=A$ |

Both ticked → 1. None → 0. Only the $A=0$ side → $A'$. Only the $A=1$ side → $A$.

```circuit
in A@3 B@28 C@32=1 D@36=1
n = NOT A @ 1 10
F = MUX3 1 1 0 n n 0 0 A B C D "8 × 1|MUX" @ 2 0
out F
check F : 0,1,3,4,8,9,15
label n "A′"
gap 6 2
cap $BCD=011$ picks $I_3=A'$. Switch A and F flips with it.
```

## Same function, four ways {#four-ways} | MUX circuits note
$F(A,B,C,D)=\sum m(1,3,4,11,12,13,14,15)$. A bigger MUX needs less extra logic.

### 16 × 1: tie the inputs
All four variables are selects. Connect $I_1,I_3,I_4,I_{11},I_{12},I_{13},I_{14},I_{15}$ to **1** and the rest to **0**. Nothing else is needed.

### 8 × 1 with A, B, C as selects
D is left over. Each row has two minterms: the even one is $D=0$, the odd one is $D=1$.

| ABC | 000 | 001 | 010 | 011 | 100 | 101 | 110 | 111 |
|---|---|---|---|---|---|---|---|---|
| Minterms | 0, **1** | 2, **3** | **4**, 5 | 6, 7 | 8, 9 | 10, **11** | **12**, **13** | **14**, **15** |
| Input | $D$ | $D$ | $D'$ | 0 | 0 | $D$ | 1 | 1 |

```circuit
in D@3=1 A@28 B@32 C@36
n = NOT D @ 1 7
F = MUX3 D D n 0 0 D 1 1 A B C "8 × 1|MUX" @ 2 0
out F
check F : 1,3,4,11,12,13,14,15
label n "D′"
gap 6 2
```

### 4 × 1 with A, B as selects
C and D are left over, so each input is a small function of C and D.

| AB | Minterms in the row (CD = 00, 01, 10, 11) | Input |
|---|---|---|
| 00 | 0, **1**, 2, **3** | $I_0=D$ |
| 01 | **4**, 5, 6, 7 | $I_1=C'D'$ |
| 10 | 8, 9, 10, **11** | $I_2=CD$ |
| 11 | **12**, **13**, **14**, **15** | $I_3=1$ |

```circuit
in C@6 D@2=1 A@27 B@31
i1 = NOR C D @ 1 5
i2 = AND C D @ 1 13
F = MUX2 D i1 i2 1 A B "4 × 1|MUX" @ 2 1
out F
check F : 1,3,4,11,12,13,14,15
label i1 "C′D′"
label i2 "CD"
gap 6 2
```

### 4 × 1 with C, D as selects
Now A and B are left over, and the minterms in a row are 4 apart.

| CD | Minterms in the row (AB = 00, 01, 10, 11) | Input |
|---|---|---|
| 00 | 0, **4**, 8, **12** | $I_0=B$ |
| 01 | **1**, 5, 9, **13** | $I_1=A'B'+AB=A\odot B$ |
| 10 | 2, 6, 10, **14** | $I_2=AB$ |
| 11 | **3**, 7, **11**, **15** | $I_3=A+B'$ |

```circuit
in A@6=1 B@2=1 C@33 D@37
i1 = XNOR A B @ 1 5
i2 = AND A B @ 1 13
nb = NOT B @ 1 21
i3 = OR A nb @ 2 21
F = MUX2 B i1 i2 i3 C D "4 × 1|MUX" @ 3 5
out F
check F : 1,3,4,11,12,13,14,15
label i1 "A⊙B"
label i2 "AB"
label i3 "A+B′"
gap 6 2
```

## Try your own {#try} | Practice
Tap minterms, choose the select variables, and compare with your working.

```sim muxf m=1,3,4,5,9,10,11,12,14 s=AB
```

Past papers used three different select sets: [[solved-fall-26#1b|A, B with a 4 × 1]], [[solved-spring-26#1c|A, B, D with an 8 × 1]] and [[solved-fall-25#1b|A, B with C, D as inputs]].

:::bn
MUX হলো একটা switch। Select line-এ যে number দাও, সেই number-এর input টাই output-এ যায়।

Function বানানোর নিয়ম: কিছু variable select-এ দাও, বাকিগুলো **leftover**। প্রতিটা select code-এর জন্য দেখো ওই row-এর কোন minterm গুলোতে F = 1। সবগুলোতে 1 হলে input-এ **1**, কোনোটাতেই না হলে **0**, আর কিছু কিছুতে হলে leftover variable দিয়ে ছোট function লেখো।

মনে রেখো: select যদি A, B হয় তাহলে এক row-তে পরপর 4টা minterm থাকে। কিন্তু select যদি C, D হয় তাহলে minterm গুলো 4 করে দূরে দূরে থাকে (0, 4, 8, 12)।
:::

:::tip In the exam
Always draw the implementation table, label the MUX pins ($I_0$ at the top, the most significant select first), and write the simplified input beside each pin.
:::
