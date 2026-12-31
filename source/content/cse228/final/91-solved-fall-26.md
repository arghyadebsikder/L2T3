---
title: Solved Final: Fall 26
short: Fall 26
key: F26
meta: Batch 68 · 40 marks · 2 hours
paper: https://ourdiu.com/questions/2531
desc: Derivations and ambiguity of a sentence grammar, RE to CFG, simplification and CNF, pumping lemma, a 2:3 Turing machine, a mirror PDA and ID traces
---
## 1(a) | 6 marks · CO3 | derivations-and-parse-trees#lmd Leftmost and rightmost, ambiguity#method Ambiguity in the exam
:::ask
Consider the following CFG and input string:
```cfg W words
S -> S and S | NP
NP -> N | Det N
Det -> the
N -> boys | girls
trees the boys and the girls and the boys 2
```
Input string: “the boys and the girls and the boys”

(i) Derive the given string using leftmost derivation (LMD) and rightmost derivation (RMD).
(ii) Construct a parse tree corresponding to either LMD or RMD.
(iii) Analyze the ambiguity of the given CFG by constructing two distinct parse trees for the same input string.
:::

**Plan:** here the terminals are whole words: *and, the, boys, girls*. The variables are S, NP, Det and N. The string has three noun phrases joined by two *and*'s, so the rule $S\to S\text{ and }S$ is used twice.

**(i)** The underlined variable is replaced next.

```derive W n=1 w="the boys and the girls and the boys"
```

Both have 14 steps, one for each inner node of the parse tree.

**(ii)** The parse tree of these two derivations:

```ptree W w="the boys and the girls and the boys"
cap Leaves from left to right: the boys and the girls and the boys ✓
```

**(iii)** In the tree above, the **second** *and* belongs to the right S. We can also use the first step $S\Rightarrow S\text{ and }S$ and split the **left** S again. That gives another tree with the same leaves:

```ptree W n=2 w="the boys and the girls and the boys" t1="boys and (girls and boys)" t2="(boys and girls) and boys" vh=42
```

:::ans Answer
The string has two different parse trees, so the grammar is **ambiguous**. The reason is the rule $S\to S\text{ and }S$: it does not say whether the first or the second *and* is applied first.
:::

:::more How to repair the grammar (not asked)
Let only the left side repeat: $S\to S\text{ and }NP\mid NP$. Now *and* always groups from the left and there is one tree.
```cfg W2 words hide
S -> S and NP | NP
NP -> N | Det N
Det -> the
N -> boys | girls
trees the boys and the girls and the boys 1
same W 7
```
:::

:::bn
তিনটা দল আছে: boys, girls, boys। মাঝে দুইটা and। প্রশ্ন হলো কোন and আগে জোড়া লাগবে। বামেরটা আগে লাগালে এক tree, ডানেরটা আগে লাগালে আরেক tree। একই বাক্যের দুই tree, তাই grammar **ambiguous**।

সাবধান: LMD আর RMD দেখতে আলাদা হওয়া ambiguity-র প্রমাণ **না**। দুইটা আলাদা **tree** আঁকতে হবে।
:::

## 1(b) | 4 marks · CO3 | context-free-grammars#re Regular expression to CFG, context-free-grammars#harder Two counts around a middle part
:::ask
(i) Convert the following regular expression (RE) into an equivalent context-free grammar (CFG): $(0+1)10(0+1)^*$
(ii) Construct a CFG for the following language and derive the string “aabbbcc”.
$$ L=\{a^mb^nc^m\mid m,n\ge1\} $$
:::

**(i)** The expression has three pieces in a row: one letter $(0+1)$, the fixed letters $10$, and a star $(0+1)^*$. Give the first and the last piece their own variable.

```cfg R1
S -> A10B
A -> 0 | 1
B -> 0B | 1B | ε
check 01 9 : /^[01]10[01]*$/.test(w)
```

Quick test: $S\Rightarrow A10B\Rightarrow010B\Rightarrow0101B\Rightarrow0101$ ✓ and $10$ alone cannot be made ✓

**(ii)** The a's and the c's have the same count $m$ and stand **outside**, so grow from both ends. The b's stand in the middle with their own count $n$.

```cfg AMB
S -> aSc | aBc
B -> bB | b
check abc 8 : w => { const k = w.match(/^(a+)(b+)(c+)$/); return !!k && k[1].length === k[3].length }
```

