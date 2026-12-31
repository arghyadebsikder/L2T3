---
title: Solved Mid: Fall 25
short: Fall 25
key: F25
meta: Batch 66 · 25 marks · 1 hour 30 minutes
paper: https://ourdiu.com/questions/1145
desc: Base 7 to base 9, circuit to NAND-only, K-map with don’t-cares, adder-subtractor, 4×16 decoder, greenhouse
---
## 1(a) | 4 marks · CO1 | number-systems#conversion Converting between bases
:::ask
Convert the following number from base 7 to base 9: $(562.3421)_7=(?)_9$
:::

**Step 1. Base 7 to decimal.**

$$ 5\times7^2+6\times7^1+2\times7^0=245+42+2=289 $$
$$ \frac37+\frac4{49}+\frac2{343}+\frac1{2401}=\frac{1240}{2401}\approx0.516451 $$

So $(562.3421)_7\approx(289.516451)_{10}$.

**Step 2. Decimal to base 9.**

| Division | Quotient | Remainder |
|---|---|---|
| 289 ÷ 9 | 32 | **1** |
| 32 ÷ 9 | 3 | **5** |
| 3 ÷ 9 | 0 | **3** |

| Multiply | Product | Digit |
|---|---|---|
| 0.516451 × 9 | 4.648059 | **4** |
| 0.648059 × 9 | 5.832531 | **5** |
| 0.832531 × 9 | 7.492779 | **7** |
| 0.492779 × 9 | 4.435011 | **4** |

Whole part from bottom to top: 351. Fraction from top to bottom: .4574

:::ans Answer
$(562.3421)_7\approx(289.5165)_{10}\approx(351.4574)_9$
:::

:::bn
Base 7-এ দশমিকের পরের digit গুলোর weight হলো $\frac17,\frac1{49},\frac1{343},\frac1{2401}$। এগুলো যোগ করে decimal বানাও।

Decimal মান কমপক্ষে **৬ ঘর** রাখো। তাড়াতাড়ি round করলে base 9-এর শেষের digit ভুল আসবে। যেমন 0.52 নিলে প্রথম digit 4 ঠিক থাকে, কিন্তু পরেরটা 5-এর বদলে 6 হয়ে যায়।
:::

## 1(b) | 6 marks · CO1 | logic-gates#circuit-to-expression Reading a circuit, logic-gates#universal Universal gates
:::ask
Generate the Boolean expression from the given circuit and simplify it using Boolean laws and draw the circuit diagram of simplified expression using NAND Gates only.

```circuit
in A=1 C B
o1 = OR A C @ 1 0
n1 = NOT A @ 1 8
a1 = AND C n1 B @ 2 7
n2 = NOT B @ 1 16
n3 = NOT C @ 1 22
a2 = AND n2 n3 @ 2 18
a3 = AND a2 A @ 3 20
F = OR o1 a1 a3 @ 4 8
out F
gap 6 2
check F : A+C+A'BC+AB'C'
```
:::

**Step 1. Read the circuit.**

| Path | Output |
|---|---|
| Top OR | $A+C$ |
| Middle 3-input AND | $A'BC$ |
| Bottom two ANDs | $(B'C')A=AB'C'$ |

$$ F=A+C+A'BC+AB'C' $$

**Step 2. Simplify.**

$$ \begin{aligned} F &= (A+AB'C')+(C+A'BC) && \text{regroup}\\ &= A(1+B'C')+C(1+A'B) && \text{factor}\\ &= A\cdot1+C\cdot1 && 1+X=1\\ &= \mathbf{A+C} \end{aligned} $$

B disappears completely.

**Step 3. NAND only.** Use double complement and De Morgan.

