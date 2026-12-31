---
title: Solved Final: Spring 26
short: Spring 26
key: S26
meta: Batch 67 · 40 marks · 2 hours
paper: https://ourdiu.com/questions/1436
desc: Full adder with a decoder, priority encoder, 8-to-1 MUX, SR waveform, counters, PISO, MOD-7 design, JK flip-flop
---
## 1(a) | 5 marks · CO3 | mid/decoders#functions Any function from a decoder
:::ask
In a simple digital processing unit, arithmetic operations are performed using basic combinational building blocks. You are assigned to design a circuit that performs binary addition of two bits along with an input carry. To simplify hardware design, only a 3-to-8 decoder is available in the system. Design a full adder using a decoder.
:::

**Plan:** adding two bits and a carry is a **full adder**. A decoder makes every minterm, so we only OR the right ones.

**Step 1. Truth table.**

```truth
vars A B Cin
idx
S := A^B^Cin
Cout := AB+ACin+BCin
```

**Step 2. Minterm lists.** Read the rows where each output is 1.

$$ S=\sum m(1,2,4,7) \qquad C_{out}=\sum m(3,5,6,7) $$

**Step 3. Circuit.** A, B and $C_{in}$ go to the decoder inputs (A is the MSB). Output $Y_i$ is minterm $m_i$. One OR gate for each output.

```circuit
in A=1 B Cin=1
Y0 Y1 Y2 Y3 Y4 Y5 Y6 Y7 = DEC3 A B Cin "3 to 8|decoder"
S = OR Y1 Y2 Y4 Y7 @ 2 2
Cout = OR Y3 Y5 Y6 Y7 @ 2 14
gap 8 2
out S Cout
check S : A^B^Cin
check Cout : AB+ACin+BCin
cap 1 + 0 + 1: only $Y_5$ is on, so S = 0 and Cout = 1 (binary 10 = 2)
```

:::ans Answer
$S=Y_1+Y_2+Y_4+Y_7$ and $C_{out}=Y_3+Y_5+Y_6+Y_7$, using one 3-to-8 decoder and two 4-input OR gates. ($Y_0$ is not used. If the decoder has an enable pin, tie it to 1.)
:::

:::bn
Decoder-এর প্রতিটা output একটা করে minterm। তাই K-map লাগে না, শুধু truth table দেখে যেখানে S = 1 সেই লাইনগুলো OR করলেই S, আর যেখানে Cₒᵤₜ = 1 সেগুলো OR করলেই Cₒᵤₜ।
:::

## 1(b) | 5 marks · CO3 | encoders#any-order Any priority order
:::ask
The priority levels of four inputs of a 4 to 2 priority encoder are given by $w_0>w_2>w_1>w_3$. Using truth table and logic equations, design the logic circuit for the priority encoder.
:::

**Step 1. Compact truth table.** One row for each winner: 1 for the winner, 0 above it, X below it. $V$ tells whether any input is on.

| Winner | w₃ | w₂ | w₁ | w₀ | y₁ | y₀ | V |
|---|---|---|---|---|---|---|---|
| none | 0 | 0 | 0 | 0 | X | X | 0 |
| w₀ (first) | X | X | X | **1** | 0 | 0 | 1 |
| w₂ | X | **1** | X | 0 | 1 | 0 | 1 |
| w₁ | X | 0 | **1** | 0 | 0 | 1 | 1 |
| w₃ (last) | **1** | 0 | 0 | 0 | 1 | 1 | 1 |

**Step 2. Equations from the rows.**

$$ y_1=w_0'w_2+w_0'w_2'w_1'w_3 $$
$$ y_0=w_0'w_2'w_1+w_0'w_2'w_1'w_3 $$

**Step 3. Simplify with K-maps.** Cell 0 (no input on) is a don’t-care, and it helps a lot here.

:::cols 2
:::div
```kmap
vars w3 w2 w1 w0
of w0'w2+w0'w2'w1'w3
dc 0
expect w2w0' + w1'w0'
cap $y_1=w_0'w_2+w_0'w_1'$
```
:::
:::div
```kmap
vars w3 w2 w1 w0
of w0'w2'w1+w0'w2'w1'w3
dc 0
expect w2'w0'
cap $y_0=w_0'w_2'$
```
:::
:::