- $S\to aSc$ adds one a and one c together.
- $S\to aBc$ adds the last pair and moves on to the b's. This gives $m\ge1$.
- $B\to bB\mid b$ makes one or more b's. This gives $n\ge1$.

```derive AMB l w=aabbbcc title="Derivation of aabbbcc"
```

:::ans Answer
(i) $S\to A10B,\quad A\to0\mid1,\quad B\to0B\mid1B\mid\varepsilon$
(ii) $S\to aSc\mid aBc,\quad B\to bB\mid b$, and $S\Rightarrow aSc\Rightarrow aaBcc\Rightarrow aabBcc\Rightarrow aabbBcc\Rightarrow aabbbcc$
:::

:::bn
যে দুইটা সংখ্যা **সমান**, তারা দুই পাশ থেকে একসাথে বাড়বে ($aSc$)। মাঝেরটা স্বাধীন, তার জন্য আলাদা variable। $m,n\ge1$ বলা আছে, তাই base case-এ ε দেওয়া যাবে না।
:::

## 2(a) | 10 marks · CO3 | simplification#epsilon Step 1, simplification#unit Step 2, simplification#useless Step 3, normal-forms#convert Conversion to CNF
:::ask
Consider the following CFG:
```cfg G0
S -> aAa | bBb | ε
A -> C | a
B -> C | b
C -> CD | ε
D -> A | B | ab
nullable S C | A B | D
```
Apply the following grammar simplification and normalization techniques, showing intermediate grammars at each step:
(i) Eliminate null productions.
(ii) Eliminate unit productions.
(iii) Remove useless symbols.
(iv) Convert the resulting grammar into CNF.
:::

### (i) Null productions
**Nullable variables.**

| Round | New | Because |
|---|---|---|
| 1 | S, C | $S\to\varepsilon$, $C\to\varepsilon$ |
| 2 | A, B | $A\to C$, $B\to C$ |
| 3 | D | $D\to A$ |

All five variables are nullable. Write every rule with and without them, then delete the ε-rules:

- $aAa$ gives $aAa$ and $aa$. $bBb$ gives $bBb$ and $bb$.
- $CD$ gives $CD$, $D$ and $C$. The rule $C\to C$ says nothing, so delete it.
- $A\to C$, $B\to C$, $D\to A$ and $D\to B$ would only give ε again, so they stay as they are.

```cfg G1 title="After step (i)" marks
S -> aAa | +aa | bBb | +bb | ε
A -> C | a
B -> C | b
C -> CD | +D
D -> A | B | ab
same G0 8
is noeps
units A : C D B
units B : C D A
units C : D A B
units D : A B C
```

$S\to\varepsilon$ stays: S is the start symbol, and ε is in the language.

### (ii) Unit productions
The unit productions are $A\to C$, $B\to C$, $C\to D$, $D\to A$ and $D\to B$. Follow the arrows:

```fa static
grid 130 74
A @ 0 0
C @ 1 0.5
D @ 2 0.5
B @ 0 1
A -> C : x | hide c=0
B -> C : x | hide c=0
C -> D : x | hide c=0
D -> A : x | hide c=-.2
D -> B : x | hide c=.2
```

They form circles. From each of A, B, C and D we reach all the others. So all four get **all** non-unit rules: $a$ from A, $b$ from B, $CD$ from C and $ab$ from D.

```cfg G2 title="After step (ii)"
S -> aAa | aa | bBb | bb | ε
A -> a | b | ab | CD
B -> a | b | ab | CD
C -> a | b | ab | CD
D -> a | b | ab | CD
same G0 8
is noeps nounit
gen S A B C D
reach S A B C D
```

### (iii) Useless symbols
- **Generating:** A, B, C and D have the rule $a$, and S has $aa$. All of them end in terminals.
- **Reachable:** S uses A and B. A uses C and D. All of them are reached.

No symbol is useless, so the grammar **does not change** in this step. Write both checks down, they carry the marks.

### (iv) Chomsky normal form
**Terminals.** a and b stand inside longer rules. Add $X\to a$ and $Y\to b$. Then $aAa=XAX$, $aa=XX$, $bBb=YBY$, $bb=YY$ and $ab=XY$.

**Long rules.** $XAX$ and $YBY$ have three variables. Cut them: $XAX=XP$ with $P\to AX$, and $YBY=YQ$ with $Q\to BY$.

```cfg G3 title="Final grammar in CNF"
S -> XP | XX | YQ | YY | ε
A -> a | b | XY | CD
B -> a | b | XY | CD
C -> a | b | XY | CD
D -> a | b | XY | CD
P -> AX
Q -> BY
X -> a
Y -> b
same G0 8
is cnf useful
```

