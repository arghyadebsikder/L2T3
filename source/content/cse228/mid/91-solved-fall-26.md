---
title: Solved Mid: Fall 26
short: Fall 26
key: F26
meta: Batch 68 · 25 marks · 1 hour 30 minutes
paper: https://ourdiu.com/questions/1981
desc: Powers of an alphabet, extended transition function, three DFAs with an ID range, NFA to DFA, expressions, ε-NFA and DFA to RE
---
## 1(a) | 2 marks · CO1 | introduction#power Powers of an alphabet, introduction#language Language
:::ask
Consider the alphabet $\Sigma=\{a,b,c\}$.
(i) Explain the meaning of $\Sigma^2$ by generating the corresponding strings.
(ii) Describe the difference between an alphabet set and a language.
:::

**(i)** $\Sigma^2$ is the set of **all strings of length exactly 2** over $\Sigma$. There are 3 choices for each of the 2 places, so $3^2=9$ strings:

$$ \Sigma^2=\{aa,ab,ac,\;ba,bb,bc,\;ca,cb,cc\} $$

**(ii)**

| | Alphabet $\Sigma$ | Language $L$ |
|---|---|---|
| What it holds | symbols | strings made from those symbols |
| Size | always finite, never empty | finite, infinite, or even empty |
| Relation | the building material | any subset of $\Sigma^*$ |
| Example | $\{a,b,c\}$ | $\{w\mid w\text{ starts with }a\}=\{a,aa,ab,ac,\dots\}$ |

:::bn
$\Sigma^2$ মানে ঠিক 2 দৈর্ঘ্যের সব string। প্রতিটা ঘরে 3টা option, তাই $3\times3=9$টা।

Alphabet হলো শুধু **symbol**-এর set, যেমন বর্ণমালা। Language হলো সেই symbol দিয়ে বানানো **string**-এর set, যেমন শব্দের তালিকা। Alphabet সব সময় finite, কিন্তু language infinite হতে পারে।
:::

## 1(b) | 3 marks · CO1 | nfa#extended Extended transition function
:::ask
Interpret the string “00111” using the extended transition function for the following NFA.

| δ | 0 | 1 |
|---|---|---|
| → A | {A, B} | {A} |
| B | {C} | {C} |
| C | {D} | ∅ |
| * D | {D} | {D} |
:::

Start with $\hat\delta(A,\varepsilon)=\{A\}$. For every symbol, look up **each** state of the current set and join the answers.

| !Read | How | $\hat\delta(A,\text{read})$ |
|---|---|---|
| 0 | $\delta(A,0)$ | $\{A,B\}$ |
| 00 | $\delta(A,0)\cup\delta(B,0)=\{A,B\}\cup\{C\}$ | $\{A,B,C\}$ |
| 001 | $\delta(A,1)\cup\delta(B,1)\cup\delta(C,1)=\{A\}\cup\{C\}\cup\emptyset$ | $\{A,C\}$ |
| 0011 | $\delta(A,1)\cup\delta(C,1)=\{A\}\cup\emptyset$ | $\{A\}$ |
| 00111 | $\delta(A,1)$ | $\{A\}$ |

:::ans Answer
$\hat\delta(A,00111)=\{A\}$. It does not contain the final state D, so **00111 is rejected**.
:::

Run it on the diagram:

```fa nfa
start A
accept D
grid 116 90
A @ 0 0
B @ 1 0
C @ 2 0
D @ 3 0
A -> A : 0,1 | loop=up
A -> B : 0 | c=0
B -> C : 0,1 | c=0
C -> D : 0 | c=0
D -> D : 0,1 | loop=up
run 00111 0010 101
no 00111
check 01 9 : /0.0/.test(w)
```

:::bn
এক একটা symbol পড়ো আর দেখো এখন **কোন কোন state-এ** থাকা সম্ভব। Set-এর প্রতিটা state-এর জন্য table দেখে উত্তরগুলো union করো।

শেষ set-এ final state (D) থাকলে accepted, না থাকলে rejected। এখানে শেষে শুধু $\{A\}$, তাই rejected। প্রতিটা ধাপ খাতায় লিখবে, কারণ marks ধাপের জন্য।
:::

## 2(a) | 2 marks · CO2 | nfa#design Designing an NFA
:::ask
Design NFAs for the following:
(i) To recognize the set of strings {0101, 101, 011} over the alphabet {0, 1}.
(ii) $L=\{W\mid W\text{ ends with }ab\text{ or }bab\}$ over $\Sigma=\{a,b\}$.
:::

