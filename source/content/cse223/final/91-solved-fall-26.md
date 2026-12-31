---
title: Solved Final: Fall 26
short: Fall 26
key: F26
meta: Batch 68 · 40 marks · 2 hours
paper: https://ourdiu.com/questions/2455
desc: Priority encoder, 4-to-1 MUX, DEMUX tree, JK waveform, decade counter, SIPO register, counter types, PAL
---
## 1(a) | 5 marks · CO3 | encoders#any-order Any priority order, encoders#priority Priority encoder
:::ask
An alarm panel receives four active-HIGH alarms ($I_0$–$I_3$) with priority $I_2>I_3>I_1>I_0$. Implement a 4-to-2 priority encoder giving the binary index of the selected input. Construct a compact truth table (X = don’t care), derive output equations and draw the gate circuit. Assume at least one active input.
:::

**Plan:** write one row for each winner, in priority order. Everything above the winner is 0, everything below it is X.

**Step 1. Compact truth table.** The output is the *index* of the winner, not its rank.

| Winner | I₃ | I₂ | I₁ | I₀ | Y₁ | Y₀ |
|---|---|---|---|---|---|---|
| I₂ (first) | X | **1** | X | X | 1 | 0 |
| I₃ | **1** | 0 | X | X | 1 | 1 |
| I₁ | 0 | 0 | **1** | X | 0 | 1 |
| I₀ (last) | 0 | 0 | 0 | **1** | 0 | 0 |

**Step 2. Equations.** Each row is “this input is 1 AND the inputs above it are 0”.

$$ Y_1=I_2+I_2'I_3=I_2+I_3 $$
$$ Y_0=I_2'I_3+I_2'I_3'I_1=I_2'(I_3+I_1) $$

Both use $X+X'Y=X+Y$. K-maps give the same. (0000 cannot happen, so it is a don’t-care.)

:::cols 2
:::div
```kmap
vars I3 I2 I1 I0
of I3+I2
dc 0
expect I3 + I2
cap $Y_1=I_2+I_3$
```
:::
:::div
```kmap
vars I3 I2 I1 I0
of I2'I3+I2'I1
dc 0
expect I2'I3 + I2'I1
cap $Y_0=I_2'I_3+I_2'I_1$
```
:::
:::

**Step 3. Circuit.**

```circuit
in I3=1 I2 I1=1 I0
Y1 = OR I3 I2 @ 3 1
n = NOT I2 @ 1 7
o = OR I3 I1 @ 1 14
Y0 = AND n o @ 3 11
out Y1 Y0
check Y1 : I2+I3
check Y0 : I2'(I3+I1)
label n "I₂′"
gap 7 2
cap $I_3$ and $I_1$ are both on. $I_3$ has higher priority, so the output is 11. $I_0$ is not connected: if only $I_0$ is on, the output is 00.
```

:::ans Answer
$Y_1=I_2+I_3$ and $Y_0=I_2'(I_3+I_1)$. The circuit needs two OR gates, one NOT gate and one AND gate.
:::

**Check:** all four alarms on → $I_2$ wins: $Y_1=1$, $Y_0=0\cdot(\dots)=0$ → 10 ✓. Only $I_1$ on: $Y_1=0$, $Y_0=1\cdot1=1$ → 01 ✓

:::bn
এখানে ফাঁদ হলো priority-র ক্রম আর index এক জিনিস না। $I_2$ সবার আগে, কিন্তু output হবে তার **index 2 = 10**, তার rank না।

Row লেখার নিয়ম: যে জিতেছে সে **1**, তার উপরের গুলো **0**, নিচের গুলো **X**। তারপর প্রতিটা output bit-এর জন্য যেসব row-তে 1 আছে সেগুলো OR করো।
:::

## 1(b) | 5 marks · CO3 | multiplexers#functions A function with a MUX, multiplexers#four-ways Same function four ways
:::ask
Implement $F(A,B,C,D)=\sum m(1,3,4,5,9,10,11,12,14)$ using a 4-to-1 MUX. Use A and B as select lines (A is MSB; minterm order ABCD). Determine the four data inputs and draw the implementation.
:::

**Plan:** A and B are selects, so C and D are left over. Each value of AB owns four minterms in a row.

**Step 1. Implementation table.** Bold = the minterm is in F.