$$ y_1=w_0'(w_2+w_1') \qquad y_0=w_0'w_2' \qquad V=w_0+w_1+w_2+w_3 $$

**Step 4. Circuit.**

```circuit
in w3=1 w2 w1=1 w0
n1 = NOT w1 @ 1 9
n2 = NOT w2 @ 1 15
n0 = NOT w0 @ 1 21
o = OR w2 n1 @ 2 5
y1 = AND o n0 @ 3 6
y0 = AND n2 n0 @ 3 15
V = OR w3 w2 w1 w0 @ 3 23
out y1 y0 V
check y1 : w0'(w2+w1')
check y0 : w0'w2'
check V : w0+w1+w2+w3
label n1 "w₁′"
label n2 "w₂′"
label n0 "w₀′"
gap 7 2
cap $w_3$ and $w_1$ are on. $w_1$ has the higher priority, so the output is 01.
```

:::ans Answer
$y_1=w_0'(w_2+w_1')$, $\ y_0=w_0'w_2'$, $\ V=w_0+w_1+w_2+w_3$. The output is valid only when $V=1$.
:::

If you do not use the don’t-care, you get $y_1=w_0'(w_2+w_1'w_3)$ and $y_0=w_0'w_2'(w_1+w_3)$. That is also correct. It only differs when no input is on, and then $V=0$.

**Check:** $w_3$ alone: $y_1=1\cdot(0+1)=1$, $y_0=1\cdot1=1$ → 11 ✓. $w_2$ and $w_1$ on: $y_1=1\cdot(1+0)=1$, $y_0=1\cdot0=0$ → 10 ✓

:::bn
প্রথমে priority অনুযায়ী row সাজাও: w₀, w₂, w₁, w₃। যে জেতে তার **index** output হবে, যেমন w₃ জিতলে 11, যদিও সে সবার শেষে।

Don’t-care (0000) ব্যবহার করলে equation অনেক ছোট হয়, কারণ তখন কোনো input-ই on নেই, V = 0, output কেউ দেখবে না।
:::

## 1(c) | 5 marks · CO3 | multiplexers#functions A function with a MUX, multiplexers#try Practice
:::ask
Apply the Boolean function $F(A,B,C,D)=\sum(1,3,5,7,9,11,12,15)$ with a multiplexer. Assume A, B and D are connected with selection lines.
:::

**Plan:** three select lines → an **8 × 1 MUX**. The leftover variable is **C**, which sits in the middle, so be careful: two minterms with the same $A,B,D$ differ by **2** (the weight of C).

**Step 1. Implementation table.** The select code is $ABD$.

| A B D | C = 0 | C = 1 | Data input |
|---|---|---|---|
| 0 0 0 | 0 | 2 | $I_0=0$ |
| 0 0 1 | **1** | **3** | $I_1=1$ |
| 0 1 0 | 4 | 6 | $I_2=0$ |
| 0 1 1 | **5** | **7** | $I_3=1$ |
| 1 0 0 | 8 | 10 | $I_4=0$ |
| 1 0 1 | **9** | **11** | $I_5=1$ |
| 1 1 0 | **12** | 14 | $I_6=C'$ |
| 1 1 1 | 13 | **15** | $I_7=C$ |

**Step 2. Circuit.** $S_2=A,\ S_1=B,\ S_0=D$.

```circuit
in C@20 A@29=1 B@33=1 D@37
n = NOT C @ 1 14
F = MUX3 0 1 0 1 0 1 n C A B D "8 × 1|MUX" @ 2 0
out F
check F : 1,3,5,7,9,11,12,15
label n "C′"
gap 6 2
cap $A=1,B=1,C=0,D=0$ is minterm 12. The select code 110 picks $I_6=C'=1$.
```

:::ans Answer
8 × 1 MUX with $S_2S_1S_0=ABD$ and data inputs $I_0$ to $I_7$ = $0,\,1,\,0,\,1,\,0,\,1,\,C',\,C$. One NOT gate is needed.
:::

**Check:** $F=A'B'D+A'BD+AB'D+ABD'C'+ABDC$ → (1,3) + (5,7) + (9,11) + 12 + 15 ✓

:::bn
এই প্রশ্নের ফাঁদ হলো select line পরপর না: A, B, **D**। তাই leftover C, আর C-এর weight 2। সেজন্য প্রতিটা row-তে minterm দুটো 2 করে দূরে: (0,2), (1,3), (4,6)… সোজা (0,1), (2,3) ধরে নিলে পুরো উত্তর ভুল হবে।
:::

