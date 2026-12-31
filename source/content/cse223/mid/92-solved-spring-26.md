---
title: Solved Mid: Spring 26
short: Spring 26
key: S26
meta: Batch 67 · 25 marks · 1 hour 30 minutes
paper: https://ourdiu.com/questions/867
desc: Decimal to octal to base 6, reading a circuit, sum of minterms, K-map with don’t-cares, full adder, safety gadget
---
## 1(a) | 4 marks · CO1 | number-systems#conversion Converting between bases
:::ask
Show the conversion of following number system:
(i) Convert Decimal 3645.325 to base 8 to base 6.
:::

Two jobs: decimal → octal, then octal → base 6 (through decimal). Handle the whole part and the fraction separately.

### Decimal to octal
**Whole part:** divide by 8.

| Division | Quotient | Remainder |
|---|---|---|
| 3645 ÷ 8 | 455 | **5** |
| 455 ÷ 8 | 56 | **7** |
| 56 ÷ 8 | 7 | **0** |
| 7 ÷ 8 | 0 | **7** |

Bottom to top: 7075.

**Fraction:** multiply by 8.

| Multiply | Product | Digit |
|---|---|---|
| 0.325 × 8 | 2.6 | **2** |
| 0.6 × 8 | 4.8 | **4** |
| 0.8 × 8 | 6.4 | **6** |
| 0.4 × 8 | 3.2 | **3** |
| 0.2 × 8 | 1.6 | **1** |

0.6 has come back, so the digits 4631 repeat forever.

$$ (3645.325)_{10}=(7075.24631\dots)_8 $$

### Octal to base 6
**First back to decimal:**

$$ 7\times8^3+0\times8^2+7\times8^1+5\times8^0=3584+0+56+5=3645 $$
$$ \tfrac28+\tfrac4{64}+\tfrac6{512}+\tfrac3{4096}+\tfrac1{32768}+\dots\approx0.325 $$

**Then to base 6:**

| Division | Quotient | Remainder |
|---|---|---|
| 3645 ÷ 6 | 607 | **3** |
| 607 ÷ 6 | 101 | **1** |
| 101 ÷ 6 | 16 | **5** |
| 16 ÷ 6 | 2 | **4** |
| 2 ÷ 6 | 0 | **2** |

| Multiply | Product | Digit |
|---|---|---|
| 0.325 × 6 | 1.95 | **1** |
| 0.95 × 6 | 5.7 | **5** |
| 0.7 × 6 | 4.2 | **4** |
| 0.2 × 6 | 1.2 | **1** |

0.2 repeats, so every digit after this is 1.

:::ans Answer
$(3645.325)_{10}=(7075.2463\dots)_8=(24513.1541\dots)_6$
:::

:::bn
পূর্ণ সংখ্যার অংশে **ভাগ** করো আর remainder **নিচ থেকে উপরে** পড়ো। দশমিকের পরের অংশে **গুণ** করো আর পূর্ণ অংশটা **উপর থেকে নিচে** পড়ো।

Fraction শেষ না হলে ৪-৫ ঘর পর্যন্ত লিখে “…” দাও, এতেই যথেষ্ট। Octal থেকে base 6-এ সরাসরি যাওয়ার শর্টকাট নেই, কারণ 6 আর 8 একই সংখ্যার power না। তাই decimal হয়ে যেতে হবে।
:::

## 1(b) | 4 marks · CO1 | logic-gates#circuit-to-expression From a circuit to an expression
:::ask
Identify the Boolean Expression of ‘Out’ from the following circuit diagram.

```circuit
in B C D=1 A=1
n1 = NOT D @ 1 7
n2 = NOT C @ 1 20
o1 = OR B C n1 @ 2 0
o2 = OR n1 C A @ 2 9
o3 = OR D n2 @ 2 18
Out = AND o1 o2 o3
out Out
check Out : (B+C+D')(A+C+D')(C'+D)
```
:::

Write the output of each gate, moving left to right.

| Gate | Inputs | Output |
|---|---|---|
| Upper NOT | D | $D'$ |
| Lower NOT | C | $C'$ |
| Top OR | $B,\,C,\,D'$ | $B+C+D'$ |
| Middle OR | $D',\,C,\,A$ | $A+C+D'$ |
| Bottom OR | $D,\,C'$ | $D+C'$ |
| AND | all three ORs | Out |