| AB | CD = 00 | 01 | 10 | 11 | Data input |
|---|---|---|---|---|---|
| 00 | 0 | **1** | 2 | **3** | $I_0=D$ |
| 01 | **4** | **5** | 6 | 7 | $I_1=C'$ |
| 10 | 8 | **9** | **10** | **11** | $I_2=C+D$ |
| 11 | **12** | 13 | **14** | 15 | $I_3=D'$ |

**Step 2. Why each input is that.**

- Row 00: F = 1 when CD is 01 or 11, that is whenever $D=1$.
- Row 01: F = 1 when CD is 00 or 01, that is whenever $C=0$.
- Row 10: F = 0 only when CD is 00, so it is OR: $C+D$.
- Row 11: F = 1 when CD is 00 or 10, that is whenever $D=0$.

**Step 3. Circuit.**

```circuit
in D@2 C@12=1 A@30=1 B@34
nc = NOT C @ 1 10
o = OR C D @ 1 16
nd = NOT D @ 1 23
F = MUX2 D nc o nd A B "4 × 1|MUX" @ 2 4
out F
check F : 1,3,4,5,9,10,11,12,14
label nc "C′"
label o "C+D"
label nd "D′"
gap 7 2
cap $ABCD=1010$ is minterm 10. $AB=10$ picks $I_2=C+D=1$, so F = 1.
```

:::ans Answer
$I_0=D,\quad I_1=C',\quad I_2=C+D,\quad I_3=D'$, with A on $S_1$ and B on $S_0$.
:::

**Check:** expand it back. $A'B'D+A'BC'+AB'(C+D)+ABD'$ gives minterms $(1,3)+(4,5)+(9,10,11)+(12,14)$ ✓

:::bn
Select A, B হলে প্রতিটা row-তে পরপর 4টা minterm থাকে: 0–3, 4–7, 8–11, 12–15। প্রতিটা row-তে শুধু দেখো F কখন 1, আর সেটা C, D দিয়ে লেখো।

ছোট check: row-তে 2টা 1 থাকলে input একটা variable (C, D বা তাদের complement) অথবা XOR/XNOR, 3টা থাকলে OR, 1টা থাকলে AND।
:::

## 1(c) | 5 marks · CO3 | demultiplexers#bigger Bigger DEMUX from smaller ones
:::ask
Construct a 1-to-4 DEMUX using only 1-to-2 DEMUX blocks. Label the data and select lines and outputs. Determine the output pattern for $D=1,\ S_1S_0=10$ and for $D=0,\ S_1S_0=01$.
:::

**Step 1. How many blocks?** Four outputs need two 1-to-2 blocks at the end, and one more in front to feed them: **three blocks**.

**Step 2. Which select goes where?** The top bit $S_1$ picks the half (first block). The low bit $S_0$ goes to both second-stage blocks.

```circuit
in D=1 S1=1 S0
u v = DMX1 D S1 "1-to-2|(1)" @ 1 5
Y0 Y1 = DMX1 u S0 "1-to-2|(2)" @ 2 0
Y2 Y3 = DMX1 v S0 "1-to-2|(3)" @ 2 14
out Y0 Y1 Y2 Y3
check Y0 : DS1'S0'
check Y1 : DS1'S0
check Y2 : DS1S0'
check Y3 : DS1S0
gap 6 2
```

**Step 3. Equations and table.**

$$ Y_0=S_1'S_0'D \qquad Y_1=S_1'S_0D \qquad Y_2=S_1S_0'D \qquad Y_3=S_1S_0D $$

| D | S₁ | S₀ | Y₃ | Y₂ | Y₁ | Y₀ | |
|---|---|---|---|---|---|---|---|
| **1** | **1** | **0** | 0 | **1** | 0 | 0 | data goes to $Y_2$ |
| **0** | **0** | **1** | 0 | 0 | 0 | 0 | $Y_1$ is chosen, but the data is 0 |

:::ans Answer
$D=1,S_1S_0=10$: $Y_3Y_2Y_1Y_0=\mathbf{0100}$. $D=0,S_1S_0=01$: $Y_3Y_2Y_1Y_0=\mathbf{0000}$.
:::

:::bn
দ্বিতীয় অংশটা একটা ফাঁদ। S₁S₀ = 01 মানে Y₁ select হয়েছে ঠিকই, কিন্তু data নিজেই 0, তাই Y₁-ও 0। D = 0 হলে DEMUX-এর সব output সবসময় 0।
:::

