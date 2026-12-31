---
title: Solved Mid: Fall 25
short: Fall 25
key: F25
meta: Batch 66 · 25 marks · 1 hour 30 minutes
paper: https://ourdiu.com/questions/346
desc: Σ* and Σ⁺, extended transition function, an NFA for words, product IDs, NFA to DFA, expressions, ε-NFA and state elimination
---
## 1(a) | 2 marks · CO1 | introduction#power Powers of an alphabet
:::ask
Summarize the difference between $\Sigma^*$ and $\Sigma^+$. Let the alphabet be $\Sigma=\{a,b,c\}$. Compute $\Sigma^2$.
:::

| | $\Sigma^*$ | $\Sigma^+$ |
|---|---|---|
| Meaning | all strings of length **0 or more** | all strings of length **1 or more** |
| As a union | $\Sigma^0\cup\Sigma^1\cup\Sigma^2\cup\dots$ | $\Sigma^1\cup\Sigma^2\cup\Sigma^3\cup\dots$ |
| Empty string ε | **included** | **not included** |
| Relation | $\Sigma^*=\Sigma^+\cup\{\varepsilon\}$ | $\Sigma^+=\Sigma^*-\{\varepsilon\}$ |

Both are infinite.

$\Sigma^2$ holds all strings of length exactly 2. There are $3^2=9$:

$$ \Sigma^2=\{aa,ab,ac,\;ba,bb,bc,\;ca,cb,cc\} $$

:::bn
পার্থক্য একটাই: $\Sigma^*$-এ empty string ε আছে, $\Sigma^+$-এ নেই। Star মানে “শূন্য বা তার বেশি”, plus মানে “অন্তত একটা”।
:::

## 1(b) | 3 marks · CO1 | nfa#extended Extended transition function
:::ask
Evaluate the string 1001101 using the extended transition function for the following transition table.

| State | 0 | 1 |
|---|---|---|
| → $q_0$ | $\{q_0\}$ | $\{q_0,q_1\}$ |
| $q_1$ | $\{q_2\}$ | ∅ |
| $q_2$ | ∅ | $\{q_3\}$ |
| * $q_3$ | ∅ | ∅ |
:::

Start with $\hat\delta(q_0,\varepsilon)=\{q_0\}$.

| !Read | How | Set of states |
|---|---|---|
| 1 | $\delta(q_0,1)$ | $\{q_0,q_1\}$ |
| 10 | $\delta(q_0,0)\cup\delta(q_1,0)=\{q_0\}\cup\{q_2\}$ | $\{q_0,q_2\}$ |
| 100 | $\delta(q_0,0)\cup\delta(q_2,0)=\{q_0\}\cup\emptyset$ | $\{q_0\}$ |
| 1001 | $\delta(q_0,1)$ | $\{q_0,q_1\}$ |
| 10011 | $\delta(q_0,1)\cup\delta(q_1,1)=\{q_0,q_1\}\cup\emptyset$ | $\{q_0,q_1\}$ |
| 100110 | $\delta(q_0,0)\cup\delta(q_1,0)=\{q_0\}\cup\{q_2\}$ | $\{q_0,q_2\}$ |
| 1001101 | $\delta(q_0,1)\cup\delta(q_2,1)=\{q_0,q_1\}\cup\{q_3\}$ | $\{q_0,q_1,q_3\}$ |

:::ans Answer
$\hat\delta(q_0,1001101)=\{q_0,q_1,q_3\}$. It contains the final state $q_3$, so **1001101 is accepted**.
:::

```fa nfa
start q0
accept q3
grid 116 90
q0 @ 0 0
q1 @ 1 0
q2 @ 2 0
q3 @ 3 0
q0 -> q0 : 0,1 | loop=up
q0 -> q1 : 1 | c=0
q1 -> q2 : 0 | c=0
q2 -> q3 : 1 | c=0
run 1001101 1011 0101
yes 1001101
check 01 10 : w.endsWith("101")
```

**Meaning:** the machine accepts exactly the strings that end with 101, and 1001**101** does ✓

:::bn
প্রতিটা symbol-এর জন্য এক লাইন। Set-এর সব state-এর উত্তর union করো। কোনো state-এর উত্তর $\emptyset$ হলে সেটা কিছু যোগ করে না, বাকিগুলো চলতে থাকে।

শেষ set-এ **একটাও** final state থাকলেই accepted। বাকি state-গুলো final না হলেও সমস্যা নেই।
:::

## 2(a) | 3 marks · CO2 | nfa#design Designing an NFA
:::ask
Design NFAs accepting the following words: Batch66, CSE228, Dept, CSE, TOC.
:::

One start state and one path for each word. **CSE** is the beginning of **CSE228**, so both use the same path: mark the state after E as final and go on.

