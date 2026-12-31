---
title: Demultiplexers
short: DEMUX
desc: 1×2, 1×4, 1×8 and 1×16 demultiplexers, building big ones from small ones, and MUX against DEMUX
lead: One input, many outputs. The select lines choose which output receives the data. All the other outputs stay 0.
keys: demux data distributor select lines 1x4 1x8 1x16 mux vs demux decoder
---
## What a demultiplexer is {#what} | 1
A **demultiplexer (DEMUX)** has **one** data input, $n$ select lines and $2^n$ outputs. It sends the data to one chosen output, so it is also called a **data distributor**. It does the reverse of a multiplexer.

```fig boxes cap="A MUX collects many lines onto one wire. A DEMUX at the far end spreads them out again."
size 620 150
a "MUX" 130 20 90 96
b "DEMUX" 400 20 90 96
i "I₀ I₁|I₂ I₃" 30 48 60 40 none
o "Y₀ Y₁|Y₂ Y₃" 530 48 60 40 none
i -> a
a -> b : one wire
b -> o
text 175 138 "S₁ S₀"
text 445 138 "same S₁ S₀"
```

## 1 × 2 and 1 × 4 {#one-to-four} | 2–3
:::cols 2
:::div
**1 × 2**

| S | Y₁ | Y₀ |
|---|---|---|
| 0 | 0 | I |
| 1 | I | 0 |

$$ Y_0=S'I \qquad Y_1=SI $$
:::
:::div
**1 × 4**

| S₁ | S₀ | Y₃ | Y₂ | Y₁ | Y₀ |
|---|---|---|---|---|---|
| 0 | 0 | 0 | 0 | 0 | I |
| 0 | 1 | 0 | 0 | I | 0 |
| 1 | 0 | 0 | I | 0 | 0 |
| 1 | 1 | I | 0 | 0 | 0 |
:::
:::

$$ Y_0=S_1'S_0'I \qquad Y_1=S_1'S_0I \qquad Y_2=S_1S_0'I \qquad Y_3=S_1S_0I $$

```circuit
in I=1 S1=1 S0
n1 = NOT S1 @ 1 5
n0 = NOT S0 @ 1 11
Y0 = AND I n1 n0 @ 2 0
Y1 = AND I n1 S0 @ 2 8
Y2 = AND I S1 n0 @ 2 16
Y3 = AND I S1 S0 @ 2 24
gap 10 2
out Y0 Y1 Y2 Y3
check Y0 : IS1'S0'
check Y1 : IS1'S0
check Y2 : IS1S0'
check Y3 : IS1S0
cap $S_1S_0=10$, so the data goes to $Y_2$. Set I = 0 and every output is 0.
```

:::note It is a decoder with a data pin
This is exactly the 2-to-4 decoder circuit with **I on the enable pin**. So one chip can do both jobs. See [[mid/decoders#two-to-four|the 2-to-4 decoder]].
:::

## 1 × 8 {#one-to-eight} | 4–5
Three select lines, eight AND gates. The output number is the select number.

| S₂S₁S₀ | Output that gets I | Equation |
|---|---|---|
| 000 | Y₀ | $S_2'S_1'S_0'\,I$ |
| 001 | Y₁ | $S_2'S_1'S_0\,I$ |
| 010 | Y₂ | $S_2'S_1S_0'\,I$ |
| 011 | Y₃ | $S_2'S_1S_0\,I$ |
| 100 | Y₄ | $S_2S_1'S_0'\,I$ |
| 101 | Y₅ | $S_2S_1'S_0\,I$ |
| 110 | Y₆ | $S_2S_1S_0'\,I$ |
| 111 | Y₇ | $S_2S_1S_0\,I$ |

```circuit
in I@11=1 S2@27=1 S1@31 S0@35=1
Y0 Y1 Y2 Y3 Y4 Y5 Y6 Y7 = DMX3 I S2 S1 S0 "1 × 8|DEMUX" @ 1 0
out Y0 Y1 Y2 Y3 Y4 Y5 Y6 Y7
check Y5 : IS2S1'S0
check Y7 : IS2S1S0
```

:::fix
Page 5 writes $Y_7=S_0\cdot S_1\cdot S_3\cdot I$. A 1 × 8 DEMUX has no $S_3$. It must be $Y_7=S_2S_1S_0I$, which matches the last row of the slide’s own truth table.
:::

## Bigger DEMUX from smaller ones {#bigger} | 6
**The top select bit goes to the first DEMUX. The low bits go to every second-stage DEMUX.** (It is the mirror image of the MUX tree.)

```circuit
in D=1 S1=1 S0
u v = DMX1 D S1 "1 × 2" @ 1 5
Y0 Y1 = DMX1 u S0 "1 × 2" @ 2 0
Y2 Y3 = DMX1 v S0 "1 × 2" @ 2 14
out Y0 Y1 Y2 Y3
check Y0 : DS1'S0'
check Y1 : DS1'S0
check Y2 : DS1S0'
check Y3 : DS1S0
gap 6 2
cap 1 × 4 from three 1 × 2. $S_1$ chooses the half, $S_0$ chooses the output in that half.
```

The slide builds **1 × 16** this way: one 1 × 2 DEMUX driven by $S_3$, then two 1 × 8 DEMUX that share $S_2,S_1,S_0$.

```fig boxes cap="1 × 16 DEMUX from one 1 × 2 and two 1 × 8"
size 560 230
a "1 × 2|DEMUX" 100 74 100 80
b "1 × 8|DEMUX" 310 16 110 84
c "1 × 8|DEMUX" 310 130 110 84
i "I" 30 102 24 24 none
o "Y₀ to Y₇" 460 46 84 24 none
p "Y₈ to Y₁₅" 460 160 84 24 none
i -> a
a -> b : 0 | side y1=-20
a -> c : 1 | side y1=20
b -> o
c -> p
text 150 176 "S₃"
text 365 118 "S₂ S₁ S₀ to both"
```

Building 1 × 4 from 1 × 2 blocks was asked in [[solved-fall-26#1c|Fall 26 Q1(c)]].

## MUX or DEMUX {#compare} | 1–6
| | Multiplexer | Demultiplexer |
|---|---|---|
| Direction | many to one | one to many |
| Data inputs | $2^n$ | 1 |
| Outputs | 1 | $2^n$ |
| Select lines | $n$ | $n$ |
| Other name | data selector | data distributor |
| Gates | AND gates into one OR | AND gates only |
| Where | sending end | receiving end |

### Where a DEMUX is used
- **Data routing:** send one stream to the right device.
- **Memory address decoding:** switch on one memory chip out of many.
- **Displays:** drive one digit of a multi-digit display at a time.
- **Networking:** split a shared line back into separate channels.

:::bn
DEMUX হলো MUX-এর উল্টো। এখানে data একটাই, কিন্তু যাবে কোন output-এ সেটা ঠিক করে select line। যেটা select হয়নি সেগুলো সবসময় **0**।

খেয়াল করো: D = 0 হলে select যাই হোক, সব output 0। তাই পরীক্ষায় “D = 0, S₁S₀ = 01” দিলে উত্তর 0000, এটা একটা ফাঁদ।
:::
