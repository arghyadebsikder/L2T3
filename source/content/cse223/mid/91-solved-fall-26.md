---
title: Solved Mid: Fall 26
short: Fall 26
key: F26
meta: Batch 68 · 25 marks · 1 hour 30 minutes
paper: https://ourdiu.com/questions/1887
desc: Base conversion with complement, NOR-only circuit, canonical forms, K-map check, full subtractor with a decoder
---
## 1(a) | 5 marks · CO1 | number-systems#conversion Converting between bases, number-systems#complements Complements
:::ask
Show all necessary steps to convert $(23122)_4$ to $(?)_6$ and give the diminished-radix complement of the resulting number.
:::

**Plan:** base 4 → decimal → base 6 → complement.

**Step 1. Base 4 to decimal.** Multiply each digit by its weight.

$$ (23122)_4 = 2\times4^4+3\times4^3+1\times4^2+2\times4^1+2\times4^0 $$
$$ = 512+192+16+8+2 = (730)_{10} $$

**Step 2. Decimal to base 6.** Divide by 6 and keep the remainders.

| Division | Quotient | Remainder |
|---|---|---|
| 730 ÷ 6 | 121 | **4** |
| 121 ÷ 6 | 20 | **1** |
| 20 ÷ 6 | 3 | **2** |
| 3 ÷ 6 | 0 | **3** |

Read from bottom to top: $(23122)_4=(3214)_6$.

**Step 3. Diminished-radix complement.** For base $r=6$ this is the **5’s complement**: $(r^n-1)-N$. With $n=4$ digits, $r^n-1=(5555)_6$.

$$ (5555)_6-(3214)_6=(2341)_6 $$

:::ans Answer
$(23122)_4=(3214)_6$ and its 5’s complement is $(2341)_6$.
:::

**Check:** $3\times216+2\times36+1\times6+4=730$ ✓ and $3214_6+2341_6=5555_6$ ✓

:::bn
এক base থেকে অন্য base-এ যেতে হলে মাঝখানে decimal (base 10) হয়ে যাও। প্রথমে প্রতিটা digit-কে তার weight দিয়ে গুণ করে যোগ করো, তারপর নতুন base দিয়ে বারবার ভাগ করে remainder গুলো **নিচ থেকে উপরে** লেখো।

Diminished-radix complement মানে (r−1)’s complement। Base 6 হলে 5’s complement, অর্থাৎ প্রতিটা digit 5 থেকে বিয়োগ করলেই উত্তর। Radix complement চাইলে এর সাথে 1 যোগ করতে হতো: $(2342)_6$।
:::

## 1(b) | 5 marks · CO1 | logic-gates#nand-nor Building with only NAND or NOR
:::ask
A combinational logic function is defined as $F(A,B,C,D)=[(A+BD)'(A'C+D)]'$. Draw the logic circuit using NOR gates only. Label the intermediate transformations required to implement the function and indicate the number of NOR gates used. Assume that only the uncomplemented input variables (A, B, C, D) are available.
:::

**Step 1. Remove the outer bar with De Morgan.**

$$ F=[(A+BD)'(A'C+D)]'=(A+BD)+(A'C+D)' $$

**Step 2. Turn every piece into a NOR.** Remember $(X+Y)'$ is one NOR gate, and NOR with both inputs tied gives $X'$.

| Gate | Inputs | Output |
|---|---|---|
| 1 | B, B | $B'$ |
| 2 | D, D | $D'$ |
| 3 | $B',D'$ | $(B'+D')'=BD$ |
| 4 | $A,\,BD$ | $(A+BD)'$ |
| 5 | C, C | $C'$ |
| 6 | $A,\,C'$ | $(A+C')'=A'C$ |
| 7 | $A'C,\,D$ | $(A'C+D)'$ |
| 8 | gate 4 twice | $A+BD$ |
| 9 | gate 8, gate 7 | $F'$ |
| 10 | gate 9 twice | $F$ |

**Step 3. Draw it.** Tap the inputs to test it.

```circuit
in B=1 D=1 A C
g1 = NOR B B
g2 = NOR D D
g3 = NOR g1 g2
g4 = NOR g3 A
g5 = NOR C C
g6 = NOR A g5
g7 = NOR D g6
g8 = NOR g4 g4
g9 = NOR g8 g7
F = NOR g9 g9
out F
nums
gap 3 2
label g1 "B′"
label g2 "D′"
label g3 "BD"
label g4 "(A+BD)′"
label g5 "C′"
label g6 "A′C"
label g7 "(A′C+D)′"
label g8 "A+BD"
label g9 "F′"
check F : ((A+BD)'(A'C+D))'
cap NOR only: 10 two-input gates
```