```fa nfa
start S
accept b7 c3 c6 d4 t3
grid 78 72
S @ 0 1.5
b1 @ 1 0 " "
b2 @ 2 0 " "
b3 @ 3 0 " "
b4 @ 4 0 " "
b5 @ 5 0 " "
b6 @ 6 0 " "
b7 @ 7 0 " "
c1 @ 1 1 " "
c2 @ 2 1 " "
c3 @ 3 1 " "
c4 @ 4 1 " "
c5 @ 5 1 " "
c6 @ 6 1 " "
d1 @ 1 2 " "
d2 @ 2 2 " "
d3 @ 3 2 " "
d4 @ 4 2 " "
t1 @ 1 3 " "
t2 @ 2 3 " "
t3 @ 3 3 " "
S -> b1 : B | c=0
b1 -> b2 : a | c=0
b2 -> b3 : t | c=0
b3 -> b4 : c | c=0
b4 -> b5 : h | c=0
b5 -> b6 : 6 | c=0
b6 -> b7 : 6 | c=0
S -> c1 : C | c=0
c1 -> c2 : S | c=0
c2 -> c3 : E | c=0
c3 -> c4 : 2 | c=0
c4 -> c5 : 2 | c=0
c5 -> c6 : 8 | c=0
S -> d1 : D | c=0 side=-1
d1 -> d2 : e | c=0
d2 -> d3 : p | c=0
d3 -> d4 : t | c=0
S -> t1 : T | c=0 side=-1
t1 -> t2 : O | c=0
t2 -> t3 : C | c=0
yes Batch66 CSE228 Dept CSE TOC
no CSE2 Batch Batch6 Dep CS TOCC ε CSE2288
run Batch66 CSE228 CSE Dept TOC CSE2
cap In your answer, write a name in every circle
```

Count the states: 1 start + 7 (Batch66) + 6 (CSE228) + 4 (Dept) + 3 (TOC) = **21 states**, 5 of them final.

:::tip Five separate paths are also correct
Drawing CSE as its own branch gives 24 states. An NFA allows two arrows with C from the start.
:::

:::bn
প্রতিটা word-এর জন্য একটা রাস্তা, প্রতিটা অক্ষরের জন্য একটা arrow। Word-এ 7টা অক্ষর হলে start-এর পর 7টা নতুন state।

CSE আর CSE228 একই রাস্তা দিয়ে শুরু। তাই E-এর পরের state-টা final করে দিলেই CSE accept হয়ে যায়।
:::

## 2(b) | 4 marks · CO2 | dfa-design#ranges ID ranges, dfa-design#ends Ends with, dfa-design#pairs Two conditions
:::ask
Design DFAs for the following:
(i) Valid product identifiers formatted as PRD-2XX, where XX ranges from 01 to 99. Invalid codes must be rejected.
(ii) The set of strings containing 010 at the end, over {0, 1}.
(iii) $L=\{W\mid W\text{ has an odd number of 1's and an odd number of 0's}\}$ over {0, 1}.
:::

### (i) PRD-201 to PRD-299
The part `PRD-2` is fixed: one state after each character. For XX everything is allowed except **00**. So only a first digit 0 needs its own branch.

```fa dfa=PRD-0123456789
start q0
accept q8
trap qd
grid 82 80
q0 @ 0 0
q1 @ 1 0
q2 @ 2 0
q3 @ 3 0
q4 @ 4 0
q5 @ 5 0
q6 @ 6.1 -0.6
q7 @ 6.1 0.6
q8 @ 7.2 0
qd @ 3.6 2
q0 -> q1 : P | c=0
q1 -> q2 : R | c=0
q2 -> q3 : D | c=0
q3 -> q4 : - | c=0
q4 -> q5 : 2 | c=0
q5 -> q6 : 0 | c=0
q5 -> q7 : 1-9 | c=0 side=-1
q6 -> q8 : 1-9 | c=0
q7 -> q8 : 0-9 | c=0 side=-1
q0 -> qd : other | c=0 hide
q1 -> qd : other | c=0 hide
q2 -> qd : other | c=0 hide
q3 -> qd : other | c=0 hide
q4 -> qd : other | c=0 hide
q5 -> qd : other | c=0 hide
q6 -> qd : other | c=0 hide
q7 -> qd : other | c=0 hide
q8 -> qd : other | c=.19 hide
qd -> qd : other | loop=down show=any
yes PRD-201 PRD-210 PRD-250 PRD-299
no PRD-200 PRD-300 PRD-101 PRD-2 PRD-20 PRD-2011 PRD201 PRX-201
run PRD-201 PRD-299 PRD-200 PRD-301
cap Arrows without a label mean “any other symbol”. They all lead to the trap
```