## 2(a) | 5 marks · CO4 | flip-flops#sr SR flip-flop, latches#waveform Reading a latch waveform
:::ask
For the following input draw the output waveforms $Q$ and $Q'$ for an SR latch. Consider, initially the latch is in reset state.

```clock
CLK 0 ^1.05 v2.05 ^3.05 v4.05 ^5.05 v6.05 ^7.05 v8.05 ^9.05 v10.05
S 0 ^1.85 v4.25 ^6.3
R 0 ^4.25 v6.3
Q = SR+ S R CLK : 0
hide Q
blank
marks a c e g i
end 11
```
:::

**Which rule?** The dotted lines in the paper stand on the **rising** edges a, c, e, g and i. This is the clocked SR flip-flop waveform from Lecture 22 (slide 13), so Q may change only at those five moments.

| Edge | S | R | Rule | Q after |
|---|---|---|---|---|
| a | 0 | 0 | no change (it was reset) | 0 |
| c | 1 | 0 | set | **1** |
| e | 0 | 1 | reset | **0** |
| g | 1 | 0 | set | **1** |
| i | 1 | 0 | set again, stays 1 | 1 |

```clock
CLK 0 ^1.05 v2.05 ^3.05 v4.05 ^5.05 v6.05 ^7.05 v8.05 ^9.05 v10.05
S 0 ^1.85 v4.25 ^6.3
R 0 ^4.25 v6.3
Q = SR+ S R CLK : 0
Q' = not Q
marks a c e g i
end 11
expect Q 01011
```

:::ans Answer
Q is 0 until c, 1 from c to e, 0 from e to g, and 1 from g onward. $Q'$ is the opposite at every point.
:::

:::more What if the teacher wants a level-triggered (gated) latch?
A gated latch listens the whole time CLK = 1. S rises just **before** b, while CLK is still 1, so Q would become 1 a little earlier: at that moment instead of at c. Everything after that is the same.

```clock
CLK 0 ^1.05 v2.05 ^3.05 v4.05 ^5.05 v6.05 ^7.05 v8.05 ^9.05 v10.05
S 0 ^1.85 v4.25 ^6.3
R 0 ^4.25 v6.3
Q = SR S R CLK : 0
end 11
```

Write one line in your answer that says which one you used.
:::

:::bn
S উঠেছে a আর b-এর মাঝখানে, কিন্তু Q তখনই ওঠেনি। Edge-triggered হলে Q অপেক্ষা করে পরের rising edge **c** পর্যন্ত। প্রতিটা dotted line-এ শুধু S আর R পড়ো, table মিলাও, তারপর পরের line পর্যন্ত সোজা দাগ টানো।
:::

## 2(b) | 5 marks · CO4 | counters#compare Synchronous or asynchronous
:::ask
Explain the differences between synchronous and asynchronous counters.
:::

A **synchronous** counter gives the same clock to every flip-flop, so all outputs change together. In an **asynchronous** (ripple) counter only the first flip-flop gets the clock. Each next one is clocked by the output before it.

| Point | Synchronous counter | Asynchronous counter |
|---|---|---|
| Clock | one common clock for all | external clock only to the first flip-flop |
| Triggering | all flip-flops at the same time | one after another, like a wave |
| Propagation delay | one flip-flop delay plus a gate | $n\times t_{pd}$, grows with the bits |
| Speed | high | low |
| Logic | J, K or T inputs come from gates | $J=K=1$ everywhere, no gates |
| Design | more complex | simple |
| Decoding errors | none | short wrong counts appear |
| Sequence | any sequence | only the natural binary order (or cut short with a reset) |
| Also called | parallel counter | ripple or serial counter |

**The delay in one example.** A 3-bit ripple counter goes from 011 to 100. First $Q_0$ falls (010), then $Q_1$ falls (000), and then $Q_2$ rises (100). For a moment it shows 2 and 0, which are wrong. A synchronous counter goes from 011 to 100 in one step.