:::ans Answer
The circuit uses **10 two-input NOR gates**. If a three-input NOR is allowed, gates 4, 8 and 9 become one gate, $(A+BD+(A'C+D)')'=F'$, and the total is **8**.
:::

:::more Extra: a smaller circuit if you simplify first
$$ (A'C+D)'=(A+C')D'=AD'+C'D' $$
$$ F=A+BD+AD'+C'D'=A+BD+C'D' $$

$C'D'=(C+D)'$ is a single NOR with no inverters, so the total drops to 6 gates.

```circuit
in B=1 D=1 A C
g1 = NOR B B
g2 = NOR D D
g3 = NOR g1 g2
g4 = NOR C D
g5 = NOR A g3 g4
F = NOR g5 g5
out F
nums
label g3 "BD"
label g4 "C′D′"
label g5 "F′"
check F : ((A+BD)'(A'C+D))'
cap Same function with 6 NOR gates (one has three inputs)
```

The question asks for the given function, so draw the 10-gate version first and mention this one after it.
:::

:::bn
শুধু NOR দিয়ে বানাতে হলে তিনটা জিনিস মনে রাখো:
**NOT** = NOR-এর দুই input একসাথে জোড়া। **OR** = NOR, তারপর আরেকটা NOR দিয়ে উল্টানো। **AND** = আগে দুই input উল্টাও, তারপর NOR।

এখানে শুধু A, B, C, D দেওয়া আছে, complement দেওয়া নেই। তাই $B'$, $D'$, $C'$ বানাতে আলাদা NOR লেগেছে। $A'$ লাগেনি, কারণ $A'C=(A+C')'$ সরাসরি A দিয়েই হয়ে যায়। প্রতিটা gate-এর output-এ expression লিখে দিলে “label the intermediate transformations” অংশের নম্বর পাবে।
:::

## 2(a) | 5 marks · CO2 | sop-pos#convert Converting to canonical form
:::ask
A four-variable Boolean function is given in standard SOP form: $F(A,B,C,D)=A'B'+AC+BD'$. Develop the given function into canonical SOP and canonical POS forms. Demonstrate the results using minterm and maxterm summation/product notation, respectively, showing the corresponding indices.
:::

**Step 1. Add the missing variables** using $X+X'=1$.

$$ A'B'(C+C')(D+D')=A'B'C'D'+A'B'C'D+A'B'CD'+A'B'CD $$
$$ AC(B+B')(D+D')=AB'CD'+AB'CD+ABCD'+ABCD $$
$$ BD'(A+A')(C+C')=A'BC'D'+A'BCD'+ABC'D'+ABCD' $$

As row numbers:

| Term | Minterms |
|---|---|
| $A'B'$ | 0, 1, 2, 3 |
| $AC$ | 10, 11, 14, 15 |
| $BD'$ | 4, 6, 12, 14 |

$ABCD'$ (row 14) appears twice, so write it once.

**Step 2. Canonical SOP.**

$$ F=\sum m(0,1,2,3,4,6,10,11,12,14,15) $$

$$ \begin{aligned} F={}&A'B'C'D'+A'B'C'D+A'B'CD'+A'B'CD\\ &+A'BC'D'+A'BCD'+AB'CD'+AB'CD\\ &+ABC'D'+ABCD'+ABCD \end{aligned} $$

**Step 3. Canonical POS.** The missing row numbers are 5, 7, 8, 9 and 13. There F = 0. In a maxterm, a variable that is 0 is plain and a variable that is 1 is primed.

| Row | ABCD | Maxterm |
|---|---|---|
| 5 | 0101 | $A+B'+C+D'$ |
| 7 | 0111 | $A+B'+C'+D'$ |
| 8 | 1000 | $A'+B+C+D$ |
| 9 | 1001 | $A'+B+C+D'$ |
| 13 | 1101 | $A'+B'+C+D'$ |

$$ F=\prod M(5,7,8,9,13) $$

:::ans Answer
$F=\sum m(0,1,2,3,4,6,10,11,12,14,15)=\prod M(5,7,8,9,13)$
:::

**Check:** 11 minterms + 5 maxterms = 16 rows ✓

```truth
vars A B C D
idx
mark F
A'B' := A'B'
AC := AC
BD' := BD'
F := A'B'+AC+BD'
```

:::bn
**Canonical** মানে প্রতিটা term-এ সব variable (A, B, C, D) থাকতে হবে। যেটা নেই, সেটাকে $(X+X')$ দিয়ে গুণ করে ঢোকাও, কারণ $X+X'=1$, তাই মান বদলায় না।

সহজ পথ: $A'B'$ মানে A=0, B=0, অর্থাৎ row 0 থেকে 3। এভাবে প্রতিটা term কোন কোন row ঢাকে সেটা বের করলেই $\sum m$ পেয়ে যাবে। আর যেসব row বাদ পড়ল, সেগুলোই $\prod M$।
:::

## 2(b) | 5 marks · CO2 | k-maps#dont-care Don’t-care conditions
:::ask
A Boolean function is given as $A'B'D'+A'BD'+AB'C'D+ABD$. The simplified expression obtained using a four-variable Karnaugh map is $F(A,B,C,D)=A'D'+AD$. Apply the Karnaugh map method to verify the given simplified expression and identify whether don’t-care conditions are required.
:::

**Step 1. Find the 1s of the given function.**

| Term | Cells |
|---|---|
| $A'B'D'$ | 0, 2 |
| $A'BD'$ | 4, 6 |
| $AB'C'D$ | 9 |
| $ABD$ | 13, 15 |

So $F=\sum m(0,2,4,6,9,13,15)$.

**Step 2. Simplify with these 1s only.**

```kmap
vars A B C D
ones 0 2 4 6 9 13 15
cap Without don’t-cares: $F=A'D'+AC'D+ABD$
```

This is **not** the claimed answer. $AD$ is a group of four: cells 9, 11, 13 and 15. But cell 11 ($AB'CD$) is 0 in the given function.

**Step 3. Make cell 11 a don’t-care.**

```kmap
vars A B C D
ones 0 2 4 6 9 13 15
dc 11
expect A'D' + AD
cap With $d(11)$ the group of four is allowed: $F=A'D'+AD$
```

:::ans Answer
The simplified expression $A'D'+AD$ is correct **only if** minterm 11 ($AB'CD$) is a don’t-care. So yes, one don’t-care condition is required: $F=\sum m(0,2,4,6,9,13,15)+d(11)$. Without it, the simplest form is $A'D'+AC'D+ABD$.
:::

:::bn
আগে দেখো দেওয়া function-এর 1 কোথায় কোথায়। তারপর দেখো claimed answer কোন cell গুলো চায়। $A'D'$ চায় 0, 2, 4, 6 (সব আছে)। $AD$ চায় 9, 11, 13, 15, কিন্তু **11 নেই**।

তাহলে $AD$ লিখতে হলে cell 11-কে X (don’t-care) ধরতেই হবে। এই এক লাইনটাই প্রশ্নের আসল উত্তর। দুইটা K-map পাশাপাশি আঁকলে পুরো নম্বর পাওয়া সহজ।
:::

## 3(a) | 5 marks · CO3 | adders-subtractors#full-subtractor Full subtractor, decoders#functions Functions from a decoder
:::ask
A digital processing unit is required to perform a three-variable binary arithmetic operation in which one binary variable is reduced by the other binary variable, accounting for any borrowing from the preceding lower-order stage. Only a decoder and basic logic gates are available for implementation. Explain how the circuit can be constructed analyzing the complete truth table with the corresponding Boolean expressions and drawing the complete logic circuit.
:::

**Step 1. Name the circuit.** “One variable reduced by another, with a borrow from the lower stage” is $A-B-B_{in}$. That is a **full subtractor**. It has three inputs (A, B, $B_{in}$) and two outputs: the difference D and the borrow $B_{out}$.

**Step 2. Truth table.** If A is not enough, borrow 2 and set $B_{out}=1$.

```truth
vars A B Bin
idx
D := A^B^Bin
Bout := A'B+A'Bin+BBin
```

**Step 3. Boolean expressions.** A 3-to-8 decoder makes every minterm: $Y_0=A'B'B_{in}'$ up to $Y_7=ABB_{in}$.

$$ D=\sum m(1,2,4,7)=Y_1+Y_2+Y_4+Y_7 $$
$$ B_{out}=\sum m(1,2,3,7)=Y_1+Y_2+Y_3+Y_7 $$

**Step 4. Circuit.** Connect A, B, $B_{in}$ to the decoder (A is the most significant bit), keep the enable at 1, and join the listed outputs with two 4-input OR gates.

```circuit
in A B=1 Bin
Y0 Y1 Y2 Y3 Y4 Y5 Y6 Y7 = DEC3 A B Bin "3 to 8|decoder"
D = OR Y1 Y2 Y4 Y7 @ 2 2
Bout = OR Y1 Y2 Y3 Y7 @ 2 14
gap 9 2
out D Bout
check D : A^B^Bin
check Bout : A'B+A'Bin+BBin
cap Full subtractor: one 3-to-8 decoder (E = 1) and two 4-input OR gates
```

**Step 5. Test one row.** $0-1-0$: input 010 turns on $Y_2$. It feeds both ORs, so D = 1 and $B_{out}=1$. In numbers: borrow 2, then $2-1=1$ ✓

:::ans Answer
A full subtractor: $D=Y_1+Y_2+Y_4+Y_7$ and $B_{out}=Y_1+Y_2+Y_3+Y_7$, built with one 3-to-8 decoder and two OR gates. $Y_0$, $Y_5$ and $Y_6$ are not used.
:::

:::note Same thing without a decoder
From K-maps, $D=A\oplus B\oplus B_{in}$ and $B_{out}=A'B+A'B_{in}+BB_{in}$.
:::

:::bn
প্রশ্নে সরাসরি নাম বলেনি। “একটা variable থেকে আরেকটা কমানো, আর আগের stage-এর borrow হিসাবে ধরা” মানেই **full subtractor**। প্রথম লাইনেই এটা লিখে দাও।

Decoder নিজে থেকেই সব minterm বানিয়ে দেয়। তাই K-map দিয়ে ছোট করার দরকার নেই। Truth table-এ যেসব row-তে output 1, সেই নম্বরের Y গুলো একটা OR gate-এ দিলেই কাজ শেষ। D-এর জন্য 1, 2, 4, 7 আর $B_{out}$-এর জন্য 1, 2, 3, 7।
:::
