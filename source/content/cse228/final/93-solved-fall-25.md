---
title: Solved Final: Fall 25
short: Fall 25
key: F25
meta: Batch 66 · 40 marks · 2 hours
paper: https://ourdiu.com/questions/329
desc: Postfix grammar, equal numbers of a and b, simplification and CNF, pumping lemma, a 1:2:1 Turing machine, a 3:1 PDA and ID traces
---
## 1(a) | 6 marks · CO3 | derivations-and-parse-trees#lmd Leftmost and rightmost, ambiguity#method Ambiguity in the exam
:::ask
Consider the following context-free grammar (CFG):
```cfg PX
S -> SSO | T
O -> + | − | * | /
T -> x | y | z
trees xy−yxz+*/ 1
```
Analyze the given CFG for the input string `xy−yxz+*/`. Perform the following:

i. Leftmost derivation
ii. Rightmost derivation
iii. Based on both derivations, infer whether the grammar is ambiguous or unambiguous for this input string, with a parse tree.
:::

**Plan:** this grammar makes **postfix** notation: first the two operands, then the operator. Read the string from the end: the last operator `/` joins two parts.

| Part | Means |
|---|---|
| `xy−` | $x-y$ |
| `xz+` | $x+z$ |
| `yxz+*` | $y*(x+z)$ |
| `xy−yxz+*/` | $(x-y)\,/\,(y*(x+z))$ |

So the first step is $S\Rightarrow SSO$, where the first S makes `xy−` and the second makes `yxz+*`.

**i and ii. The two derivations**

```derive PX w=xy−yxz+*/
```

Each has 18 steps: 4 times $S\to SSO$, 5 times $S\to T$, 5 times a letter and 4 times an operator.

**iii. Parse tree**

```ptree PX w=xy−yxz+*/ count=1 gap=10 vh=44 t1="The only parse tree"
cap Leaves: x y − y x z + * / ✓
```

The LMD and the RMD give **the same tree**. Is there a second one? No:

- The last letter of the string is an operator, so the first step must be $S\to SSO$ with $O\to/$.
- In postfix notation every operator takes exactly the **two complete operands directly before it**. For `/` these are `yxz+*` and before that `xy−`. There is no other place to cut.
- The same argument holds inside each part.

:::ans Answer
The input has exactly one parse tree, so the grammar is **unambiguous** for `xy−yxz+*/`.
:::

:::note This is the strength of postfix
$S\to S\,O\,S$, the usual infix form, is ambiguous. $S\to S\,S\,O$ never is. That is why postfix notation needs no brackets.
:::

:::bn
LMD আর RMD-এর লাইনগুলো আলাদা, তবু tree **একটাই**। তাই unambiguous। "দুইটা derivation আলাদা, তাই ambiguous", এটা ভুল যুক্তি।

Postfix-এ operator সব সময় তার **ঠিক আগের দুইটা** সম্পূর্ণ অংশের উপর কাজ করে, তাই ভাগ করার একটাই উপায়।
:::

## 1(b) | 4 marks · CO3 | context-free-grammars#templates Templates, context-free-grammars#re Regular expression to CFG
:::ask
i. Design a set of production rules for a language that generates strings over $\{a,b\}$ where the number of a's is equal to the number of b's.
ii. Derive the following regular expression into a CFG: $0^*101(0+1)^*$
:::

**i. Equal number of a's and b's, in any order**

```cfg EQ
S -> aSbS | bSaS | ε
check ab 10 : w.split('a').length === w.split('b').length
```

**Why it works.** Every rule adds exactly one a and one b, so the numbers are always equal. And every such string can be made: if it starts with a, go right until the a's and b's are balanced for the first time. The letter there must be a b. Between the two letters, and after them, the numbers are equal again. That is $a\,S\,b\,S$. A string that starts with b works the same way with $b\,S\,a\,S$.

Test with $abba$: $S\Rightarrow aSbS\Rightarrow abS\Rightarrow abbSaS\Rightarrow abbaS\Rightarrow abba$ ✓

**ii. The regular expression**
A star, the fixed letters $101$, and another star:

```cfg R3
S -> A101B
A -> 0A | ε
B -> 0B | 1B | ε
check 01 10 : /^0*101[01]*$/.test(w)
```

:::ans Answer
i. $S\to aSbS\mid bSaS\mid\varepsilon$
ii. $S\to A101B,\quad A\to0A\mid\varepsilon,\quad B\to0B\mid1B\mid\varepsilon$
:::