:::ans Answer
$\text{Out}=(B+C+D')(A+C+D')(C'+D)$
:::

:::more Extra: simplify it
The question asks only for the expression. If you want to check it, the shorter form is

$$ \begin{aligned} \text{Out} &= (C+D'+AB)(C'+D)\\ &= CD+C'D'+ABC'+ABD\\ &= CD+C'D'+ABD \end{aligned} $$

The first line uses $(X+A)(X+B)=X+AB$ with $X=C+D'$. In the last line $ABC'$ is dropped because its two cells are already covered by $C'D'$ and $ABD$.
:::

:::bn
সবচেয়ে সহজ উপায়: input থেকে শুরু করে প্রতিটা gate-এর output তারের উপর লিখে যাও। দুইটা জায়গায় ভুল হয়: **বুদবুদ (bubble)** মানে NOT, আর **ডট** থাকলে তার জোড়া, না থাকলে শুধু পার হয়ে গেছে।

এখানে তিনটা OR gate-এর output শেষে একটা AND gate-এ গেছে, তাই উত্তর POS আকারে (bracket গুলোর গুণফল)।
:::

## 1(c) | 4 marks · CO1 | sop-pos#convert Converting to canonical form
:::ask
Develop a standard form the Boolean function $F=(A'+B)(A+D')C$ using Sum of Minterm.
:::

**Step 1. Multiply out.**

$$ \begin{aligned} (A'+B)(A+D') &= A'A+A'D'+AB+BD'\\ &= A'D'+AB+BD' && A'A=0 \end{aligned} $$
$$ F=A'CD'+ABC+BCD' $$

**Step 2. Add the missing variable to each term.**

$$ A'CD'(B+B')=A'BCD'+A'B'CD' $$
$$ ABC(D+D')=ABCD+ABCD' $$
$$ BCD'(A+A')=ABCD'+A'BCD' $$

**Step 3. Remove repeats and number them.**

| Minterm | ABCD | Number |
|---|---|---|
| $A'B'CD'$ | 0010 | 2 |
| $A'BCD'$ | 0110 | 6 |
| $ABCD'$ | 1110 | 14 |
| $ABCD$ | 1111 | 15 |

:::ans Answer
$F=A'B'CD'+A'BCD'+ABCD'+ABCD=\sum m(2,6,14,15)$
:::

**Check with row 6** (A=0, B=1, C=1, D=0): $(1+1)(0+1)\cdot1=1$ ✓ **Row 7** (0111): $(1+1)(0+0)\cdot1=0$ ✓

:::bn
প্রথমে bracket খুলে SOP বানাও। তারপর যে term-এ যে variable নেই, সেটা $(X+X')$ দিয়ে ঢোকাও। একই minterm দুইবার এলে একবার লেখো ($x+x=x$)।

খেয়াল করো, $BCD'$ থেকে নতুন কিছু আসেনি। দুইটা minterm-ই আগেই ছিল। তাই শেষ উত্তরে মাত্র ৪টা minterm।
:::

## 2(a) | 5 marks · CO2 | k-maps#dont-care Don’t-care conditions
:::ask
Simplify the following function using K-map with don’t care condition:
$F(A,B,C,D)=\sum(0,1,5,7,9,13,15)+d\sum(2,3,10,12)$
:::

**Step 1. Plot** 1 in the $\sum$ cells and X in the $d$ cells. Remember the order 00, 01, 11, 10.

```kmap
vars A B C D
ones 0 1 5 7 9 13 15
dc 2 3 10 12
expect A'B' + C'D + BD
cap $F=A'B'+C'D+BD$
```

**Step 2. Choose the groups.** Start with 1s that have few options.

| Group | Cells | What stays fixed | Term |
|---|---|---|---|
| 1 | 0, 1, 3, 2 | A = 0, B = 0 | $A'B'$ (uses X at 2 and 3) |
| 2 | 1, 5, 13, 9 | C = 0, D = 1 | $C'D$ |
| 3 | 5, 7, 13, 15 | B = 1, D = 1 | $BD$ |

- Cell **0** can only grow into the top row, so group 1 is needed.
- Cell **9** grows only with 1, 5, 13, so group 2 is needed.
- Cells **7 and 15** need group 3.
- The Xs at **10 and 12** do not help, so leave them out.

:::ans Answer
$F=A'B'+C'D+BD$
:::

:::bn
নিয়ম দুইটা: প্রতিটা **1** ঢাকতেই হবে, কিন্তু **X** ঢাকা বাধ্যতামূলক না। X-কে শুধু তখনই 1 ধরবে যখন group বড় হয়।

এখানে 2 আর 3 নম্বর X নেওয়াতে উপরের পুরো row নিয়ে ৪ ঘরের group হলো, তাই $A'B'C'$-এর বদলে ছোট term $A'B'$ পেলাম। 10 আর 12 নিলে কোনো লাভ নেই, তাই নিইনি। Group যত বড়, term তত ছোট।
:::

## 3(a) | 3 marks · CO3 | adders-subtractors#fa-from-ha Full adder from two half adders
:::ask
Construct a full adder circuit with 2 half adder and required gate.
:::

**Half adder:** $S=A\oplus B$, $C=AB$. **Full adder:** adds A, B and $C_{in}$.

$$ \begin{aligned} S &= (A\oplus B)\oplus C_{in}\\ C_{out} &= AB+C_{in}(A\oplus B) \end{aligned} $$

Both formulas contain $A\oplus B$, which the first half adder already makes. So chain two half adders and OR the two carries.

```circuit
in A=1 B Cin=1
S1 C1 = HA A B "HA 1"
S C2 = HA S1 Cin "HA 2"
Cout = OR C1 C2
out S Cout
label S1 "A⊕B"
label C1 "AB"
label C2 "Cin(A⊕B)"
check S : A^B^Cin
check Cout : AB+Cin(A^B)
cap Full adder = 2 half adders + 1 OR gate
```

**Inside view** with plain gates:

```circuit
in A=1 B Cin=1
S1 = XOR A B @ 1 1
C1 = AND A B @ 1 17
S = XOR S1 Cin @ 2 1
C2 = AND S1 Cin @ 2 9
Cout = OR C2 C1 @ 3 11
gap 5 2
out S Cout
check S : A^B^Cin
check Cout : AB+Cin(A^B)
```

```truth
vars A B Cin
S1 := A^B
C1 := AB
S := A^B^Cin
C2 := Cin(A^B)
Cout := AB+Cin(A^B)
```

:::ans Answer
HA 1 adds A and B. HA 2 adds that sum and $C_{in}$. One **OR gate** joins the two carries to give $C_{out}$.
:::

:::bn
একটা half adder দুইটা bit যোগ করে। তিনটা bit যোগ করতে হলে আগে A আর B যোগ করো (HA 1), তারপর সেই sum-এর সাথে $C_{in}$ যোগ করো (HA 2)।

Carry দুই জায়গা থেকে আসতে পারে, কিন্তু কখনোই দুইটা একসাথে 1 হয় না। তাই “required gate” হলো একটা **OR gate**।
:::

## 3(b) | 5 marks · CO3 | logic-gates#expression-to-circuit From an expression to a circuit
:::ask
You have been tasked with creating a Safety Gadget. You want to establish a CCTV camera and temperature detection system in the system. Configure a motion detection device to identify any unlawful actions. You now aim to control all outputs using a circuit. If movement is detected in your residence and the CCTV camera verifies it, you will get a “Call”. If the temperature is high, you will get an SMS on your mobile phone.
Construct a truth table, Boolean expression, and circuit schematic for this system.
:::

**Step 1. Name the inputs and outputs.**

| Symbol | Meaning |
|---|---|
| M (input) | 1 = movement detected |
| C (input) | 1 = CCTV camera confirms it |
| T (input) | 1 = temperature is high |
| Call (output) | 1 = you get a call |
| SMS (output) | 1 = you get an SMS |

**Step 2. Truth table.** Call needs M **and** C. SMS depends only on T.

```truth
vars M C T
Call := MC
SMS := T
```

**Step 3. Expressions.** From the table, $\text{Call}=MCT'+MCT=MC(T'+T)=MC$. The SMS column is a copy of T.

$$ \text{Call}=M\cdot C \qquad \text{SMS}=T $$

**Step 4. Circuit.**

```circuit
in M=1 C=1 T
Call = AND M C
SMS = BUF T
out Call SMS
check Call : MC
check SMS : T
cap One AND gate for the call. The temperature line drives the SMS directly (through a buffer).
```

:::ans Answer
$\text{Call}=MC$ and $\text{SMS}=T$. The two alarms work independently.
:::

:::bn
গল্পের প্রশ্নে প্রথম কাজ হলো variable ঠিক করা: কে input, কে output, আর 1 মানে কী। এটা না লিখলে নম্বর কাটা যায়।

“movement **and** CCTV verifies” মানে AND gate। SMS শুধু temperature-এর উপর নির্ভর করে, তাই সেখানে কোনো gate লাগে না, সরাসরি তার (বা buffer)। তিনটা input, তাই truth table-এ $2^3=8$ টা row।
:::