## 2(a) | 5 marks · CO4 | flip-flops#jk JK flip-flop, flip-flops#practice Draw your own waveform
:::ask
Apply the JK truth table to draw $Q$ and $Q'$ for the positive-edge-triggered flip-flop below (initial $Q=0$).

```clock
CLK clock 1 2 .8 6
J 1 v2.1 ^4.1 v8.1
K 0 ^4.1 v10.1
Q = JK+ J K CLK : 0
hide Q
blank
end 12.4
```
:::

**Plan:** only the six rising edges matter. At each one, read J and K just before the edge.

| Edge | J | K | Rule | Q before | Q after |
|---|---|---|---|---|---|
| 1 | 1 | 0 | set | 0 | **1** |
| 2 | 0 | 0 | no change | 1 | **1** |
| 3 | 1 | 1 | toggle | 1 | **0** |
| 4 | 1 | 1 | toggle | 0 | **1** |
| 5 | 0 | 1 | reset | 1 | **0** |
| 6 | 0 | 0 | no change | 0 | **0** |

```clock
CLK clock 1 2 .8 6
J 1 v2.1 ^4.1 v8.1
K 0 ^4.1 v10.1
Q = JK+ J K CLK : 0
Q' = not Q
end 12.4
expect Q 110100
```

:::ans Answer
Q = 0 at the start, then 1, 1, 0, 1, 0, 0 after edges 1 to 6. $Q'$ is the exact opposite at every moment.
:::

:::bn
J আর K edge-এর মাঝখানে বদলেছে (2-এর পরে, 4-এর পরে…), কিন্তু Q সেখানে বদলায়নি। Q বদলায় শুধু dotted line-এর উপর। Edge 3 আর 4-এ J = K = 1, তাই দুবারই toggle: 1 → 0 → 1।
:::

## 2(b) | 5 marks · CO4 | counters#what Modulus and number of flip-flops, counters#mod-n MOD-N counters
:::ask
A digital system is designed to count seconds from 0 to 9 and automatically restart from 0. Analyze the given counting requirements to identify the appropriate counter type and determine the minimum number of flip-flops required. Construct the block diagram of the counter.
:::

**Step 1. Counter type.** It goes 0, 1, …, 9 and back to 0. That is **10 states**, counting **up**. So it is a **MOD-10 up counter**, also called a **decade counter** or **BCD counter**.

**Step 2. Number of flip-flops.** Find the smallest $n$ with $2^n\ge10$.

$$ 2^3=8<10 \qquad 2^4=16\ge10 \qquad\Rightarrow\qquad n=4 $$

Four flip-flops can make 16 states. We use 0000 to 1001 and skip the other six.

**Step 3. Block diagram.** The clock must give one pulse per second (1 Hz).

```fig boxes
size 640 176
c "1 Hz|clock" 0 34 90 56
f "MOD-10 counter|4 flip-flops" 150 22 170 80 acc
d "BCD to|7-segment decoder" 400 22 150 80
s "0–9" 600 40 40 44 none
r "Detect 1010|(NAND)" 160 132 150 44
c -> f : CLK
f -> d : Q₃Q₂Q₁Q₀
d -> s
f -> r | off=40
r -> f : clear | off=-50
```

**Step 4. The counter itself.** All four JK flip-flops toggle ($J=K=1$) and each clocks the next one. When the count reaches 1010 (ten), $Q_3$ and $Q_1$ are both 1, the NAND output becomes 0, and every flip-flop is cleared.

```circuit
in CLK@21
Q0 = JKNC 1 CLK 1 c "FF0" @ 1 6
Q1 = JKNC 1 Q0 1 c "FF1" @ 2 6
Q2 = JKNC 1 Q1 1 c "FF2" @ 3 6
Q3 = JKNC 1 Q2 1 c "FF3" @ 4 6
c = NAND #Q3 #Q1 @ 1 26
clk CLK
out Q0^ Q1^ Q2^ Q3^
read Q3 Q2 Q1 Q0
dec
gap 1 0
trace Q3 Q2 Q1 Q0 : init 0000 | 0001 | 0010 | 0011 | 0100 | 0101 | 0110 | 0111 | 1000 | 1001 | 0000 | 0001
cap Press Play: it counts the seconds 0 to 9 and restarts.
```

:::ans Answer
A **MOD-10 (decade, BCD) up counter** with a minimum of **4 flip-flops**. State 1010 lasts only for the few nanoseconds the reset needs, so the display never shows ten.
:::