:::bn
প্রথমটায় $S\to aSb$ লিখলে শুধু $a^nb^n$ আসবে, $abab$ বা $ba$ আসবে না। প্রশ্নে "any order" না থাকলেও "equal number" মানে যেকোনো ক্রম। তাই দুই জায়গায় $S$ দরকার: জোড়ার মাঝখানে আর জোড়ার পরে।
:::

## 2 | 10 marks · CO3 | simplification#epsilon Step 1, simplification#unit Step 2, simplification#useless Step 3, normal-forms#convert Conversion to CNF
:::ask
Consider the following CFG:
```cfg G0
S -> AB | aS | B
A -> aA | ε
B -> bB | C
C -> a | ε
D -> dD
nullable A C | B | S
```
For the given grammar, perform the following transformations:
i. Eliminate all epsilon (ε) productions.
ii. Remove all unit productions from the grammar.
iii. Identify and eliminate all useless symbols.
iv. Convert the simplified grammar into Chomsky normal form (CNF).
:::

### i. Null productions
| Round | New nullable variable | Because |
|---|---|---|
| 1 | A, C | $A\to\varepsilon$, $C\to\varepsilon$ |
| 2 | B | $B\to C$ |
| 3 | S | $S\to B$ |

D is not nullable. With and without them:

- $AB$ gives $AB\mid A\mid B$. $\ aS$ gives $aS\mid a$.
- $aA$ gives $aA\mid a$. $\ bB$ gives $bB\mid b$.

S is nullable, so ε is in the language and the start symbol keeps $S\to\varepsilon$.

```cfg G1 title="After step i" marks
S -> AB | +A | aS | +a | B | +ε
A -> aA | +a | -ε
B -> bB | +b | C
C -> a | -ε
D -> dD
same G0 8
is noeps
units S : A B C
units B : C
```

### ii. Unit productions
$S\to A$, $S\to B$ and $B\to C$. So S reaches A, B and C, and B reaches C.

- B takes $a$ from C.
- S takes $aA\mid a$ from A and $bB\mid b$ from B. The rule $a$ from C is already there.

```cfg G2 title="After step ii" marks
S -> AB | aS | a | +aA | +bB | +b | ε
A -> aA | a
B -> bB | b | +a
C -> a
D -> dD
same G0 8
is noeps nounit
gen S A B C
reach S A B
```

### iii. Useless symbols
- **Generating:** S, A, B and C have rules with terminals only. D has only $dD$, which never ends. Delete D.
- **Reachable:** S uses A and B. Nobody uses C any more, because $B\to C$ is gone. Delete C.

```cfg G3 title="After step iii"
S -> AB | aS | a | aA | bB | b | ε
A -> aA | a
B -> bB | b | a
same G0 8
is noeps nounit useful
```

### iv. Chomsky normal form
a and b stand inside longer rules: take $X\to a$ and $Y\to b$. No right side is longer than two, so nothing has to be cut.

```cfg G4 title="Final grammar in CNF"
S -> AB | XS | XA | YB | a | b | ε
A -> XA | a
B -> YB | a | b
X -> a
Y -> b
same G0 8
is cnf useful
```

:::ans Answer
The grammar above. Every rule has two variables or one terminal, and only the start symbol has ε.
:::

:::note The strict form
In $S\to XS$ the start symbol stands on a right side. If your teacher does not allow that together with $S\to\varepsilon$, add a new start symbol $S_0$ and take the ε away from S:
```cfg G5 hide
Z -> AB | XS | XA | YB | a | b | ε
S -> AB | XS | XA | YB | a | b
A -> XA | a
B -> YB | a | b
X -> a
Y -> b
same G0 8
is cnf useful
```
$$ S_0\to AB\mid XS\mid XA\mid YB\mid a\mid b\mid\varepsilon \qquad S\to AB\mid XS\mid XA\mid YB\mid a\mid b $$
:::

:::bn
এখানে দুইজন বাদ যায়, দুই রকম কারণে। **D** বাদ, কারণ $D\to dD$ কখনো শেষ হয় না। **C** বাদ, কারণ unit production সরানোর পরে C-তে আর কেউ যায় না। কারণসহ লিখলে পুরো নম্বর।
:::