**(i)** The language is a finite list of words. Draw one path for each word, all from the same start state.

```fa nfa
start S
accept D G J
grid 100 74
S @ 0 1
A @ 1 0
B @ 2 0
C @ 3 0
D @ 4 0
E @ 1 1
F @ 2 1
G @ 3 1
H @ 1 2
I @ 2 2
J @ 3 2
S -> A : 0 | c=0
A -> B : 1 | c=0
B -> C : 0 | c=0
C -> D : 1 | c=0
S -> E : 1 | c=0
E -> F : 0 | c=0
F -> G : 1 | c=0
S -> H : 0 | c=0 side=-1
H -> I : 1 | c=0
I -> J : 1 | c=0
run 0101 101 011 01
check 01 6 : ["0101","101","011"].includes(w)
cap Top: 0101. Middle: 101. Bottom: 011
```

**(ii)** Stay in S as long as you like, then guess that the ending starts now. One branch for ab, one for bab.

```fa nfa
start S
accept B E
grid 110 80
S @ 0 0.5
A @ 1 0
B @ 2 0
C @ 1 1
D @ 2 1
E @ 3 1
S -> S : a,b | loop=up
S -> A : a | c=0
A -> B : b | c=0
S -> C : b | c=0 side=-1
C -> D : a | c=0
D -> E : b | c=0
run aab bab aba
check ab 9 : w.endsWith("ab")||w.endsWith("bab")
```

:::tip A shorter answer is also correct
Every string that ends with **bab** also ends with **ab**. So the lower branch adds nothing, and S → A → B alone accepts the same language. Say this in one line if you draw only three states.
:::

:::bn
NFA-তে trap বা ফিরে যাওয়ার arrow আঁকতে হয় না। নির্দিষ্ট কয়েকটা word হলে প্রতিটা word-এর জন্য start থেকে আলাদা একটা রাস্তা আঁকো।

“ends with” হলে start state-এ সব symbol-এর loop দাও, তারপর pattern-টা আঁকো। শেষ state-এ আর কোনো arrow থাকবে না।
:::

## 2(b) | 5 marks · CO2 | dfa-design#pairs Two conditions, dfa-design#not-contains Does not contain, dfa-design#ranges ID ranges
:::ask
Design DFAs for the following:
(i) $L=\{W\mid W\text{ has an even number of a's or an odd number of b's}\}$ over $\{a,b\}$.
(ii) The set of all strings that do not contain 00 over $\{0,1\}$.
(iii) To verify employee IDs ranging from FACULTY-001 to FACULTY-982. The DFA should accept all valid IDs in this range and reject IDs below FACULTY-001 or above FACULTY-982. Construct only the transition diagram.
:::

### (i) Even a’s or odd b’s
Remember two facts: is the number of a’s even or odd, and is the number of b’s even or odd? That is four states. The first letter is for a, the second for b.

```fa dfa=ab
start EE
accept EE EO OO
grid 140 112
EE @ 0 0
EO @ 1 0
OE @ 0 1
OO @ 1 1
EE -> EO : b | c=.16
EO -> EE : b | c=.16
OE -> OO : b | c=.16
OO -> OE : b | c=.16
EE -> OE : a | c=.16
OE -> EE : a | c=.16
EO -> OO : a | c=.16
OO -> EO : a | c=.16
run aab a ab ε
check ab 10 : w.split("a").length%2===1 || w.split("b").length%2===0
```

“Even a’s” accepts EE and EO. “Odd b’s” accepts EO and OO. With **or**, take them all: EE, EO, OO. Only **OE** (odd a’s and even b’s) rejects.

### (ii) No 00
Remember whether the last symbol was a 0. A second 0 in a row goes to the trap.

```auto lacks 00
run 0101 1001 ε 10
```

### (iii) FACULTY-001 to FACULTY-982
**Part 1. The fixed letters.** One state after each correct character. Any other symbol goes to the trap $q_d$.