:::ans Answer
The grammar above. Every rule is $A\to BC$ or $A\to a$. Only the start symbol has ε, and S stands on no right side, so $S\to\varepsilon$ is allowed.
:::

:::more A check with fewer variables
A, B, C and D have exactly the same rules after step (ii). So they make the same strings, and one variable is enough:
```cfg G4
S -> aAa | aa | bAb | bb | ε
A -> a | b | ab | AA
same G0 8
```
$A$ makes every non-empty string over $\{a,b\}$. So the language is: ε, and all strings of length 2 or more that begin and end with the **same** letter. (Checked by computer for every string up to 9 letters.)
```cfg G5 hide
S -> aAa | aa | bAb | bb | ε
A -> a | b | ab | AA
check ab 9 : w => !w || (w.length > 1 && w[0] === w[w.length - 1])
```
:::

:::bn
এই প্রশ্নের আসল জায়গা হলো **unit production-এর চক্র**: $A\to C\to D\to A$ আর $D\to B\to C$। চক্রের ভেতরে সবাই সবার কাছে যেতে পারে, তাই চারজনেরই rule এক হয়ে যায়: $a\mid b\mid ab\mid CD$।

Step (iii)-তে কিছু বাদ যায় না। তবু "সবাই generating, সবাই reachable" লিখে দেখাতে হবে।
:::

## 3(a) | 5 marks · CO4 | pumping-lemma#pattern The proof line by line, pumping-lemma#three Three times as many 1's
:::ask
Evaluate whether the following language is regular or non-regular using the pumping lemma, providing appropriate justification.
$$ L=\{0^n1^{3n}\mid n\ge1\} $$
:::

**Idea:** a DFA would have to remember the number of 0's to compare it with the 1's. So we expect **not regular**, and prove it by contradiction.

**1. Assume** that $L$ is regular. Then the pumping lemma holds. Let $p$ be the pumping length.

**2. Choose** $w=0^p1^{3p}$. It is in $L$ (with $n=p$), and $|w|=4p\ge p$.

**3. Cut.** The lemma gives $w=xyz$ with $|xy|\le p$, $|y|\ge1$ and $xy^iz\in L$ for all $i\ge0$.

```fig split
row 0,p,3.4 1,3p,8.6
cut x,1.2 y,1,hot z,9.8
cap The first p letters are all 0, so x and y are made of 0's only.
```

So $y=0^k$ with $1\le k\le p$.

**4. Pump** with $i=2$:

$$ xy^2z=0^{p+k}\,1^{3p} $$

**5. Count.** For $p+k$ zeros, a string of $L$ needs $3(p+k)=3p+3k$ ones. But there are only $3p$, and $3k\ge3$. So $xy^2z\notin L$.

:::ans Answer
This contradicts the pumping lemma, for **every** possible cut. So the assumption is wrong and $L=\{0^n1^{3n}\mid n\ge1\}$ is **not regular**. $\blacksquare$
:::

With $i=0$ it works too: $0^{p-k}1^{3p}$ has too many 1's.

:::bn
মনে রাখার ছক: **ধরি regular → w বাছি → কাটি → y-তে শুধু 0 → pump → গণনা মেলে না → contradiction।**

$p$-এর জায়গায় কোনো সংখ্যা বসাবে না। আর "$|xy|\le p$ বলেই y-তে শুধু 0 আছে", এই লাইনটা অবশ্যই লিখবে, এটাই যুক্তির মূল।
:::

## 3(b) | 5 marks · CO4 | turing-machines#recipe The marking recipe
:::ask
Construct a Turing machine for the following language and justify its correctness.
$$ L=\{a^{2p}b^{3p}\mid p\ge0\} $$
:::

**Plan:** the ratio is 2 : 3. In **one round** mark two a's with X and three b's with Y, then go back. After $p$ rounds nothing may be left. For $p=0$ the tape is empty, and the empty string must be accepted.

