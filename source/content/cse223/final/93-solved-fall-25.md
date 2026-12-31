---
title: Solved Final: Fall 25
short: Fall 25
key: F25
meta: Batch 66 · 40 marks · 2 hours
paper: https://ourdiu.com/questions/300
desc: Car park up/down counter design, 4-to-1 MUX, SR waveform, latch against flip-flop, PISO register, 4-bit counter, PAL
---
## 1(a) | 10 marks · CO3 | counters#up-down Up and down counters, flip-flops#tables Excitation tables
:::ask
An automated campus parking gate uses three binary sensors and one control signal: **E** entry sensor (1 = vehicle entering detected), **X** exit sensor (1 = vehicle exiting detected), **R** reserve/override button (1 = reserve mode active, 0 = normal), **CLK** system clock (edge triggered). Design a **3-bit bidirectional car occupancy counter** (counts current cars in the lot) with range 0 to 7 and the following control logic:

1. When E = 1 and R = 0, the counter increments by 1 on the next clock.
2. When X = 1, the counter decrements by 1 on the next clock. If both E and X = 1 simultaneously, they cancel and the count does not change.
3. If the count reaches 7 (full), a FULL LED should be ON; further entry attempts (E = 1) while at 7 must not increase the count.
4. If the count is 0 (empty), an EMPTY LED should be ON; further exit attempts (X = 1) while at 0 must not decrease the count.
5. When R = 1 (reserve mode), no new entries are permitted. E must be ignored for incrementing; exits still decrement the count.

Tasks: (a) Build the complete truth table / state-action table covering inputs (E, X, R) and present state ($Q_2Q_1Q_0$) to next state and outputs (FULL, EMPTY). (b) Choose a flip-flop type (D or JK or T) and derive the flip-flop input equations. (c) Draw the logic circuit diagram. Indicate clocking and any necessary gating for the Reserve input.
:::

**Plan:** first turn the story into two commands, **UP** and **DOWN**. Then it is an ordinary 3-bit up/down counter.

### Step 1. What does each input combination mean?
In reserve mode E is ignored, so the counter really sees $E\cdot R'$.

| E | X | R | Action | Reason |
|---|---|---|---|---|
| 0 | 0 | 0 or 1 | **hold** | nobody moves |
| 1 | 0 | 0 | **up** | rule 1 |
| 1 | 0 | 1 | **hold** | rule 5: E is ignored |
| 0 | 1 | 0 or 1 | **down** | rule 2 |
| 1 | 1 | 0 | **hold** | rule 2: they cancel |
| 1 | 1 | 1 | **down** | rule 5: E is ignored, the exit still counts |

### Step 2. State-action table
Three inputs and three state bits give $8\times8=64$ rows. Rows with the same action are the same, so the table folds into three columns and still covers all 64.

| Present $Q_2Q_1Q_0$ | Next if **up** (EXR = 100) | Next if **down** (EXR = 010, 011, 111) | Next if **hold** (EXR = 000, 001, 101, 110) | FULL | EMPTY |
|---|---|---|---|---|---|
| 000 | 001 | **000** (stay) | 000 | 0 | **1** |
| 001 | 010 | 000 | 001 | 0 | 0 |
| 010 | 011 | 001 | 010 | 0 | 0 |
| 011 | 100 | 010 | 011 | 0 | 0 |
| 100 | 101 | 011 | 100 | 0 | 0 |
| 101 | 110 | 100 | 101 | 0 | 0 |
| 110 | 111 | 101 | 110 | 0 | 0 |
| 111 | **111** (stay) | 110 | 111 | **1** | 0 |

### Step 3. Flip-flop choice and equations
Choose **T flip-flops**, because a counter only needs to know *when to toggle*.

**Outputs:**

$$ FULL=Q_2Q_1Q_0 \qquad EMPTY=Q_2'Q_1'Q_0'=(Q_2+Q_1+Q_0)' $$

**Commands** (with the limits built in):