```fa static
start q0
trap qd
grid 74 92
q0 @ 0 0
q1 @ 1 0
q2 @ 2 0
q3 @ 3 0
q4 @ 4 0
q5 @ 5 0
q6 @ 6 0
q7 @ 7 0
q8 @ 8 0
qd @ 3.5 1.35
q0 -> q1 : F | c=0
q1 -> q2 : A | c=0
q2 -> q3 : C | c=0
q3 -> q4 : U | c=0
q4 -> q5 : L | c=0
q5 -> q6 : T | c=0
q6 -> q7 : Y | c=0
q7 -> q8 : - | c=0
q0 -> qd : other | c=0 hide
q1 -> qd : other | c=0 hide
q2 -> qd : other | c=0 hide
q3 -> qd : other | c=0 hide
q4 -> qd : other | c=0 hide
q5 -> qd : other | c=0 hide
q6 -> qd : other | c=0 hide
q7 -> qd : other | c=0 hide
qd -> qd : other | loop=down show=any
cap Arrows without a label mean “any other symbol”
```

**Part 2. The three digits,** starting from $q_8$. Look at one digit at a time. Only the edges of the range need their own branch.

- First digit **0**: the number is at least 001, so 000 must fail.
- First digit **1 to 8**: any two digits may follow.
- First digit **9**: the second digit may be 0 to 7 (then anything), or **8** (then only 0, 1 or 2).

```fa dfa=0123456789 static
start q8
accept q15
trap qd qe
grid 128 100
q8 @ 0 1
q9 @ 1 0
q10 @ 1 1
q11 @ 1 2
q12 @ 2.1 0
q13 @ 2.1 1
q14 @ 2.1 2
q15 @ 3.2 1
qe @ 3.2 0 "qd"
qd @ 3.2 2 "qd"
q8 -> q9 : 0 | c=0
q8 -> q10 : 1-8 | c=0
q8 -> q11 : 9 | c=0 side=-1
q9 -> q12 : 0 | c=0
q9 -> q13 : 1-9 | c=0
q10 -> q13 : 0-9 | c=0
q11 -> q13 : 0-7 | c=0
q11 -> q14 : 8 | c=0
q11 -> qd : 9 | c=-.22
q12 -> q15 : 1-9 | c=0
q12 -> qe : 0 | c=0
q13 -> q15 : 0-9 | c=0
q14 -> q15 : 0-2 | c=0
q14 -> qd : 3-9 | c=0
q15 -> qd : 0-9 | c=0
qd -> qd : 0-9 | loop=right
qe -> qe : 0-9 | loop=right
check 0123456789 4 : w.length===3 && +w>=1 && +w<=982
cap The trap is drawn twice to keep the arrows short. Any symbol that is not a digit also goes there
```

Test the complete machine:

```fa tester
start q0
accept q15
trap qd
grid 40 40
q0 @ 0 0
q1 @ 1 0
q2 @ 2 0
q3 @ 3 0
q4 @ 4 0
q5 @ 5 0
q6 @ 6 0
q7 @ 7 0
q8 @ 8 0
q9 @ 9 0
q10 @ 10 0
q11 @ 11 0
q12 @ 12 0
q13 @ 13 0
q14 @ 14 0
q15 @ 15 0
qd @ 16 0
q0 -> q1 : F
q0 -> qd : other
q1 -> q2 : A
q1 -> qd : other
q2 -> q3 : C
q2 -> qd : other
q3 -> q4 : U
q3 -> qd : other
q4 -> q5 : L
q4 -> qd : other
q5 -> q6 : T
q5 -> qd : other
q6 -> q7 : Y
q6 -> qd : other
q7 -> q8 : -
q7 -> qd : other
q8 -> q9 : 0
q8 -> q10 : 1-8
q8 -> q11 : 9
q8 -> qd : other
q9 -> q12 : 0
q9 -> q13 : 1-9
q9 -> qd : other
q10 -> q13 : 0-9
q10 -> qd : other
q11 -> q13 : 0-7
q11 -> q14 : 8
q11 -> qd : 9,other
q12 -> q15 : 1-9
q12 -> qd : 0,other
q13 -> q15 : 0-9
q13 -> qd : other
q14 -> q15 : 0-2
q14 -> qd : 3-9,other
q15 -> qd : other
qd -> qd : other
yes FACULTY-001 FACULTY-009 FACULTY-010 FACULTY-100 FACULTY-899 FACULTY-900 FACULTY-979 FACULTY-980 FACULTY-982
no FACULTY-000 FACULTY-983 FACULTY-990 FACULTY-999 FACULTY-98 FACULTY-0001 FACULTY001 FACULTYX
run FACULTY-001 FACULTY-982 FACULTY-983 FACULTY-000
```

:::ans Check the edges
001 ✓ · 000 ✗ · 899 ✓ · 979 ✓ · 982 ✓ · 983 ✗ · 990 ✗
:::