:::cols 2
:::div
```circuit
in CLK@16
Q0 = TN 1 CLK "FF0" @ 1 4
Q1 = TN 1 Q0 "FF1" @ 2 4
clk CLK
out Q0^ Q1^
read Q1 Q0
cap Asynchronous: $Q_0$ is the clock of FF1
```
:::
:::div
```circuit
in CLK@16
Q0 = TN 1 CLK "FF0" @ 1 4
Q1 = TN Q0 CLK "FF1" @ 2 4
clk CLK
out Q0^ Q1^
read Q1 Q0
cap Synchronous: one clock, $T_1=Q_0$
```
:::
:::

:::ans Answer
The main difference is the clock. Synchronous: common clock, all change together, fast, more gates, no false counts. Asynchronous: the clock ripples from one flip-flop to the next, so it is simple but slow and shows short false counts.
:::

:::bn
দুইটা ছবি পাশাপাশি দেখো: একটাতে Q₀ গেছে FF1-এর **clock**-এ (asynchronous), আরেকটাতে Q₀ গেছে FF1-এর **T**-তে আর clock সবার এক (synchronous)। পরীক্ষায় এই ছোট ছবি দুটো দিলে উত্তর অনেক পরিষ্কার হয়।
:::

## 3(a) | 5 marks · CO4 | shift-registers#piso PISO register
:::ask
A 4-bit Parallel-In Serial-Out (PISO) shift register has a control input S where S = 1 enables parallel loading and S = 0 enables shifting. The register is initially cleared. At the first clock pulse, the input $D_3D_2D_1D_0=1011$ is applied with S = 1, and for the next clock pulses S = 0 is maintained. Explain the operation of the PISO shift register and determine the serial output sequence for the next four clock pulses, assuming right shift with MSB shifted out first.
:::

**Step 1. How it works.** A 2 × 1 MUX in front of each flip-flop chooses its input.

- **S = 1 (load):** each flip-flop takes its own parallel bit. One pulse stores the whole word.
- **S = 0 (shift):** each flip-flop takes the bit of its left neighbour. One bit leaves at the right end at every pulse. A 0 fills the empty place.

**Step 2. Arrange the flip-flops.** The data moves to the right and the **MSB must leave first**, so $Q_3$ has to be the right-hand flip-flop, next to the serial output.

```circuit
in S@1=1 D0@8=1 D1@13=1 D2@18 D3@23=1 CLK@32
m0 = MUX1 0 D0 S "MUX" @ 1 2
Q0 = DP m0 CLK "FF0" @ 2 4
m1 = MUX1 Q0 #D1 #S "MUX" @ 3 2
Q1 = DP m1 CLK "FF1" @ 4 4
m2 = MUX1 Q1 #D2 #S "MUX" @ 5 2
Q2 = DP m2 CLK "FF2" @ 6 4
m3 = MUX1 Q2 #D3 #S "MUX" @ 7 2
Q3 = DP m3 CLK "FF3" @ 8 4
clk CLK
out Q0^ Q1^ Q2^ Q3
name Q3 "Out (Q₃)"
gap -1 0
say S : S = 1: the next pulse loads D₃D₂D₁D₀
say 1 : S = 0: the next pulse shifts one place to the right
trace Q3 Q2 Q1 Q0 : S=1 1011 | S=0 0110 | 1100 | 1000 | 0000
cap One pulse with S = 1, then set S = 0 and pulse four times.
```

**Step 3. Pulse by pulse.** At each shift pulse the receiver takes the bit that is standing at $Q_3$, and the register moves on.

| Pulse | S | Q₃ | Q₂ | Q₁ | Q₀ | Bit sent by this pulse |
|---|---|---|---|---|---|---|
| start | – | 0 | 0 | 0 | 0 | – |
| 1 | 1 (load) | **1** | 0 | 1 | 1 | – |
| 2 | 0 | **0** | 1 | 1 | 0 | 1 |
| 3 | 0 | **1** | 1 | 0 | 0 | 0 |
| 4 | 0 | **1** | 0 | 0 | 0 | 1 |
| 5 | 0 | 0 | 0 | 0 | 0 | 1 |

:::ans Answer
The serial output for the next four clock pulses is **1, 0, 1, 1** (the loaded word, MSB first). After that the register is empty again: 0000.
:::

:::bn
প্রথম pulse-এ (S = 1) চারটা bit একসাথে ঢুকে যায়: 1011। এরপর S = 0, তাই প্রতিটা pulse-এ একটা করে bit বের হয়। MSB আগে বের হবে বলেছে, তাই Q₃-কে রাখতে হবে output-এর পাশে।