### (ii) Ends with 010
```auto ends 010
run 1010 0100 010 0101
```
After 010 the last 0 can start a new match, so $q_3\xrightarrow{1}q_2$ (the end is now 01) and $q_3\xrightarrow{0}q_1$ (the end is now 0).

### (iii) Odd 1s and odd 0s
Four states. The first letter is the parity of the 0s, the second of the 1s. Only **OO** accepts.

```fa dfa=01
start EE
accept OO
grid 140 112
EE @ 0 0
EO @ 1 0
OE @ 0 1
OO @ 1 1
EE -> EO : 1 | c=.16
EO -> EE : 1 | c=.16
OE -> OO : 1 | c=.16
OO -> OE : 1 | c=.16
EE -> OE : 0 | c=.16
OE -> EE : 0 | c=.16
EO -> OO : 0 | c=.16
OO -> EO : 0 | c=.16
run 01 0001 0011 1
check 01 10 : w.split("0").length%2===0 && w.split("1").length%2===0
```

:::bn
**(i)** শুধু **00** আটকাতে হবে (PRD-200)। প্রথম digit 0 হলে দ্বিতীয়টা 1–9, আর প্রথম digit 1–9 হলে দ্বিতীয়টা যেকোনো কিছু।

**(ii)** “at the end” মানে মিলে যাওয়ার পরও পড়া চলতে থাকবে। তাই final state থেকেও arrow লাগে, আর দেখতে হয় শেষের অংশ নতুন করে pattern শুরু করতে পারে কি না।

**(iii)** 0 পড়লে উপর–নিচ, 1 পড়লে ডান–বাম। দুটোই odd মানে শুধু OO।
:::

## 2(c) | 3 marks · CO2 | nfa-to-dfa#method Subset construction
:::ask
Convert the NFA given in 1(b) to a DFA.
:::

```subset grid=150,110
alphabet 0 1
-> q0 | q0 | q0,q1
q1 | q2 | -
q2 | - | q3
*q3 | - | -
q0 @ 0 0
q0q1 @ 1 0
q0q2 @ 2.1 0
q0q1q3 @ 3.3 0
edge q0 q0 loop=up
edge q0 q0q1 c=0
edge q0q1 q0q1 loop=up
edge q0q1 q0q2 c=0
edge q0q2 q0q1q3 c=.13
edge q0q1q3 q0q2 c=.13
edge q0q2 q0 c=.19
edge q0q1q3 q0q1 c=.3
run 1001101 1011 0101
```

| !Row | on 0 | on 1 |
|---|---|---|
| $\{q_0\}$ | $\{q_0\}$ | $\{q_0,q_1\}$ **new** |
| $\{q_0,q_1\}$ | $\{q_0\}\cup\{q_2\}$ **new** | $\{q_0,q_1\}\cup\emptyset$ |
| $\{q_0,q_2\}$ | $\{q_0\}\cup\emptyset$ | $\{q_0,q_1\}\cup\{q_3\}$ **new** |
| $\{q_0,q_1,q_3\}$ | $\{q_0\}\cup\{q_2\}\cup\emptyset$ | $\{q_0,q_1\}\cup\emptyset\cup\emptyset$ |

:::ans Answer
The DFA has **4 states**: $\{q_0\}$, $\{q_0,q_1\}$, $\{q_0,q_2\}$ and $\{q_0,q_1,q_3\}$. Only $\{q_0,q_1,q_3\}$ is final, because only it contains $q_3$.
:::

**Check:** it is the DFA for “ends with 101” ✓

:::bn
NFA-তে 4টা state, তাই DFA-তে সর্বোচ্চ $2^4=16$টা হতে পারত। কিন্তু start থেকে শুধু 4টা set-এ পৌঁছানো যায়। তাই সব 16টা লেখার দরকার নেই, নতুন set এলে তবেই row বাড়াও।
:::

## 3(a) | 3 marks · CO2 | regular-expressions#design From words to an expression
:::ask
Construct the regular expression for each language:
(i) Containing aba or bab anywhere in the string, over $\{a,b\}$.
(ii) Containing d either two or three possible positions from the beginning over the alphabet $\{b,d\}$.
(iii) Containing 101 or 010 at the end of the string, over $\{0,1\}$.
:::

**(i)** Anything, one of the two patterns, anything:

$$ (a+b)^*(aba+bab)(a+b)^* $$

**(ii)** The wording of the paper is not clear. Read it as “the 2nd **or** the 3rd symbol is d”. Write one part for each position:

$$ (b+d)\,d\,(b+d)^*+(b+d)(b+d)\,d\,(b+d)^* $$