:::more The synchronous version (no short 1010 state)
Design it with the excitation table. With JK flip-flops the result is

$$ J_0=K_0=1 \qquad J_1=Q_3'Q_0,\ K_1=Q_0 $$
$$ J_2=K_2=Q_1Q_0 \qquad J_3=Q_2Q_1Q_0,\ K_3=Q_0 $$

```circuit
in CLK@25
Q0 = JKN 1 CLK 1 "FF0" @ 1 6
j1 = AND #Q3n Q0 @ 2 2
Q1 = JKN j1 CLK Q0 "FF1" @ 3 6
g = AND Q1 #Q0 @ 4 2
Q2 = JKN g CLK g "FF2" @ 5 6
h = AND Q2 #Q1 #Q0 @ 6 1
Q3 Q3n = JKN h CLK #Q0 "FF3" @ 7 6
clk CLK
out Q0^ Q1^ Q2^ Q3^
read Q3 Q2 Q1 Q0
dec
gap -1 0
trace Q3 Q2 Q1 Q0 : init 0000 | 0001 | 0010 | 0011 | 0100 | 0101 | 0110 | 0111 | 1000 | 1001 | 0000
```
:::

:::bn
“0 থেকে 9” মানে 9টা না, **10টা state** (0-ও একটা)। তাই MOD-10। 3টা flip-flop-এ মাত্র 8টা state হয়, কম পড়ে; তাই 4টা লাগবে।

Counter আসলে 1010 পর্যন্ত যায়, কিন্তু ওই মুহূর্তেই NAND gate তাকে 0000-তে ফিরিয়ে দেয়।
:::

## 2(c) | 5 marks · CO4 | shift-registers#sipo SIPO register, shift-registers#practice Table trainer
:::ask
A sensor sends bits 1, 0, 1, 1 in order. Illustrate a 4-bit SIPO using D flip-flop blocks and tabulate $Q_3Q_2Q_1Q_0$ after each rising edge. Initially all stages are 0; serial input enters $Q_0$ and shifts toward $Q_3$.
:::

**Plan:** SIPO = serial in, parallel out. Here the data enters at FF0, so $D_0=$ input, $D_1=Q_0$, $D_2=Q_1$, $D_3=Q_2$, with one common clock.

```circuit
in D@4=1 CLK@17
Q0 = DP D CLK "FF0" @ 1 2
Q1 = DP Q0 CLK "FF1" @ 2 2
Q2 = DP Q1 CLK "FF2" @ 3 2
Q3 = DP Q2 CLK "FF3" @ 4 2
clk CLK
name D "In"
out Q0^ Q1^ Q2^ Q3^
read Q3 Q2 Q1 Q0
trace Q3 Q2 Q1 Q0 : D=1 0001 | D=0 0010 | D=1 0101 | D=1 1011
cap Set In to 1, 0, 1, 1 and give a clock pulse after each. The four lamps are the parallel outputs.
```

**Table.** At each rising edge every bit moves from $Q_0$ toward $Q_3$, and the new bit fills $Q_0$.

| Edge | Bit in | Q₃ | Q₂ | Q₁ | Q₀ |
|---|---|---|---|---|---|
| start | – | 0 | 0 | 0 | 0 |
| 1 | 1 | 0 | 0 | 0 | **1** |
| 2 | 0 | 0 | 0 | **1** | 0 |
| 3 | 1 | 0 | **1** | 0 | 1 |
| 4 | 1 | **1** | 0 | 1 | 1 |

:::ans Answer
$Q_3Q_2Q_1Q_0$ = 0001, 0010, 0101, **1011**. After four edges the whole word can be read at once, and the first bit sent is in $Q_3$.
:::

:::bn
Bold 1 টা দেখো: প্রতি edge-এ এক ঘর করে বামে যাচ্ছে (Q₀ → Q₃)। ঢোকার ক্রম ছিল 1, 0, 1, 1 আর শেষে Q₃Q₂Q₁Q₀ = 1011, অর্থাৎ একই ক্রম। প্রথমে যে ঢুকেছে সে সবচেয়ে দূরে (Q₃-এ) পৌঁছেছে।
:::