```tm TM
start q0 up
accept q7
grid 150 106
q0 @ 0 0
q1 @ 1 0
q2 @ 2 0
q3 @ 3 0
q4 @ 3 1.15
q5 @ 1 1.15
q6 @ -1 0
q7 @ -1 1.15
q0 -> q1 : a/X, R
q1 -> q2 : a/X, R
q2 -> q2 : a, R ; Y, R | loop=up
q2 -> q3 : b/Y, R
q3 -> q4 : b/Y, R
q4 -> q5 : b/Y, L
q5 -> q5 : a, L ; Y, L | loop=down
q5 -> q0 : X, R
q0 -> q6 : Y, R
q6 -> q6 : Y, R | loop=up
q6 -> q7 : B, R
q0 -> q7 : B, R
run aabbb aaaabbbbbb ε abbb aabb aabbbb
check ab 11 : w => { const k = w.match(/^(a*)(b*)$/); return !!k && k[1].length % 2 === 0 && 3 * k[1].length === 2 * k[2].length }
sweep a b : 0..8 0..13 : (i, j) => i % 2 === 0 && 3 * i === 2 * j
```

| State | Its job | If it gets stuck |
|---|---|---|
| $q_0$ | start of a round: mark the first a. On Y go to the check. On a blank accept, this is $p=0$ | the string starts with b |
| $q_1$ | mark the second a | odd number of a's |
| $q_2$ | run right over a's and Y's, mark the first b | not enough b's |
| $q_3,q_4$ | mark the second and the third b | number of b's does not fit |
| $q_5$ | run left to the last X, step right | |
| $q_6$ | only Y's may be left until the blank | b's left over, or an a after a b |
| $q_7$ | accept | |

The transition table:

```delta TM sym=abXYB
```

**Trace for** $aabbb$ ($p=1$):

```ids TM aabbb
expect yes
```

**The tape for** $aaaabbbbbb$ ($p=2$):

```tape TM aaaabbbbbb
0 | Round 1 begins.
7 | Two a's and three b's are marked. The head turns around.
12 | Back at the last X, one step right. Round 2 begins.
end | Nothing is left between the Y's and the blank. Accepted.
```

**Why it is correct**

- Every full round marks **exactly 2** a's and **exactly 3** b's. After $r$ rounds $2r$ a's and $3r$ b's are marked.
- The machine reaches $q_7$ only if no unmarked letter is left. So the input had $2r$ a's and $3r$ b's, in the right order. That is $a^{2r}b^{3r}\in L$.
- The other way round, for $w=a^{2p}b^{3p}$ all $p$ rounds succeed and the check finds only Y's. So every string of $L$ is accepted.
- If the ratio or the order is wrong, some round or the check meets a letter without a move, and the machine rejects.

:::ans Answer
The machine $M=(\{q_0,\dots,q_7\},\{a,b\},\{a,b,X,Y,B\},\delta,q_0,B,\{q_7\})$ above recognises $L$. Use **Run** to test it with your own strings.
:::

:::bn
প্রতি round-এ **দুইটা a আর তিনটা b** কাটি। কাটার পরে বামে ফিরে যাই। যখন আর a নেই, তখন ডানে গিয়ে দেখি কাটা হয়নি এমন b আছে কি না। $p\ge0$ মানে **খালি string-ও accept** করতে হবে। এজন্যই $q_0$ থেকে $B$ দেখে সরাসরি final state-এ যাওয়ার arrow। এটা অনেকে ভুলে যায়।
:::

## 4(a) | 6 marks · CO4 | pda-design#mirror Mirror strings, pushdown-automata#id Instantaneous descriptions
:::ask
Design a PDA for the following language and trace its computation to determine whether the string “11001a10011” is accepted.
$$ L=\{waw^R\mid w^R\text{ is reverse of }w\text{ and }\Sigma=\{0,1,a\}\} $$
:::

**Plan:** the letter a marks the middle, and $w$ is made of 0's and 1's.

- **Before a:** push every symbol.
- **At a:** change the state, leave the stack alone.
- **After a:** each symbol must be equal to the top of the stack. Pop it. A stack gives $w$ back in reverse, which is exactly $w^R$.
- **At the end:** only $Z_0$ is left. Accept.

```pda WAW
start q0
accept q2
grid 200 110
q0 @ 0 0
q1 @ 1 0
q2 @ 2 0
q0 -> q0 : 0, Z0 → 0Z0 ; 1, Z0 → 1Z0 ; 0, 0 → 00 ; 0, 1 → 01 ; 1, 0 → 10 ; 1, 1 → 11 | loop=up
q0 -> q1 : a, Z0 → Z0 ; a, 0 → 0 ; a, 1 → 1
q1 -> q1 : 0, 0 → ε ; 1, 1 → ε | loop=up
q1 -> q2 : ε, Z0 → Z0
run 11001a10011 01a10 a 01a01 0110
check 01a 8 : w => { const p = w.split('a'); return p.length === 2 && p[1] === [...p[0]].reverse().join('') }
```

