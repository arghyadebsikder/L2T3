---
title: Shift registers
short: Registers
desc: SISO, SIPO, PISO and PIPO registers with their tables, bidirectional and universal registers, ring and Johnson counters
lead: One flip-flop stores one bit. Put four in a row, output to input, and the bits walk one step along the row at every clock pulse.
keys: siso sipo piso pipo serial parallel universal bidirectional ring johnson twisted ring shift load
---
## What a shift register is {#what} | 2–4
A **register** is a group of flip-flops that stores a binary word, one bit in each. In a **shift register** the output of each D flip-flop feeds the next one and all share one clock, so every pulse moves the data by one place.

Data can go in and come out **serially** (one bit per pulse) or in **parallel** (all bits at once). That gives four types.

```fig regtypes
```

| Type | In | Out | Pulses for 4 bits | Main use |
|---|---|---|---|---|
| SISO | serial | serial | 4 to fill, 3 more to read | time delay |
| SIPO | serial | parallel | 4 | serial to parallel converter (receiver) |
| PISO | parallel | serial | 1 to load, 3 more to read | parallel to serial converter (sender) |
| PIPO | parallel | parallel | 1 | temporary storage |

## SISO: serial in, serial out {#siso} | 5–9, 14
Data enters at the left ($D_3$) and moves right. The serial output is $Q_0$.

```circuit
in D@4=1 CLK@17
Q3 = DN D CLK "FF3" @ 1 2
Q2 = DN Q3 CLK "FF2" @ 2 2
Q1 = DN Q2 CLK "FF1" @ 3 2
Q0 = DN Q1 CLK "FF0" @ 4 2
clk CLK
name D "In"
out Q3^ Q2^ Q1^ Q0
name Q0 "Q₀ out"
read Q3 Q2 Q1 Q0
trace Q3 Q2 Q1 Q0 : D=1 1000 | D=0 0100 | D=1 1010 | D=1 1101 | D=0 0110 | 0011 | 0001
cap Set In, then give a clock pulse. Try the word 1101 with its last bit first: 1, 0, 1, 1.
```

**Storing 1101, LSB first** (the slide’s example). The bits go in as 1, 0, 1, 1.

| Pulse | In | Q₃ | Q₂ | Q₁ | Q₀ | |
|---|---|---|---|---|---|---|
| 0 | – | 0 | 0 | 0 | 0 | cleared |
| 1 | 1 | **1** | 0 | 0 | 0 | |
| 2 | 0 | 0 | **1** | 0 | 0 | |
| 3 | 1 | 1 | 0 | **1** | 0 | |
| 4 | 1 | 1 | 1 | 0 | **1** | 1101 is stored |
| 5 | 0 | 0 | 1 | 1 | 0 | reading out |
| 6 | 0 | 0 | 0 | 1 | 1 | |
| 7 | 0 | 0 | 0 | 0 | 1 | last bit is out |

Follow the bold 1: it moves one column to the right at every pulse. For **1111** the four rows are 1000, 1100, 1110, 1111.

```clock
CLK clock 1 2 1 7
In 1 v2.4 ^4.4 v8.4
Q3 = D- In CLK
Q2 = D- Q3 CLK
Q1 = D- Q2 CLK
Q0 = D- Q1 CLK
read Q3 Q2 Q1 Q0
cap Each output is the same picture as the one above it, one clock later. That is why a SISO register makes a **time delay** of $n$ clock periods.
```

## SIPO: serial in, parallel out {#sipo} | 17–19
The same row of flip-flops, but now all four outputs are used. Wait $n$ pulses, then read the whole word at once.

| Pulse | In | Q₃ | Q₂ | Q₁ | Q₀ |
|---|---|---|---|---|---|
| 0 | – | 0 | 0 | 0 | 0 |
| 1 | 1 | 1 | 0 | 0 | 0 |
| 2 | 0 | 0 | 1 | 0 | 0 |
| 3 | 1 | 1 | 0 | 1 | 0 |
| 4 | 1 | **1** | **1** | **0** | **1** |