## 3(a) | 5 marks · CO4 | pumping-lemma#pattern The proof line by line, pumping-lemma#anbn Example 1
:::ask
Determine, with proper evaluation and justification, whether the following language is regular or not using the pumping lemma: $L=\{x^ny^{2n}\mid n\ge1\}$
:::

The y's must be exactly twice as many as the x's. A DFA cannot count without a limit, so we expect **not regular**.

(Here x and y are **letters** of the alphabet. To avoid confusion we call the three parts of the lemma $u,v,w$, as in your slides.)

**1. Assume** that $L$ is regular, with pumping length $p$.

**2. Choose** $s=x^py^{2p}$. It is in $L$, and $|s|=3p\ge p$.

**3. Cut.** The lemma gives $s=uvw$ with $|uv|\le p$, $|v|\ge1$ and $uv^iw\in L$ for all $i\ge0$.

```fig split
row x,p,4 y,2p,8
cut u,1.4 v,1.2,hot w,9.4
cap The first p letters are all x, so u and v are made of x only.
```

So $v=x^k$ with $1\le k\le p$.

**4. Pump** with $i=2$:

$$ uv^2w=x^{p+k}\,y^{2p} $$

**5. Count.** For $p+k$ x's a string of $L$ needs $2(p+k)=2p+2k$ y's. There are only $2p$, and $2k\ge2$. So $uv^2w\notin L$.

:::ans Answer
This is a contradiction for every possible cut. So $L=\{x^ny^{2n}\mid n\ge1\}$ is **not regular**. $\blacksquare$
:::

It **is** context-free, though: $S\to xSyy\mid xyy$.

:::bn
এই প্রশ্নে alphabet-এর অক্ষরই x আর y। তাই lemma-র ভাগগুলোর নাম $x,y,z$ দিলে গুলিয়ে যায়। $u,v,w$ নাও, slide-এও তাই আছে।
:::

## 3(b) | 5 marks · CO4 | turing-machines#recipe The marking recipe, turing-machines#three Three blocks
:::ask
Design a Turing machine that recognizes the language $L=\{x^ny^{2n}z^n\mid n\ge1\}$.
:::

**Plan:** the ratio is 1 : 2 : 1. In one round mark one x with X, **two** y's with Y and one z with Z. Then run back to the last X.

```tm T
start q0
accept q6
grid 158 112
q0 @ 0 0
q1 @ 1 0
q2 @ 2 0
q3 @ 3 0
q4 @ 1.5 1.1
q5 @ 0 1.75
q6 @ 1 1.95
q0 -> q1 : x/X, R
q1 -> q1 : x, R ; Y, R | loop=up
q1 -> q2 : y/Y, R
q2 -> q3 : y/Y, R
q3 -> q3 : y, R ; Z, R | loop=up
q3 -> q4 : z/Z, L | c=0
q4 -> q4 : x, L ; y, L ; Y, L ; Z, L | loop=down
q4 -> q0 : X, R | c=0
q0 -> q5 : Y, R | c=0 side=-1
q5 -> q5 : Y, R ; Z, R | loop=down
q5 -> q6 : B, R | c=0
run xyyz xxyyyyzz xyz xyyzz
check xyz 9 : w => { const k = w.match(/^(x+)(y+)(z+)$/); return !!k && k[2].length === 2 * k[1].length && k[3].length === k[1].length }
sweep x y z : 0..5 0..11 0..6 : (i, j, k) => i >= 1 && j === 2 * i && k === i
```

| State | Its job |
|---|---|
| $q_0$ | mark the next x. If a Y comes instead, all x's are done: go and check |
| $q_1$ | run right over x's and Y's, mark the first y |
| $q_2$ | mark the second y |
| $q_3$ | run right over y's and Z's, mark one z, turn around |
| $q_4$ | run left to the last X, step right |
| $q_5$ | only Y's and Z's may be left until the blank |
| $q_6$ | accept |

```delta T sym=xyzXYZB
```

**Trace for** $xyyz$ ($n=1$):

```ids T xyyz
expect yes
```

**The tape for** $n=2$:

```tape T xxyyyyzz
0 | Round 1 begins.
7 | One x, two y's and one z are marked. The head turns around.
13 | Back at the last X, one step right. Round 2 begins.
end | Everything is marked. Accepted.
```

:::ans Answer
$M=(\{q_0,\dots,q_6\},\{x,y,z\},\{x,y,z,X,Y,Z,B\},\delta,q_0,B,\{q_6\})$ with the transitions above.
:::