$$ F=A+C=((A+C)')'=(A'C')' $$

```circuit
in A=1 C
g1 = NAND A A
g2 = NAND C C
F = NAND g1 g2
out F
nums
label g1 "A′"
label g2 "C′"
check F : A+C
cap Three NAND gates: gates 1 and 2 are inverters
```

:::ans Answer
$F=A+C+A'BC+AB'C'=A+C=(A'C')'$, built with **3 NAND gates**.
:::

:::bn
বড় circuit দেখে ভয় পেও না। প্রতিটা gate-এর output লিখলেই expression বের হয়ে যাবে।

Simplify-এ **absorption** ব্যবহার করো: $A+A(\dots)=A$ আর $C+C(\dots)=C$। ফলে B-এর কোনো ভূমিকাই নেই।

NAND দিয়ে OR বানানোর নিয়ম: দুইটা input-ই আগে উল্টে নাও (NAND-এর দুই input জোড়া দিয়ে), তারপর একটা NAND। তাই মোট ৩টা gate।
:::

## 2 | 5 marks · CO2 | k-maps#dont-care Don’t-care conditions
:::ask
Simplify this Boolean function using K-map with don’t care term.
$F(A,B,C,D)=\sum(0,1,4,5,7,10,12,15)+\sum d(2,8,9,13)$
:::

```kmap
vars A B C D
ones 0 1 4 5 7 10 12 15
dc 2 8 9 13
expect C' + B'D' + BD
cap $F=C'+B'D'+BD$
```

| Group | Cells | What stays fixed | Term |
|---|---|---|---|
| 1 | 0, 1, 4, 5, 8, 9, 12, 13 | C = 0 | $C'$ (uses X at 8, 9, 13) |
| 2 | 0, 2, 8, 10 (four corners) | B = 0, D = 0 | $B'D'$ (uses X at 2, 8) |
| 3 | 5, 7, 13, 15 | B = 1, D = 1 | $BD$ (uses X at 13) |

- Taking 8, 9 and 13 as 1 completes **two full columns**, a group of eight, so only one letter is left.
- Cell **10** is alone unless you see the four corners. The corners touch each other.
- Cells **7 and 15** join 5 and 13.

:::ans Answer
$F=C'+B'D'+BD$
:::

:::bn
সবচেয়ে বড় group আগে খোঁজো। C = 0 এর দুইটা column পুরো নিলে ৮ ঘরের group হয়, আর term হয় মাত্র এক অক্ষরের: $C'$।

সবাই যেটা ভুল করে: **চার কোণা একে অপরের পাশে**। তাই 0, 2, 8, 10 মিলে একটা group, term $B'D'$। এখানে চারটা X-ই কাজে লেগেছে।
:::

## 3(a) | 4 marks · CO2 | adders-subtractors#adder-subtractor 4-bit adder-subtractor
:::ask
Draw the 4-bit adder-subtractor circuit and use it to find A − B where $A=(1011)_2$ and $B=(1101)_2$.
:::

**The circuit.** Four full adders in a chain. Each B bit goes through an XOR with the mode input M, and M also feeds $C_0$. For subtraction set **M = 1**.

```fig adder4 cap="A = 1011, B = 1101, M = 1. Blue lines carry a 1."
A 1011
B 1101
M 1
xor
```

**Why it subtracts.** With M = 1 each XOR gives $B_i'$ and $C_0=1$, so the adders compute $A+B'+1=A-B$.

**The numbers.** $B'=0010$.

| Bit | $A_i$ | $B_i\oplus1$ | $C_i$ | $S_i$ | $C_{i+1}$ |
|---|---|---|---|---|---|
| 0 | 1 | 0 | 1 | **0** | 1 |
| 1 | 1 | 1 | 1 | **1** | 1 |
| 2 | 0 | 0 | 1 | **1** | 0 |
| 3 | 1 | 0 | 0 | **1** | 0 |

$$ 1011+0010+1=1110,\quad C_4=0 $$

**Read the result.** $C_4=0$ means the answer is **negative** and is in 2’s complement form. Take the 2’s complement of 1110: $0001+1=0010=2$.

:::ans Answer
S = 1110 with $C_4=0$, which means $A-B=-(0010)_2=-2$.
:::

**Check:** $11-13=-2$ ✓

:::bn
M = 0 হলে circuit যোগ করে, M = 1 হলে বিয়োগ করে। XOR gate-এর এক input 1 হলে সে অন্য bit-টাকে উল্টে দেয়। তাই M = 1 দিলে $B'$ পাই, আর $C_0=1$ সেই “+1” টা দেয়। দুইটা মিলে 2’s complement।

শেষে $C_4$ দেখো: **1 হলে উত্তর positive** (carry ফেলে দাও), **0 হলে negative** (আবার 2’s complement করে মান বের করো, সামনে মাইনাস দাও)।
:::

## 3(b) | 2 marks · CO2 | decoders#bigger Bigger decoders from smaller ones
:::ask
Explain how a 4×16 decoder can be constructed with two 3×8 decoders and enable pin using block diagrams as components.
:::

A 4×16 decoder has inputs $A_3A_2A_1A_0$ and outputs $Y_0$ to $Y_{15}$. We need $16/8=2$ decoders of size 3×8.

- $A_2,A_1,A_0$ go to **both** decoders in parallel.
- $A_3$ goes **directly** to the enable of the decoder for $Y_8$ to $Y_{15}$.
- $A_3$ goes **through a NOT** to the enable of the decoder for $Y_0$ to $Y_7$.

```circuit
in A2 A1=1 A0=1 A3=1
n = NOT A3
Y8 Y9 Y10 Y11 Y12 Y13 Y14 Y15 = DEC3 A2 A1 A0 A3 "3 × 8|decoder" @ 2 0
Y0 Y1 Y2 Y3 Y4 Y5 Y6 Y7 = DEC3 A2 A1 A0 n "3 × 8|decoder" @ 2 28
out Y8 Y9 Y10 Y11 Y12 Y13 Y14 Y15 Y0 Y1 Y2 Y3 Y4 Y5 Y6 Y7
label n "A3′"
cap Input 1011 (11): $A_3=1$ enables the upper decoder, 011 selects its fourth output, so $Y_{11}=1$
```

| $A_3$ | Decoder that works | Active output |
|---|---|---|
| 0 | lower | one of $Y_0$ to $Y_7$ |
| 1 | upper | one of $Y_8$ to $Y_{15}$ |

:::ans Answer
Only one decoder is enabled at a time, so exactly one of the 16 outputs is 1.
:::

:::bn
$A_3$ হলো switch, যে ঠিক করে কোন decoder জাগবে। $A_3=0$ হলে নিচেরটা (0 থেকে 7), $A_3=1$ হলে উপরেরটা (8 থেকে 15)। বাকি তিনটা bit দুই decoder-এই যায়, কিন্তু যেটা ঘুমিয়ে আছে (E = 0) তার সব output 0 থাকে।
:::

## 4(a) | 4 marks · CO3 | sop-pos Minterms and expressions, k-maps K-maps
:::ask
An automated greenhouse is equipped with four binary sensors:
- A: High temperature (1 = High, 0 = Normal)
- B: Low soil moisture (1 = Low, 0 = Normal)
- C: Low humidity (1 = Low, 0 = Normal)
- D: System maintenance mode (1 = Maintenance ON, 0 = Maintenance OFF)

The Watering System output (W) should operate according to the following control logic (1 = ON, 0 = OFF):
1. If the soil moisture is low and the system is not in maintenance mode, the watering system must turn ON.
2. If temperature is high and humidity is low, the watering system must turn ON.
3. If temperature is high and soil moisture is low but humidity is normal, the watering system must turn ON.
4. If the system is in maintenance mode, the watering system must always remain OFF, regardless of other sensor values.
5. If humidity is low while soil moisture is normal and maintenance is OFF, the watering system must turn ON.

Construct the complete truth table, Boolean expression and circuit diagram.
:::

**Step 1. Turn each rule into a term.** Rule 4 is the boss: D = 1 forces W = 0, so every other rule also needs $D'$.

| Rule | Term |
|---|---|
| 1 | $BD'$ |
| 2 | $AC\cdot D'$ |
| 3 | $ABC'\cdot D'$ |
| 5 | $B'CD'$ |

**Step 2. Truth table.**

```truth
vars A B C D
idx
mark W
W := D'(B+C)
```

$$ W=\sum m(2,4,6,10,12,14) $$

**Step 3. Simplify.**

```kmap
vars A B C D
ones 2 4 6 10 12 14
expect CD' + BD'
cap $W=BD'+CD'$. The orange group wraps from the left column to the right column.
```

With algebra:

$$ \begin{aligned} W &= D'(B+AC+ABC'+B'C)\\ &= D'(B+AC+B'C) && B+ABC'=B\\ &= D'(B+C+AC) && B+B'C=B+C\\ &= \mathbf{D'(B+C)} && C+AC=C \end{aligned} $$

**Step 4. Circuit.**

```circuit
in B=1 C D
o1 = OR B C
n1 = NOT D
W = AND o1 n1
out W
label o1 "B+C"
label n1 "D′"
check W : D'(B+C)
cap One OR, one NOT, one AND. Sensor A is not needed.
```

:::ans Answer
$W=\sum m(2,4,6,10,12,14)=BD'+CD'=D'(B+C)$. Water when the soil is dry **or** the air is dry, but never during maintenance.
:::

:::bn
নিয়ম ৪ সবার উপরে: maintenance চালু (D = 1) থাকলে পানি দেওয়া **সবসময় বন্ধ**। তাই নিয়ম ২ আর ৩-এ D-এর কথা না লেখা থাকলেও $D'$ গুণ করতে হবে। এটাই এই প্রশ্নের ফাঁদ।

Simplify করার পর দেখা যায় temperature (A)-এর কোনো দরকার নেই। মাটি শুকনা **অথবা** বাতাস শুকনা, আর maintenance বন্ধ, তাহলেই পানি।
:::