## 2(d) | 5 marks · CO4 | counters#compare Synchronous or asynchronous
:::ask
An electronics company is developing two digital counting systems. The first system is designed for a high-speed industrial production line, where all flip-flops must change their states simultaneously in response to a common clock signal. The second system is designed for a simple digital event counter, where each flip-flop changes its state based on the output of the preceding flip-flop.
As a digital system designer, identify the two types of counters used in these systems. Compare their working principles, clock connections, propagation delays, and advantages or disadvantages. Justify which counter is more suitable for high-speed applications.
:::

**Step 1. Identify.**

- “All flip-flops change simultaneously, common clock” → system 1 is a **synchronous (parallel) counter**.
- “Each flip-flop changes because of the preceding one” → system 2 is an **asynchronous (ripple) counter**.

**Step 2. Compare.**

| | Synchronous (production line) | Asynchronous (event counter) |
|---|---|---|
| Working principle | gates decide which flip-flops toggle: a bit toggles when all lower bits are 1 | every flip-flop is always in toggle mode |
| Clock connection | one clock goes to every flip-flop | the clock goes only to the first; each output clocks the next |
| Propagation delay | $t_{FF}+t_{gate}$, the same for any size | adds up: $n\times t_{FF}$ |
| Advantages | fast, no wrong counts, any sequence possible | simple, few parts, cheap, low power |
| Disadvantages | more gates and wiring, harder to design | slow, short wrong counts (decoding errors) while it ripples |

**Step 3. Justify with numbers.** Take a 4-bit counter with $t_{FF}=20$ ns and $t_{gate}=10$ ns.

$$ f_{max}(\text{ripple})\approx\frac{1}{4\times20\text{ ns}}=12.5\text{ MHz} $$
$$ f_{max}(\text{synchronous})\approx\frac{1}{20+10\text{ ns}}\approx33\text{ MHz} $$

With more bits the ripple counter gets slower, but the synchronous one stays the same.

:::ans Answer
System 1 is a synchronous counter and system 2 is an asynchronous (ripple) counter. For high speed the **synchronous counter** is the right choice: all outputs change together after one flip-flop delay, so the clock can run faster and no false count appears. The ripple counter is fine for the slow event counter because it is simple and cheap.
:::

The delays in Step 3 are example values, chosen to show the idea.

:::bn
প্রশ্নের গল্পে দুইটা সূত্র লুকানো আছে: “**common clock**” মানে synchronous, আর “**preceding flip-flop**-এর output” মানে asynchronous বা ripple।

Ripple-এ খবরটা কানে কানে পাস হয়, তাই শেষ জনের কাছে পৌঁছাতে দেরি হয়। Synchronous-এ সবাই একসাথে মাইকে শোনে। দ্রুত production line-এ তাই synchronous-ই লাগবে।
:::

## 2(e) | 5 marks · CO4 | programmable-logic#pal PAL
:::ask
Implement $F_1(A,B,C)=\sum m(1,3,6,7)$ and $F_2(A,B,C)=\sum m(2,3,4,5)$ using PAL. Derive minimized SOPs and tabulate array connections (two product terms per output).
:::

**Step 1. Minimise each output alone.** (In a PAL, terms cannot be shared.)

:::cols 2
:::div
```kmap
vars A B C
ones 1 3 6 7
expect A'C + AB
cap $F_1=A'C+AB$
```
:::
:::div
```kmap
vars A B C
ones 2 3 4 5
expect A'B + AB'
cap $F_2=A'B+AB'$
```
:::
:::

In the first map, 3 and 7 could also make a group ($BC$), but it is not needed: 3 is already in $A'C$ and 7 is already in $AB$.

**Step 2. Array connections.** 1 = connect the variable, 0 = connect its complement, – = leave open.

```pldtable pal
in A B C
F1 = A'C + AB
F2 = A'B + AB'
```

**Step 3. PAL diagram.** AND array programmable (×), OR array fixed.

```pld pal
in A B=1 C=1
F1 = A'C + AB
F2 = A'B + AB'
check F1 : 1,3,6,7
check F2 : 2,3,4,5
cap $ABC=011$ is minterm 3, which is in both lists, so both outputs are 1.
```

:::ans Answer
$F_1=A'C+AB$ and $F_2=A'B+AB'=A\oplus B$. Four product terms, two for each fixed OR gate.
:::

:::bn
PAL-এ **AND** দিকটা program করা যায়, **OR** দিকটা আগে থেকেই বাঁধা। তাই আগে K-map দিয়ে term কমাতে হয়, যাতে প্রতিটা output-এর জন্য বরাদ্দ 2টা AND gate-এই কাজ হয়ে যায়।
:::