If a y or a z is missing, the machine gets stuck in $q_1$, $q_2$ or $q_3$. If one is left over, it gets stuck in $q_5$. So only the ratio 1 : 2 : 1 is accepted.

:::bn
প্রতি round-এ একটা x, **দুইটা** y, একটা z। দুইটা y কাটতে দুইটা state লাগে ($q_1$ আর $q_2$)। শেষে $q_5$ দেখে কিছু বাকি আছে কি না। বাকি থাকলে সেই অক্ষরের জন্য কোনো move নেই, তাই reject।
:::

## 4(a) | 6 marks · CO4 | pda-design#recipe Any ratio, pushdown-automata#id Instantaneous descriptions
:::ask
After designing the pushdown automaton (PDA) for the language $L=\{a^{3n}b^n\mid n\ge1\}$, evaluate whether the string “aaaaaaaaabbb” is accepted or not in the PDA.
:::

**Plan:** three a's pay for one b. Count the a's in groups of three with three states, and push **one** A after every third a. Then each b pops one A.

```pda P3
start q0
accept q4
grid 172 112
q0 @ 0 0
q1 @ 0 1.15
q2 @ 1 1.15
q3 @ 1 0
q4 @ 2 0
q0 -> q1 : a, Z0 → Z0 ; a, A → A | c=0 side=-1
q1 -> q2 : a, Z0 → Z0 ; a, A → A | c=0 side=-1
q2 -> q0 : a, Z0 → AZ0 ; a, A → AA | c=0 side=-1
q0 -> q3 : b, A → ε
q3 -> q3 : b, A → ε | loop=up
q3 -> q4 : ε, Z0 → Z0
run aaaaaaaaabbb aaab aaaabb aaabb aab
check ab 12 : w => { const k = w.match(/^(a+)(b+)$/); return !!k && k[1].length === 3 * k[2].length }
```

| State | Meaning |
|---|---|
| $q_0$ | the number of a's so far is 0, 3, 6, … |
| $q_1$ | 1, 4, 7, … |
| $q_2$ | 2, 5, 8, … |
| $q_3$ | reading b's, popping |
| $q_4$ | final state |

$M=(\{q_0,\dots,q_4\},\{a,b\},\{A,Z_0\},\delta,q_0,Z_0,\{q_4\})$

```delta P3
```

**IDs for** $aaaaaaaaabbb$ (9 a's and 3 b's):

```ids P3 aaaaaaaaabbb
expect yes
```

:::ans Answer
All input is read and $q_4$ is a final state, so $aaaaaaaaabbb$ **is accepted**. Here $n=3$: nine a's push three A's, three b's pop them ✓
:::

A b can only be read in $q_0$ or $q_3$. So if the number of a's is not a multiple of 3, the machine is stuck at the first b.

:::more Another way: pop three A's for each b
Push one A for every a. For each b, pop one A while reading it and two more with ε-moves.
```pda P3b
start q0
accept q4
grid 172 112
q0 @ 0 0
q1 @ 1 0
q2 @ 1 1.1
q3 @ 2 0
q4 @ 3 0
q0 -> q0 : a, Z0 → AZ0 ; a, A → AA | loop=up
q0 -> q1 : b, A → ε
q1 -> q2 : ε, A → ε | c=0 side=-1
q2 -> q3 : ε, A → ε | c=0 side=-1
q3 -> q1 : b, A → ε | c=0
q3 -> q4 : ε, Z0 → Z0
run aaab aaaaaabb aaabb
check ab 12 : w => { const k = w.match(/^(a+)(b+)$/); return !!k && k[1].length === 3 * k[2].length }
```
Both machines accept the same language. Use the one that you find easier to explain.
:::

:::bn
দুইভাবে করা যায়: (1) তিনটা a পড়ে **একটা** push, একটা b-তে একটা pop। (2) প্রতি a-তে একটা push, একটা b-তে **তিনটা** pop। প্রথমটায় trace ছোট হয়, stack-ও ছোট থাকে।
:::

## 4(b) | 4 marks · CO4 | pushdown-automata#id Instantaneous descriptions, pushdown-automata#accept When does a PDA accept
:::ask
Consider the following PDA: $P=(\{q_0,q_1,q_2,q_3,q_4,f\},\{0,1\},\{Z_0,A,B\},\delta,q_0,Z_0,\{f\})$. The transition functions are given below:

```rules P4
q0 0 Z0 = q1 AAZ0
q1 0 A = q1 AAA
q2 0 B = q3 ε
q3 ε B = q2 ε
q0 1 Z0 = q2 BZ0
q1 1 A = q1 ε
q2 1 B = q2 BB
q3 ε Z0 = q1 AZ0
q0 ε Z0 = f ε
q1 ε Z0 = q0 Z0
q2 ε Z0 = q0 Z0
q3 1 Z0 = q2 BZ0
```

Evaluate the execution of the given PDA and provide the sequence of instantaneous descriptions (IDs) to demonstrate that the strings “101” and “011” are accepted or not accepted by $L(P)$.
:::

```pda P4
start q0 up
accept f
grid 210 145
q0 @ 1 0
f @ 2 0
q1 @ 0 1
q2 @ 2 1
q3 @ 1 2
q0 -> q1 : 0, Z0 → AAZ0 #1 | c=.1
q1 -> q1 : 0, A → AAA #2 ; 1, A → ε #6 | loop=left
q2 -> q3 : 0, B → ε #3 | c=.1
q3 -> q2 : ε, B → ε #4 ; 1, Z0 → BZ0 #12 | c=.1 t=.4
q0 -> q2 : 1, Z0 → BZ0 #5 | c=.1
q2 -> q2 : 1, B → BB #7 | loop=right
q3 -> q1 : ε, Z0 → AZ0 #8 | c=0
q0 -> f : ε, Z0 → ε #9
q1 -> q0 : ε, Z0 → Z0 #10 | c=.1
q2 -> q0 : ε, Z0 → Z0 #11 | c=.1 t=.6
run 101 011 110 01 0
yes 101 011 110 ε 001111 110110
no 0 1 01 10 111 0011
```

(The question also lists $q_4$, but no transition uses it.)

**String 101**

```ids P4 101
expect yes
```

All input is read and the state is $f$. **101 is accepted.**

**String 011**

```ids P4 011
expect yes
```

All input is read and the state is $f$. **011 is accepted.**

:::ans Answer
Both **101** and **011** are accepted.
:::

**What is the machine counting?** Look at the stack symbols:

| On the stack | Meaning |
|---|---|
| A | one more **1** is still needed. Every 0 needs two 1's, so rule 1 pushes AA |
| B | one 1 too many so far. A later 0 uses up two of them (rules 3 and 4) |
| only $Z_0$ | balanced: there are twice as many 1's as 0's |

So rules 1 to 11 accept exactly the strings with **twice as many 1's as 0's**. In 101 and 011 there is one 0 and two 1's ✓

:::more A closer look at rule 12
In $q_3$ with $Z_0$ on top, one 1 is still missing for the last 0. Rule 8 handles this correctly: it writes A. Rule 12 is a second choice. It reads a 1 but counts it as a **surplus**, so the missing 1 is forgotten.

Neither 101 nor 011 needs rule 12. But with it the machine also accepts a few strings that do not have twice as many 1's, for example $10101$ with two 0's and three 1's. Without rule 12 the language is exactly “twice as many 1's as 0's”.
```pda P5 hide
start q0
accept f
q0 -> q1 : 0, Z0 → AAZ0 #1
q1 -> q1 : 0, A → AAA #2 ; 1, A → ε #6
q2 -> q3 : 0, B → ε #3
q3 -> q2 : ε, B → ε #4
q0 -> q2 : 1, Z0 → BZ0 #5
q2 -> q2 : 1, B → BB #7
q3 -> q1 : ε, Z0 → AZ0 #8
q0 -> f : ε, Z0 → ε #9
q1 -> q0 : ε, Z0 → Z0 #10
q2 -> q0 : ε, Z0 → Z0 #11
check 01 12 : w => { const o = w.split('1').length - 1; return o === 2 * (w.length - o) }
```
:::

:::bn
**A মানে ধার**: আরও একটা 1 দিতে হবে। **B মানে জমা**: একটা 1 বেশি এসে গেছে। একটা 0 এলে দুইটা 1 লাগে। তাই শুরুতে 0 এলে দুইটা A ধার, আর আগে 1 জমা থাকলে 0 এসে দুইটা B খরচ করে। একটা B থাকলে আরেকটার জন্য A ধার হয় (rule 8)।

101 trace করলে এটাই দেখা যায়: 1 জমা, 0 এসে সেটা খরচ করল আর একটা ধার হলো, শেষ 1 সেই ধার শোধ করল।
:::