:::bn
**(i)** “or” থাকলে দুইটা condition-এর একটাও সত্যি হলেই accept। চারটা state-এর ছবি সব সময় একই, শুধু final state বদলায়। এখানে শুধু OE বাদ।

**(ii)** 00 পেলেই আর বাঁচার উপায় নেই, তাই trap।

**(iii)** বড় দেখালেও সহজ। অক্ষরগুলো একটা সোজা লাইন। Digit-এর বেলায় শুধু সীমানা দেখো: প্রথম digit 0 হলে 000 আটকাও, আর 9 হলে 982-এর পর আটকাও। মাঝের সব সংখ্যার জন্য একটা রাস্তাই যথেষ্ট।
:::

## 2(c) | 3 marks · CO2 | nfa-to-dfa#method Subset construction
:::ask
Convert the NFA given in 1(b) into a DFA.
:::

Start with {A}. For each symbol join the answers of all states in the set. Every new set becomes a new row.

```subset grid=122,104
alphabet 0 1
-> A | A,B | A
B | C | C
C | D | -
*D | D | D
A @ 0 0
AB @ 1.1 0
ABC @ 2.4 0
ABCD @ 3.8 0
AC @ 1.8 1.1
ABD @ 3.1 1.1
ACD @ 4.5 1.1
AD @ 3.8 2.2
edge A A loop=up
edge A AB c=0
edge AB ABC c=0
edge AB AC c=0 side=-1
edge ABC ABCD c=0
edge ABC AC c=0
edge ABCD ABCD loop=up
edge ABCD ACD c=0
edge AC ABD c=0
edge AC A c=0 side=1
edge ABD ABCD c=0
edge ABD ACD c=.14
edge ACD ABD c=.14
edge ACD AD c=0
edge AD ABD c=0
edge AD AD loop=down
run 00111 0010 101
```

**Two rows in detail**
- $\{A,B\}$ on 0: $\delta(A,0)\cup\delta(B,0)=\{A,B\}\cup\{C\}=\{A,B,C\}$. On 1: $\{A\}\cup\{C\}=\{A,C\}$.
- $\{A,C\}$ on 0: $\{A,B\}\cup\{D\}=\{A,B,D\}$. On 1: $\{A\}\cup\emptyset=\{A\}$.

:::ans Answer
The DFA has **8 states**. The start state is {A}. Final states are all sets that contain D: {A,B,C,D}, {A,B,D}, {A,C,D} and {A,D}.
:::

**Check:** 00111 gives A → AB → ABC → AC → A → A, not final, the same result as in 1(b) ✓

:::bn
প্রথম row {A}। যতবার নতুন কোনো set আসবে, ততবার নতুন row যোগ করো। নতুন set আসা বন্ধ হলে কাজ শেষ।

Final state কোনগুলো? যে set-এর ভিতরে D আছে, সেগুলো **সবগুলো**।
:::

## 3(a) | 3 marks · CO2 | regular-expressions#design From words to an expression
:::ask
Construct the regular expressions for the following languages over $\{0,1\}$:
(i) All strings that start with 0 and end with 01.
(ii) All strings that contain 1011 as a substring in the middle.
(iii) All strings where the number of 1’s is divisible by three.
:::

**(i)** Usually 0, anything, 01. But the short string **01** itself also starts with 0 and ends with 01, so it must be added:

$$ 0(0+1)^*01+01 $$

**(ii)** Anything, 1011, anything:

$$ (0+1)^*1011(0+1)^* $$

If your teacher reads “in the middle” as *at least one symbol on each side*, write $(0+1)(0+1)^*1011(0+1)^*(0+1)$.

**(iii)** Make one block with exactly three 1s and repeat it. The $0^*$ in front covers strings without any 1.

$$ 0^*(10^*10^*10^*)^* $$

```recheck 01 11
0(0+1)*01+01 | w.startsWith("0")&&w.endsWith("01")
(0+1)*1011(0+1)* | w.includes("1011")
(0+1)(0+1)*1011(0+1)*(0+1) | w.slice(1,-1).includes("1011")
0*(10*10*10*)* | (w.split("1").length-1)%3===0
```

**Test (iii):** ε ✓, 000 ✓, 111 ✓, 0101001 ✓, 11 ✗, 1111 ✗