$M=(\{q_0,q_1,q_2\},\{0,1,a\},\{0,1,Z_0\},\delta,q_0,Z_0,\{q_2\})$

```delta WAW
```

**Trace of 11001a10011:**

```ids WAW 11001a10011
expect yes
```

:::ans Answer
All input is read and the machine is in the final state $q_2$, so **11001a10011 is accepted**. Here $w=11001$ and $w^R=10011$ ✓
:::

The machine is **deterministic**: there is never more than one possible move, because the a shows where the middle is.

:::bn
Stack-এ যা আগে ঢোকে তা পরে বের হয়। $w$ ঢোকালাম, বের হলো উল্টো $w$। এটাই $w^R$। তাই a-এর পরে প্রতিটা অক্ষর stack-এর উপরেরটার সাথে **মিলিয়ে** pop করলেই হয়।

Transition গুনে দেখো: push 6টা (2টা input × 3টা top), মাঝের a-এর জন্য 3টা, pop 2টা, শেষে 1টা। মোট **12টা**।
:::

## 4(b) | 4 marks · CO4 | pushdown-automata#id Instantaneous descriptions, pushdown-automata#accept When does a PDA accept
:::ask
Consider the following PDA: $P=(\{q_0,q_1,q_2,q_3,f,q_d\},\{a,b\},\{Z_0,A\},\delta,q_0,Z_0,\{f\})$. The transition functions are given below:

```rules P
q0 ε Z0 = q1 Z0
q1 a Z0 = q1 AZ0
q1 a A = q1 AA
q1 b A = q2 ε
q2 b A = q2 ε
q2 ε Z0 = q3 Z0
q3 ε Z0 = f Z0
q0 b Z0 = qd Z0
q1 b Z0 = qd Z0
q2 a A = qd A
q2 a Z0 = qd Z0
qd a Z0 = qd Z0
```

Evaluate the acceptance or rejection of the strings “aabb” and “aaabb” by tracing and interpreting their respective sequences of instantaneous descriptions (IDs) using the given PDA.
:::

It helps to draw the machine first. $q_d$ is a **dead state**: nothing leads out of it.

```pda P
start q0
accept f
trap qd
grid 150 118
q0 @ 0 0
q1 @ 1 0
q2 @ 2 0
q3 @ 3 0
f @ 4 0
qd @ 1.5 1.35
q0 -> q1 : ε, Z0 → Z0 #1
q1 -> q1 : a, Z0 → AZ0 #2 ; a, A → AA #3 | loop=up
q1 -> q2 : b, A → ε #4
q2 -> q2 : b, A → ε #5 | loop=up
q2 -> q3 : ε, Z0 → Z0 #6
q3 -> f : ε, Z0 → Z0 #7
q0 -> qd : b, Z0 → Z0 #8 | side=-1 c=0
q1 -> qd : b, Z0 → Z0 #9 | c=0 t=.3 side=-1
q2 -> qd : a, A → A #10 ; a, Z0 → Z0 #11 | c=0 t=.45
qd -> qd : a, Z0 → Z0 #12 | loop=down
run aabb aaabb abb ba
check ab 10 : w => { const k = w.match(/^(a+)(b+)$/); return !!k && k[1].length === k[2].length }
```

**String aabb**

```ids P aabb
expect yes
```

All input is read and the state is $f$, a final state. **aabb is accepted.** The two b's popped exactly the two A's, so only $Z_0$ was left and rules 6 and 7 could lead to $f$.

**String aaabb**

```ids P aaabb
expect no
```

The input is finished in $q_2$ with $AZ_0$ on the stack. Rule 5 needs another b, and rule 6 needs $Z_0$ on top. No move is possible and $q_2$ is not final. **aaabb is rejected.** One a has no partner.

:::ans Answer
**aabb: accepted. aaabb: rejected.** The machine pushes one A for each a and pops one for each b. It accepts exactly $L(P)=\{a^nb^n\mid n\ge1\}$.
:::

:::bn
Trace করার সময় তিনটা জিনিস প্রতি লাইনে লেখো: (state, বাকি input, stack)। ε-move-এ input **কমে না**, শুধু state বদলায়। Rule 1, 6 আর 7 এমন।

শেষ লাইনের পরে **ব্যাখ্যা** লেখো, কারণ প্রশ্নে interpreting আছে: input শেষ কি না, state final কি না, stack-এ কী রয়ে গেল।
:::