মনে রেখো, এই প্রশ্নে **S = 1 মানে load**। Slide-এ Shift/Load′ line-এ উল্টো ছিল (0 মানে load)। প্রশ্নে যা বলা আছে সেটাই ধরো।
:::

## 3(b) | 5 marks · CO4 | counters#mod-n MOD-N design, flip-flops#tables Excitation tables, counters#design Counter designer
:::ask
Design a MOD-7 synchronous up counter with proper diagrams and tables and briefly explain the counting sequence.
:::

**Step 1. Flip-flops and states.** $2^2=4<7\le 8=2^3$, so **3 flip-flops**. The count is 0 to 6 and then back to 0. State 111 is never used (X).

```flow
000 → 001 → 010 → 011 → 100 → 101 → 110 → back to 000
```

**Step 2. State and excitation table (JK).** Use: 0→0 is 0X, 0→1 is 1X, 1→0 is X1, 1→1 is X0.

| Q₂Q₁Q₀ | Next | J₂ | K₂ | J₁ | K₁ | J₀ | K₀ |
|---|---|---|---|---|---|---|---|
| 000 | 001 | 0 | X | 0 | X | 1 | X |
| 001 | 010 | 0 | X | 1 | X | X | 1 |
| 010 | 011 | 0 | X | X | 0 | 1 | X |
| 011 | 100 | 1 | X | X | 1 | X | 1 |
| 100 | 101 | X | 0 | 0 | X | 1 | X |
| 101 | 110 | X | 0 | 1 | X | X | 1 |
| 110 | 000 | X | 1 | X | 1 | 0 | X |
| 111 | X | X | X | X | X | X | X |

**Step 3. K-maps.**

:::cols 2
:::div
```kmap
vars Q2 Q1 Q0
ones 3
dc 4 5 6 7
expect Q1Q0
cap $J_2=Q_1Q_0$
```
:::
:::div
```kmap
vars Q2 Q1 Q0
ones 6
dc 0 1 2 3 7
expect Q1
cap $K_2=Q_1$
```
:::
:::div
```kmap
vars Q2 Q1 Q0
ones 1 5
dc 2 3 6 7
expect Q0
cap $J_1=Q_0$
```
:::
:::div
```kmap
vars Q2 Q1 Q0
ones 3 6
dc 0 1 4 5 7
expect Q0 + Q2
cap $K_1=Q_0+Q_2$
```
:::
:::div
```kmap
vars Q2 Q1 Q0
ones 0 2 4
dc 1 3 5 7
expect Q2' + Q1'
cap $J_0=Q_2'+Q_1'=(Q_2Q_1)'$
```
:::
:::div
$K_0$ has only 1 and X, so $K_0=1$.
:::
:::

**Step 4. Circuit.** One clock for all three. $J_0$ is a NAND gate.

```circuit
in CLK@28
j0 = NAND #Q2 #Q1 @ 1 6
Q0 = JKN j0 CLK 1 "FF0" @ 2 6
k1 = OR #Q2 Q0 @ 3 17
Q1 = JKN Q0 CLK k1 "FF1" @ 4 6
j2 = AND #Q0 Q1 @ 5 4
Q2 = JKN j2 CLK Q1 "FF2" @ 6 6
clk CLK
out Q0^ Q1^ Q2^
read Q2 Q1 Q0
dec
trace Q2 Q1 Q0 : init 000 | 001 | 010 | 011 | 100 | 101 | 110 | 000 | 001
```

**Step 5. Waveform.**

```clock u=42
CLK clock 1 2 1 8
seq Q2 Q1 Q0 - CLK : 000 001 010 011 100 101 110
dec
cap Pulse 7 takes the count from 110 straight back to 000. The combination 111 never appears.
```

**Counting sequence in words.** $Q_0$ toggles at every pulse, except at 110 where $J_0=0$ keeps it at 0. $Q_1$ toggles when $Q_0=1$, and is also cleared at 110. $Q_2$ becomes 1 after 011 and is cleared after 110. So after the seventh pulse all three are 0 together.

:::ans Answer
MOD-7 needs 3 JK flip-flops with a common clock and
$J_0=(Q_2Q_1)',\ K_0=1,\quad J_1=Q_0,\ K_1=Q_0+Q_2,\quad J_2=Q_1Q_0,\ K_2=Q_1$.
It counts 0, 1, 2, 3, 4, 5, 6, 0, …
:::