:::tip Read the question’s direction
Some questions let the data enter at $Q_0$ and move toward $Q_3$. Then the first bit sent ends up in $Q_3$. [[solved-fall-26#2c|Fall 26 Q2(c)]] is like that. The method is the same: shift every column by one place, then write the new bit in the empty place.
:::

## PISO: parallel in, serial out {#piso} | 20–22
Now each flip-flop needs a choice: take the **neighbour’s bit** (shift) or the **parallel bit** (load). A 2 × 1 MUX in front of each D input makes the choice. On the slide the MUX is drawn as two AND gates and an OR gate.

```circuit
in SL@1 D3@8=1 D2@13=1 D1@18 D0@23=1 CLK@32
m3 = MUX1 D3 0 SL "MUX" @ 1 2
Q3 = DN m3 CLK "FF3" @ 2 4
m2 = MUX1 #D2 Q3 #SL "MUX" @ 3 2
Q2 = DN m2 CLK "FF2" @ 4 4
m1 = MUX1 #D1 Q2 #SL "MUX" @ 5 2
Q1 = DN m1 CLK "FF1" @ 6 4
m0 = MUX1 #D0 Q1 #SL "MUX" @ 7 2
Q0 = DN m0 CLK "FF0" @ 8 4
clk CLK
name SL "S/L′"
out Q3^ Q2^ Q1^ Q0^
read Q3 Q2 Q1 Q0
say SL : Shift mode: the word moves right, Q₀ is the serial output
say 1 : Load mode: the next pulse copies D₃D₂D₁D₀
trace Q3 Q2 Q1 Q0 : 1101 | SL=1 0110 | 0011 | 0001 | 0000
gap -1 0
cap First pulse with S/L′ = 0 loads 1101. Then set S/L′ = 1 and pulse again: $Q_0$ sends 1, 0, 1, 1.
```

| Pulse | Mode | Q₃ | Q₂ | Q₁ | Q₀ | Serial out |
|---|---|---|---|---|---|---|
| 1 | load | 1 | 1 | 0 | 1 | **1** |
| 2 | shift | 0 | 1 | 1 | 0 | **0** |
| 3 | shift | 0 | 0 | 1 | 1 | **1** |
| 4 | shift | 0 | 0 | 0 | 1 | **1** |

:::fix
Slide 20 says the Shift/Load line is 0 in **both** modes. The name is $Shift/\overline{Load}$: **0 loads and 1 shifts**. In shift mode the line must be 1, so that AND gates 1, 3 and 5 open and gates 2, 4 and 6 close.
:::

Papers sometimes define the control the other way. In [[solved-spring-26#3a|Spring 26 Q3(a)]], S = 1 loads and S = 0 shifts. Another PISO question is [[solved-fall-25#3a|Fall 25 Q3(a)]].

## PIPO: parallel in, parallel out {#pipo} | 23–25
No connection between the flip-flops at all. One clock edge copies all four inputs.

```circuit
in D3@2=1 D2@14 D1@26=1 CLK@44 D0@38=1
Q3 = DN D3 CLK "FF3" @ 1 0
Q2 = DN D2 CLK "FF2" @ 1 12
Q1 = DN D1 CLK "FF1" @ 1 24
Q0 = DN D0 CLK "FF0" @ 1 36
clk CLK
out Q3 Q2 Q1 Q0
read Q3 Q2 Q1 Q0
trace Q3 Q2 Q1 Q0 : 1011
gap 4 0
```

## Applications {#uses} | 10–11
- **Temporary storage** of data.
- **Data transfer** and simple data manipulation.
- **Time delay:** SISO and PIPO.
- **Serial to parallel:** SIPO, at the receiving end of a line.
- **Parallel to serial:** PISO, at the sending end.
- **Counters:** ring and Johnson counters.

## Bidirectional: left and right {#bidirectional} | 26
Shifting a binary number changes its value:

:::cols
:::ex Shift left = × 2
0011 (3) → 0110 (6)
A 0 enters at the right.
:::
:::ex Shift right = ÷ 2
0110 (6) → 0011 (3)
A 0 enters at the left.
:::
:::

A **bidirectional** register can do both. A control line Right/Left′ opens one of two AND gates in front of each flip-flop: one gate brings the bit from the left neighbour, the other from the right neighbour.

## Universal shift register {#universal} | 27–28
It can hold, shift right, shift left and load in parallel. Each flip-flop has a **4 × 1 MUX** in front of its D input, and all the MUXes share the two mode lines $S_1S_0$.

| S₁ | S₀ | What each D gets | Action |
|---|---|---|---|
| 0 | 0 | its own Q | hold |
| 0 | 1 | Q of the left neighbour | shift right |
| 1 | 0 | Q of the right neighbour | shift left |
| 1 | 1 | the parallel input | load |

```circuit
in L@8 R@13=1 P@18 S1@25 S0@29 CLK@34
m = MUX2 Q L R P S1 S0 "4 × 1|MUX" @ 1 3
Q = DP m CLK "one|stage" @ 2 9
clk CLK
name L "Left"
name R "Right"
name P "Input"
out Q
read Q
first Q
say S1'S0' : 00: hold
say S1'S0 : 01: shift right, take the left neighbour
say S1S0' : 10: shift left, take the right neighbour
say 1 : 11: load the parallel input
trace Q : 0 | S1=1 1 | S1=0 1 | S0=1 0
cap One stage of the universal register. A 4-bit register is four of these side by side.
```

:::fix
Slide 27 says the universal register “shifts only in one direction”. It shifts in **both** directions, as the slide’s own first sentence and its diagram show.
:::

## Ring counter {#ring} | 29–31
Connect the last output back to the first input. The pattern goes round and round.

```circuit
in CLK@19
Q3 = DP Q0 CLK "FF3" @ 1 4
Q2 = DP Q3 CLK "FF2" @ 2 4
Q1 = DP Q2 CLK "FF1" @ 3 4
Q0 = DP Q1 CLK "FF0" @ 4 4
clk CLK
start Q3=1
out Q3^ Q2^ Q1^ Q0^
read Q3 Q2 Q1 Q0
trace Q3 Q2 Q1 Q0 : init 1000 | 0100 | 0010 | 0001 | 1000
cap Start with a single 1 (preset). $n$ flip-flops give **MOD-$n$**: here 4 states.
```

It is **self-decoding**: the position of the 1 tells you the state, so no decoder is needed. The slide starts with two 1s: 1001, 1100, 0110, 0011, and then 1001 again.

## Johnson counter {#johnson} | 32–33
Also called a **twisted ring** counter. The only change: feed back $Q'$ of the last flip-flop instead of $Q$.

```circuit
in CLK@19
Q3 = DP Q0n CLK "FF3" @ 1 4
Q2 = DP Q3 CLK "FF2" @ 2 4
Q1 = DP Q2 CLK "FF1" @ 3 4
Q0 Q0n = DP Q1 CLK "FF0" @ 4 4
clk CLK
out Q3^ Q2^ Q1^ Q0^
read Q3 Q2 Q1 Q0
trace Q3 Q2 Q1 Q0 : init 0000 | 1000 | 1100 | 1110 | 1111 | 0111 | 0011 | 0001 | 0000
cap It fills with 1s from the left, then empties with 0s. $n$ flip-flops give **MOD-$2n$**: here 8 states.
```

| Pulse | Q₃ | Q₂ | Q₁ | Q₀ |
|---|---|---|---|---|
| 0 | 0 | 0 | 0 | 0 |
| 1 | 1 | 0 | 0 | 0 |
| 2 | 1 | 1 | 0 | 0 |
| 3 | 1 | 1 | 1 | 0 |
| 4 | 1 | 1 | 1 | 1 |
| 5 | 0 | 1 | 1 | 1 |
| 6 | 0 | 0 | 1 | 1 |
| 7 | 0 | 0 | 0 | 1 |
| 8 | 0 | 0 | 0 | 0 |

:::fix
In the drawing on slide 33 the feedback wire leaves from the Q side of the last flip-flop. That would make a ring counter. The Johnson counter needs the wire from **Q′**, as the slide’s own table shows.
:::

| | Ring | Johnson | Binary counter |
|---|---|---|---|
| Feedback | $Q$ of the last | $Q'$ of the last | none |
| States with $n$ flip-flops | $n$ | $2n$ | $2^n$ |
| Decoding | none needed | 2-input gates | $n$-input gates |

## Fill in the table yourself {#practice} | Practice
Choose a type, type a word, and pulse the clock. The table is written row by row.

```sim sreg
```

:::bn
Shift register-এর table লেখার সহজ নিয়ম: প্রতিটা pulse-এ আগের row টা **এক ঘর ডানে সরাও**, তারপর বাম পাশের খালি ঘরে নতুন input bit বসাও। ব্যস।

**SIPO**: একটা একটা করে ঢোকে, একসাথে বের হয় (receiver)। **PISO**: একসাথে ঢোকে, একটা একটা করে বের হয় (sender)। নামের প্রথম অংশ সবসময় input, পরের অংশ output।

Ring আর Johnson-এর তফাত শুধু একটা তারে: ring-এ শেষ **Q** ফেরত যায়, Johnson-এ শেষ **Q′** ফেরত যায়।
:::