$$ UP=E\,R'\,X'\cdot FULL' $$
$$ DOWN=X\,(E\,R')'\cdot EMPTY' $$

**Toggle conditions.** Counting up, a bit toggles when all lower bits are 1. Counting down, a bit toggles when all lower bits are 0.

$$ T_0=UP+DOWN $$
$$ T_1=UP\cdot Q_0+DOWN\cdot Q_0' $$
$$ T_2=UP\cdot Q_1Q_0+DOWN\cdot Q_1'Q_0' $$

(With D flip-flops the same logic is $D_i=T_i\oplus Q_i$.)

### Step 4. Circuit
**Part A: gating.** The Reserve button blocks E at the very first gate. FULL′ and EMPTY′ come back from part B and stop the count at 7 and at 0.

```circuit
in E@2=1 R@9 X@17 F@25=1 M@31=1
r = NOT R @ 1 8
e = AND E r @ 2 3
xn = NOT X @ 3 9
UP = AND e xn F @ 4 4
en = NOT e @ 3 15
DN = AND X en M @ 4 18
name F "FULL′"
name M "EMPTY′"
name DN "DOWN"
out UP DN
label e "ER′"
check UP : ER'X'F
check DN : X(ER')'M
gap 4 2
```

**Part B: counter and LEDs.** Three T flip-flops on one common clock.

```circuit
in UP@3=1 DN@9 CLK@50
T0 = OR UP DN @ 2 2
a1 = AND UP #Q0 @ 1 13
b1 = AND DN #Q0n @ 1 21
T1 = OR a1 b1 @ 2 17
a2 = AND UP #Q1 #Q0 @ 1 30
b2 = AND DN #Q1n #Q0n @ 1 39
T2 = OR a2 b2 @ 2 34
Q0 Q0n = TP T0 CLK "FF0" @ 3 2
Q1 Q1n = TP T1 CLK "FF1" @ 3 17
Q2 Q2n = TP T2 CLK "FF2" @ 3 34
FULL = AND #Q2 #Q1 #Q0 @ 4 11
EMPTY = NOR #Q2 #Q1 #Q0 @ 4 27
Fn = NOT FULL @ 5 7
Mn = NOT EMPTY @ 5 23
tag Fn Mn
clk CLK
name DN "DOWN"
name Fn "FULL′"
name Mn "EMPTY′"
label T0 "T₀"
label T1 "T₁"
label T2 "T₂"
out Q0 Q1 Q2 FULL EMPTY
read Q2 Q1 Q0
dec
gap 2 1
say UP DN : UP and DOWN never happen together
say UP : UP = 1: the next pulse adds a car
say DN : DOWN = 1: the next pulse removes a car
say 1 : Hold
trace Q2 Q1 Q0 : init 000 | 001 | 010 | 011 | 100 | 101 | 110 | 111 | UP=0 DN=1 110 | 101 | 100 | 011 | 010 | 001 | 000 | DN=0 000
```

:::more Both parts joined: play with the whole car park
```circuit
in E@2 R@8 X@16 CLK@54
r = NOT R @ 1 7
e = AND E r @ 2 3
xn = NOT X @ 2 11
en = NOT e @ 3 19
UP = AND e xn #Fn @ 4 3
DN = AND X en #Mn @ 4 15
gap 3 0
T0 = OR UP DN @ 6 5
a1 = AND UP #Q0 @ 5 14
b1 = AND DN #Q0n @ 5 21
T1 = OR a1 b1 @ 6 18
a2 = AND UP #Q1 #Q0 @ 5 29
b2 = AND DN #Q1n #Q0n @ 5 38
T2 = OR a2 b2 @ 6 34
Q0 Q0n = TP T0 CLK "FF0" @ 7 5
Q1 Q1n = TP T1 CLK "FF1" @ 7 18
Q2 Q2n = TP T2 CLK "FF2" @ 7 34
FULL = AND #Q2 #Q1 #Q0 @ 8 48
EMPTY = NOR #Q2 #Q1 #Q0 @ 8 57
Fn = NOT FULL @ 9 44
Mn = NOT EMPTY @ 9 62
clk CLK
name Fn "FULL′"
name Mn "EMPTY′"
name DN "DOWN"
label e "ER′"
out Q0 Q1 Q2 FULL EMPTY
read Q2 Q1 Q0
dec
say FULL : FULL: no more cars can enter
say EMPTY : EMPTY: nothing can leave
say 1 : Set E, X or R, then give a clock pulse
trace Q2 Q1 Q0 FULL EMPTY : init 00001 | E=1 00100 | 01000 | 01100 | 10000 | 10100 | 11000 | 11110 | 11110 | X=1 11110 | R=1 11000 | E=0 10100 | R=0 10000 | X=0 10000 | E=1 R=1 10000 | R=0 10100
trace Q2 Q1 Q0 FULL EMPTY : init 00001 | X=1 00001 | E=1 00001 | R=1 00001 | R=0 X=0 00100 | X=1 00100 | R=1 00001
cap Try it: E = 1 and pulse seven times to fill the car park. An eighth pulse does nothing. Then set R = 1 and see that E stops working but X still counts down.
```
:::

:::ans Answer
Three T flip-flops, all clocked by CLK, with $T_0=UP+DOWN$, $T_1=UP\cdot Q_0+DOWN\cdot Q_0'$, $T_2=UP\cdot Q_1Q_0+DOWN\cdot Q_1'Q_0'$, where $UP=ER'X'\,FULL'$ and $DOWN=X(ER')'\,EMPTY'$. $FULL=Q_2Q_1Q_0$ and $EMPTY=(Q_2+Q_1+Q_0)'$.
:::

**Check three risky cases:** at 111 with E = 1: FULL′ = 0 → UP = 0 → stays 111 ✓. At 000 with X = 1: EMPTY′ = 0 → DOWN = 0 → stays 000 ✓. With E = X = R = 1 at 101: ER′ = 0 → DOWN = 1 → 100 ✓

:::note One line to add in the exam
Rule 2 (“E and X together cancel”) and rule 5 (“E is ignored in reserve mode”) meet when E = X = R = 1. This solution lets rule 5 win: the entry is not permitted, so only the exit is counted. Write this assumption in your answer.
:::

:::bn
লম্বা গল্প দেখে ভয় পেয়ো না। আসলে দুইটা command বের করাই কাজ: কখন **UP**, কখন **DOWN**। বাকিটা সাধারণ 3-bit up/down counter।

R = 1 হলে E-কে gate-এই আটকে দাও (E·R′), তাহলে ভেতরের counter জানেই না কেউ ঢুকতে চেয়েছিল। FULL′ আর EMPTY′ দিয়ে 7-এর উপরে আর 0-এর নিচে যাওয়া বন্ধ করো।

64 row লিখতে হবে না: যেসব input-এ একই action হয় তাদের এক column-এ রাখলেই table “complete”।
:::

## 1(b) | 5 marks · CO3 | multiplexers#functions A function with a MUX
:::ask
$F(A,B,C,D)=\sum(0,1,4,5,9,10,14,15)$. Implement the following function using a multiplexer, where C, D is input and A, B selector.
:::

**Plan:** two selectors → **4 × 1 MUX**. Each AB code owns four consecutive minterms. Write each row with C and D.

| AB | CD = 00 | 01 | 10 | 11 | Data input |
|---|---|---|---|---|---|
| 00 | **0** | **1** | 2 | 3 | $I_0=C'$ |
| 01 | **4** | **5** | 6 | 7 | $I_1=C'$ |
| 10 | 8 | **9** | **10** | 11 | $I_2=C'D+CD'=C\oplus D$ |
| 11 | 12 | 13 | **14** | **15** | $I_3=C$ |

```circuit
in C@6=1 D@14 A@30=1 B@34
nc = NOT C @ 1 2
x = XOR C D @ 1 12
F = MUX2 nc nc x C A B "4 × 1|MUX" @ 2 4
out F
check F : 0,1,4,5,9,10,14,15
label nc "C′"
label x "C⊕D"
gap 7 2
cap $ABCD=1010$ is minterm 10: $AB=10$ picks $I_2=C\oplus D=1$.
```

:::ans Answer
$I_0=C',\ I_1=C',\ I_2=C\oplus D,\ I_3=C$ with $S_1=A,\ S_0=B$. Extra gates: one NOT and one XOR.
:::

**Check:** $A'B'C'+A'BC'+AB'(C\oplus D)+ABC$ → (0,1) + (4,5) + (9,10) + (14,15) ✓

:::bn
AB = 10 row-তে F = 1 হয়েছে CD = 01 আর 10-এ, অর্থাৎ C আর D **আলাদা** হলে। এটাই XOR। যদি 00 আর 11-এ 1 থাকত, তাহলে XNOR হতো।
:::

## 2(a) | 5 marks · CO4 | flip-flops#sr SR flip-flop, flip-flops#practice Draw your own waveform
:::ask
For the positive edge triggered flip-flop determine the following output timing diagram Q and Q’ with the given state of S, R, and CLK in the figure below. The flip-flop is initially in SET state. Now draw the timing diagram of Q and Q’.

```clock u=38
CLK 0 ^2 v3 ^5 v6 ^8 v9 ^11 v12 ^14 v15
S 0 ^4 v7 ^10 v13
R 0 ^1 v3 ^4 v4.55 ^6 v9 ^12 v13 ^15
Q = SR+ S R CLK : 1
hide Q
blank
end 16
```
:::

**Plan:** Q starts at **1**. Read S and R just before each of the five rising edges.

| Edge | S | R | Rule | Q after |
|---|---|---|---|---|
| start | – | – | given: SET | **1** |
| 1 | 0 | 1 | reset | **0** |
| 2 | 1 | 0 | set | **1** |
| 3 | 0 | 1 | reset | **0** |
| 4 | 1 | 0 | set | **1** |
| 5 | 0 | 0 | no change | **1** |

```clock u=38
CLK 0 ^2 v3 ^5 v6 ^8 v9 ^11 v12 ^14 v15
S 0 ^4 v7 ^10 v13
R 0 ^1 v3 ^4 v4.55 ^6 v9 ^12 v13 ^15
Q = SR+ S R CLK : 1
Q' = not Q
end 16
expect Q 01011
```

:::ans Answer
Q: 1 until edge 1, then 0, 1, 0, 1, 1 after edges 1 to 5. $Q'$ is the opposite: 0, then 1, 0, 1, 0, 0.
:::

**A trap in the figure:** S = R = 1 for a moment when S first rises, and again near the end of both S pulses. None of these moments is a rising edge, so the flip-flop never sees them.

:::bn
প্রশ্নে বলা আছে শুরুতে **SET**, তাই Q শুরু হবে 1 থেকে, 0 থেকে না। অনেকে এখানেই ভুল করে।

R-এর ছোট spike টা (S ওঠার সাথে সাথে) দেখে ভয় পেয়ো না। ওটা দুই edge-এর মাঝখানে, তাই flip-flop ওটা দেখেই না।
:::

## 2(b) | 5 marks · CO4 | flip-flops#latch-vs-ff Latch or flip-flop
:::ask
State the difference between latch and flip-flop.
:::

Both are bistable circuits that store **one bit** and have the outputs $Q$ and $Q'$. The difference is *when* they listen to their inputs.

| Point | Latch | Flip-flop |
|---|---|---|
| Triggering | level triggered | edge triggered |
| Clock | no clock (it may have an enable) | needs a clock |
| When the output changes | any time while it is enabled | only at the clock edge |
| Built from | logic gates | latches plus extra gates |
| Speed | faster, fewer gates | slower, more gates |
| Effect of a glitch on the input | can reach the output | ignored between edges |
| Used in | temporary storage, asynchronous circuits | counters, registers, synchronous circuits |
| Examples | SR latch, D latch | SR, JK, D and T flip-flop |

**See the difference.** Same D and same clock for both:

```clock
CLK clock 1 3 1.5 3
D 0 ^.5 v1.6 ^2 v3 ^4.6 v5 ^6.4 v7.7
latch = D D CLK
flip-flop = D+ D CLK : 0
end 9
```

:::ans Answer
A latch is **level triggered**: while enabled, its output follows the input continuously. A flip-flop is **edge triggered**: its output changes only at a clock edge. So flip-flops are used in synchronous circuits such as counters and registers.
:::

:::bn
সহজ তুলনা: latch হলো খোলা দরজা, যতক্ষণ খোলা থাকে সব ঢুকতে পারে। Flip-flop হলো ক্যামেরার shutter, শুধু click-এর মুহূর্তের ছবি রাখে।
:::

## 3(a) | 5 marks · CO4 | shift-registers#piso PISO register
:::ask
A communication system stores data in a 4-bit word 1110, where all four bits are loaded into the flip-flops simultaneously but need to be transmitted one bit at a time to another device. Based on this requirement, apply your understanding to identify the type of register suitable for this operation explaining the process. Design block diagram and truth table to illustrate how the bits move through the circuit.
:::

**Step 1. Identify.** “Loaded simultaneously” = **parallel in**. “Transmitted one bit at a time” = **serial out**. So it is a **PISO** (parallel-in serial-out) shift register, the parallel-to-serial converter.

**Step 2. How it works.**

- **Load mode** (Shift/Load′ = 0): the next clock pulse copies all four bits into the flip-flops.
- **Shift mode** (Shift/Load′ = 1): every pulse moves each bit one place to the right. The bit at $Q_0$ goes out on the line.

**Step 3. Block diagram.** A 2 × 1 MUX (two AND gates and an OR gate) in front of each D flip-flop chooses between the parallel bit and the neighbour’s bit.

```circuit
in SL@1 D3@8=1 D2@13=1 D1@18=1 D0@23 CLK@32
m3 = MUX1 D3 0 SL "MUX" @ 1 2
Q3 = DP m3 CLK "FF3" @ 2 4
m2 = MUX1 #D2 Q3 #SL "MUX" @ 3 2
Q2 = DP m2 CLK "FF2" @ 4 4
m1 = MUX1 #D1 Q2 #SL "MUX" @ 5 2
Q1 = DP m1 CLK "FF1" @ 6 4
m0 = MUX1 #D0 Q1 #SL "MUX" @ 7 2
Q0 = DP m0 CLK "FF0" @ 8 4
clk CLK
name SL "S/L′"
name Q0 "Out (Q₀)"
out Q3^ Q2^ Q1^ Q0
gap -1 0
say SL : Shift mode
say 1 : Load mode
trace Q3 Q2 Q1 Q0 : 1110 | SL=1 0111 | 0011 | 0001 | 0000
```

**Step 4. Truth table for 1110** ($D_3D_2D_1D_0=1110$).

| Pulse | S/L′ | Q₃ | Q₂ | Q₁ | Q₀ | Bit on the line |
|---|---|---|---|---|---|---|
| start | – | 0 | 0 | 0 | 0 | – |
| 1 | 0 (load) | 1 | 1 | 1 | 0 | **0** |
| 2 | 1 (shift) | 0 | 1 | 1 | 1 | **1** |
| 3 | 1 (shift) | 0 | 0 | 1 | 1 | **1** |
| 4 | 1 (shift) | 0 | 0 | 0 | 1 | **1** |

:::ans Answer
A 4-bit **PISO shift register**. One clock pulse loads 1110, and three more pulses send it out through $Q_0$ as **0, 1, 1, 1** (LSB first). In total 4 clock pulses.
:::

The question does not say which bit goes first. If the MSB must go first, put FF3 at the output end. Then the line carries 1, 1, 1, 0. See [[solved-spring-26#3a|Spring 26 Q3(a)]] for that arrangement.

:::bn
প্রশ্নের দুইটা শব্দই উত্তর বলে দেয়: “simultaneously loaded” = **P**arallel **I**n, “one bit at a time” = **S**erial **O**ut। তাই PISO।

Table-এ দেখো: 1110 pulse প্রতি এক ঘর করে ডানে সরছে, আর বাম দিকে 0 ঢুকছে। Q₀ column উপর থেকে নিচে পড়লেই পাঠানো bit গুলো পাবে: 0, 1, 1, 1।
:::

## 3(b) | 5 marks · CO4 | counters#synchronous Synchronous counter
:::ask
Draw a block diagram of a 4-bit binary synchronous up counter.
:::

**Idea:** all four flip-flops get the **same clock**. A bit must toggle only when **all the lower bits are 1**, so AND gates watch the lower bits.

| Flip-flop | Toggles when | J = K |
|---|---|---|
| FF0 (LSB) | always | 1 |
| FF1 | $Q_0=1$ | $Q_0$ |
| FF2 | $Q_1Q_0=11$ | $Q_0Q_1$ |
| FF3 (MSB) | $Q_2Q_1Q_0=111$ | $Q_0Q_1Q_2$ |

```circuit
in CLK@24
Q0 = JKN 1 CLK 1 "FF0" @ 1 6
Q1 = JKN Q0 CLK Q0 "FF1" @ 2 6
g1 = AND Q0 Q1 @ 3 2
Q2 = JKN g1 CLK g1 "FF2" @ 4 6
g2 = AND g1 Q2 @ 5 2
Q3 = JKN g2 CLK g2 "FF3" @ 6 6
clk CLK
out Q0^ Q1^ Q2^ Q3^
read Q3 Q2 Q1 Q0
dec
trace Q3 Q2 Q1 Q0 : init 0000 | 0001 | 0010 | 0011 | 0100 | 0101 | 0110 | 0111 | 1000 | 1001 | 1010 | 1011 | 1100 | 1101 | 1110 | 1111 | 0000
```

**Sequence:** 0000, 0001, 0010, … 1111, then 0000 again. That is 16 states, so it is **MOD-16**.

:::ans Answer
Four JK (or T) flip-flops with a common clock and $J_0=K_0=1$, $J_1=K_1=Q_0$, $J_2=K_2=Q_0Q_1$, $J_3=K_3=Q_0Q_1Q_2$.
:::

:::bn
ছবি আঁকার সময় তিনটা জিনিস অবশ্যই দেখাবে: (১) CLK একই তার থেকে চারটাতেই গেছে, (২) FF0-এর J = K = 1, (৩) FF2 আর FF3-এর আগে AND gate। CLK-এর তার ভুল করে Q₀ থেকে নিলে ওটা ripple counter হয়ে যাবে।
:::

## 3(c) | 5 marks · CO4 | programmable-logic#pal PAL
:::ask
Implement the following Boolean expression using PAL: $F_1=\sum m(3,5,7)$ and $F_2=\sum m(4,5,7)$.
:::

**Step 1. Truth table** (three variables A, B, C, because the largest minterm is 7).

```truth
vars A B C
idx
F1 := AC+BC
F2 := AB'+AC
```

**Step 2. Minimise each function.**

:::cols 2
:::div
```kmap
vars A B C
ones 3 5 7
expect AC + BC
cap $F_1=AC+BC$
```
:::
:::div
```kmap
vars A B C
ones 4 5 7
expect AB' + AC
cap $F_2=AB'+AC$
```
:::
:::

**Step 3. PAL programming table.** 1 = variable, 0 = its complement, – = not connected.

```pldtable pal
in A B C
F1 = AC + BC
F2 = AB' + AC
```

**Step 4. Logic diagram.** The × marks are the fuses that are kept.

```pld pal
in A=1 B C=1
F1 = AC + BC
F2 = AB' + AC
check F1 : 3,5,7
check F2 : 4,5,7
```

:::ans Answer
$F_1=AC+BC$ and $F_2=AB'+AC$. The PAL uses 4 product terms. $AC$ is made twice, because PAL outputs cannot share a product term.
:::

:::bn
$AC$ দুই function-এই আছে, তবু PAL-এ দুইবার বানাতে হয়, কারণ OR gate-এর তারগুলো আগে থেকে বাঁধা। এটা PLA হলে $AC$ একবার বানালেই চলত, মোট 3টা term লাগত। এই এক লাইন লিখলে PAL আর PLA-র পার্থক্য যে বোঝো সেটা পরিষ্কার হয়।
:::