**(iii)** Anything, then one of the two endings:

$$ (0+1)^*(101+010) $$

```recheck ab 11
(a+b)*(aba+bab)(a+b)* | w.includes("aba")||w.includes("bab")
```
```recheck bd 10
(b+d)d(b+d)*+(b+d)(b+d)d(b+d)* | w[1]==="d"||w[2]==="d"
```
```recheck 01 11
(0+1)*(101+010) | w.endsWith("101")||w.endsWith("010")
```

**Test (ii):** bd ✓, bbd ✓, ddb ✓, dbb ✗, d ✗

:::bn
“anywhere” হলে দুই পাশেই $(a+b)^*$। “at the end” হলে শুধু সামনে, পিছনে কিছু না। “or” হলে bracket-এর ভিতরে +।

(ii)-এ প্রথম symbol যেকোনো হতে পারে, তাই $(b+d)$ দিয়ে শুরু।
:::

## 3(b) | 3 marks · CO2 | re-and-automata#thompson RE to NFA
:::ask
Convert the regular expression into an NFA with ε-transitions:
(i) $(a|b)^*(ab|a^*b)$
(ii) $(ba^*)^*+bab$
:::

The bar | and the plus + both mean union.

**(i)** Star of the union, then a second union: ab on top, $a^*b$ below.

```re
expr (a+b)*(ab+a*b)
run ab aab b ba
check ab 9 : w.endsWith("b")
```

**(ii)** The plus joins two whole parts: $(ba^*)^*$ on top and bab below. So the first step is a new start with two ε-moves.

```re
expr (ba*)*+bab
run ε bab baab ab
check ab 9 : w===""||w.startsWith("b")
```

:::bn
(ii)-এ আগে দেখো সবচেয়ে বাইরের কাজটা কী। এখানে সেটা **+**, তাই প্রথমেই start থেকে দুইটা ε রাস্তা। উপরের রাস্তায় star-এর ভিতরে star, তাই back আর skip arrow মোট চারটা।
:::

## 3(c) | 4 marks · CO2 | re-and-automata#elimination State elimination
:::ask
Using the state elimination approach, convert the given NFA into its regular expression.

```fa static
start 0
accept 2 3
grid 116 90
0 @ 0 0
1 @ 1 0
2 @ 2 0
3 @ 3 0
0 -> 0 : a,b | loop=up
0 -> 1 : a | c=0
1 -> 2 : a,b | c=0
2 -> 3 : b | c=0
same ab 10 : (a+b)*a(a+b)(b+ε)
```
:::

**Step 1. Add s and f.** s –ε→ 0. There are **two** final states, so 2 –ε→ f and 3 –ε→ f. Commas become +.

```fa static
start s
accept f
grid 100 90
s @ 0 0
0 @ 1 0
1 @ 2 0
2 @ 3 0
3 @ 4 0
f @ 5 0
s -> 0 : ε | c=0
0 -> 0 : a+b | loop=up
0 -> 1 : a | c=0
1 -> 2 : a+b | c=0
2 -> 3 : b | c=0
3 -> f : ε | c=0
2 -> f : ε | c=-.27
```

**Step 2. Remove 3.** 2 → 3 → f gives $b\cdot\varepsilon=b$. The old arrow 2 → f is ε. Together: $b+\varepsilon$.

**Step 3. Remove 1.** 0 → 1 → 2 gives $a(a+b)$.

```fa static
start s
accept f
grid 128 80
s @ 0 0
0 @ 1 0
2 @ 2 0
f @ 3 0
s -> 0 : ε | c=0
0 -> 0 : a+b | loop=up
0 -> 2 : a(a+b) | c=0
2 -> f : b+ε | c=0
```

**Step 4. Remove 2.** 0 → f: $a(a+b)(b+\varepsilon)$.

**Step 5. Remove 0.** s → f: $\varepsilon\cdot(a+b)^*\cdot a(a+b)(b+\varepsilon)$.

:::ans Answer
$$ (a+b)^*a(a+b)(b+\varepsilon) $$
:::

**Check:** aa ✓ (ends in 2), ab ✓, aab ✓ (ends in 3), b ✗, a ✗. In words: the 2nd symbol from the end is a, or the 3rd from the end is a and the last one is b.

Do it in your own order:

```sim elim p=f25
```

:::bn
Final state দুইটা (2 আর 3), তাই দুইটা থেকেই নতুন f-এ ε arrow যাবে। এটা ভুলে গেলে উত্তরে $(b+\varepsilon)$-এর বদলে শুধু $b$ আসবে, আর সেটা ভুল।

প্রতিবার লিখে দেখাও কোন state বাদ দিলে, আর নতুন label কী হলো। Marks ধাপেই।
:::