:::bn
(i)-এ ফাঁদ হলো ছোট string **01**। $0(0+1)^*01$ লিখলে সবচেয়ে ছোট string হয় 001, তাই 01 আলাদা করে যোগ করতে হয়।

(iii)-এ 0টা 1-ও তিন দিয়ে ভাগ যায়, তাই ε আর 000 accept হতে হবে। একটা block-এ ঠিক তিনটা 1 রাখো, তারপর star দাও।
:::

## 3(b) | 3 marks · CO2 | re-and-automata#thompson RE to NFA
:::ask
Convert the RE into an NFA with ε-transitions over $\{a,b\}$:
(i) $(a+b)^*bab^*$
(ii) $((ba^*)^*+a)^*bb$
:::

Build from the inside to the outside. Union: two branches with ε. Star: one ε **back** to repeat and one ε **around** to skip.

**(i)** $(a+b)^*$, then b, then a, then $b^*$.

```re
expr (a+b)*bab*
run ba aabab bab b
check ab 9 : /^[ab]*bab*$/.test(w)
```

**(ii)** Inside first: $a^*$, then $ba^*$, then its star. Put $a$ in the other branch of the union. Star the whole bracket. Then b, b.

```re
expr ((ba*)*+a)*bb
run bb aabb babb ab
check ab 9 : w.endsWith("bb")
```

**Check (ii):** the bracket can produce b and a in any order, so $((ba^*)^*+a)^*=(a+b)^*$. The language is “ends with bb” ✓

:::bn
ভিতর থেকে শুরু করো। প্রতিটা star-এর জন্য দুইটা ε মনে রাখো: একটা **পিছনে ফেরার** (আবার করার জন্য), একটা **পাশ কাটানোর** (শূন্যবারের জন্য)। এই দুইটার একটা বাদ গেলে marks কাটা যাবে।

Question যেভাবে দেওয়া, সেভাবেই আঁকো। আগে simplify করে ফেললে construction দেখানো হয় না।
:::

## 3(c) | 4 marks · CO2 | re-and-automata#elimination State elimination
:::ask
Convert the DFA into an equivalent RE.

```fa static
start s0
accept s2
grid 122 100
s0 @ 0 0
s1 @ 1 0
s2 @ 2 0
s3 @ 3 0
s0 -> s1 : 0 | c=0
s1 -> s2 : 1 | c=0
s0 -> s2 : 1 | c=-.24
s1 -> s3 : 0 | c=.24
s2 -> s3 : 0,1 | c=0
s3 -> s3 : 0,1 | loop=right
same 01 9 : 01+1
```
:::

**Step 1. Delete the trap.** From $s_3$ no final state can be reached. It adds nothing, so remove it with all its arrows.

**Step 2. Add s and f.** s –ε→ $s_0$ and $s_2$ –ε→ f.

```fa static
start s
accept f
grid 112 84
s @ 0 0
s0 @ 1 0
s1 @ 2 0
s2 @ 3 0
f @ 4 0
s -> s0 : ε | c=0
s0 -> s1 : 0 | c=0
s1 -> s2 : 1 | c=0
s0 -> s2 : 1 | c=-.26
s2 -> f : ε | c=0
```

**Step 3. Remove $s_1$.** The path $s_0\to s_1\to s_2$ gives $0\cdot1$. The old direct arrow is 1. Together: $01+1$.

```fa static
start s
accept f
grid 124 60
s @ 0 0
s0 @ 1 0
s2 @ 2.2 0
f @ 3.2 0
s -> s0 : ε | c=0
s0 -> s2 : 01+1 | c=0
s2 -> f : ε | c=0
```

**Step 4. Remove $s_0$ and $s_2$.** Only ε is added: $\varepsilon\,(01+1)\,\varepsilon$.

:::ans Answer
$$ 01+1=(0+\varepsilon)1 $$
:::

**Check:** the DFA accepts only 1 and 01. Every longer string falls into $s_3$ ✓

Try it in another order. The answer stays the same.

```sim elim p=f26
```

:::bn
$s_3$ একটা trap: ওখান থেকে final state-এ যাওয়া যায় না, তাই প্রথমেই বাদ।

এরপর যে state বাদ দেবে, তার **ঢোকার label × (loop)* × বের হওয়ার label** লিখে পুরনো সরাসরি arrow-এর সাথে + দিয়ে যোগ করো। এখানে $s_1$ বাদ দিলে $0\cdot1$, আর সরাসরি 1 ছিল, তাই $01+1$।
:::