**Check the unused state 111:** $J_0K_0=01$, $J_1K_1=11$, $J_2K_2=11$ → next state 000. So even if noise puts it in 111, it returns by itself (self-starting) ✓

:::bn
MOD-7 মানে 7টা state: 0 থেকে 6। Synchronous counter design সবসময় একই ধাপে: **state table → excitation table → K-map → circuit**।

Table বানানোর সময় শুধু দেখো প্রতিটা bit কোথা থেকে কোথায় যাচ্ছে: 0→0 হলে JK = 0X, 0→1 হলে 1X, 1→0 হলে X1, 1→1 হলে X0। 111 কখনো আসে না, তাই পুরো row X, আর এই X গুলোই K-map-কে ছোট করে দেয়।
:::

## 3(c) | 5 marks · CO4 | flip-flops#jk JK flip-flop, flip-flops#race Race-around
:::ask
Explain the working principle of a JK flip-flop with a neat diagram. Also mention how it eliminates the race condition.
:::

**What it is.** A JK flip-flop is an improved SR flip-flop. J sets it, K resets it. The outputs are fed back to the input gates, and that makes the input 11 useful.

```circuit
in J@3=1 CLK@13 K@23
a = AND #Qn J CLK @ 1 3
b = AND CLK K #Q @ 1 18
Q = NOR b Qn @ 2 4
Qn = NOR Q a @ 2 18
out Q Qn
start Q=0 Qn=1
say ! : Race-around: J = K = 1 and CLK stays 1
say CLK' : CLK = 0: Q holds
say 1 : CLK = 1: J and K are working
gap 6 2
cap Two 3-input AND gates and a NOR latch. $Q'$ comes back to the J gate, $Q$ comes back to the K gate.
```

| J | K | Next Q | Why |
|---|---|---|---|
| 0 | 0 | Q | both AND outputs are 0, the latch holds |
| 0 | 1 | 0 | the K gate opens only if Q = 1, and then it resets |
| 1 | 0 | 1 | the J gate opens only if Q = 0, and then it sets |
| 1 | 1 | Q′ | only the gate that can *change* Q is open, so it **toggles** |

$$ Q_{next}=JQ'+K'Q $$

**First problem solved: the invalid state.** In an SR flip-flop, $S=R=1$ is not allowed. In the JK the feedback lets only one of the two gates open at a time, so $J=K=1$ has a clear meaning: toggle.

**The race condition.** With $J=K=1$ and a clock that stays 1 for longer than the gate delay, Q toggles, the new Q comes back, and it toggles again and again. When the clock falls, the final value is unpredictable. This is **race-around**.

**How it is eliminated.**

1. **Edge triggering:** the flip-flop reacts only at the clock edge. The new Q arrives after the edge has passed, so there is one toggle for each pulse.
2. **Master–slave:** the master works while CLK = 1 and the slave while CLK = 0. They are never open together, so the feedback loop is cut.
3. **Short pulse:** keep $t_{pulse}<t_{propagation}$. Possible, but not reliable.

```circuit
in J@8=1 CLK@17 K@26=1
j = AND #Qn J @ 1 6
k = AND K #Q @ 1 25
M Mn = SRL j CLK k "Master" @ 2 10
n = NOT CLK @ 2 32
Q Qn = SRL M n Mn "Slave" @ 3 10
clk CLK
start M=0 Q=0
out Q Qn
read M Q
name M "M"
trace M Q : 11 | 00 | 11
cap Master–slave JK. J = K = 1 gives exactly one toggle for each clock pulse.
```

:::ans Answer
J = K = 0 holds, 01 resets, 10 sets, 11 toggles. The feedback removes the invalid state of the SR flip-flop. The race-around at J = K = 1 is removed by **edge triggering** or by a **master–slave** arrangement (or a clock pulse shorter than the propagation delay).
:::

:::bn
দুইটা আলাদা সমস্যা গুলিয়ে ফেলো না। (১) SR-এর **invalid state** (S = R = 1): JK সেটাকে toggle বানিয়ে দিয়েছে। (২) **Race-around**: J = K = 1 অবস্থায় clock বেশিক্ষণ 1 থাকলে Q বারবার উল্টাতে থাকে। এর সমাধান হলো edge-triggered বা master–slave।
:::
