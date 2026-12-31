---
title: Solved Final: Spring 26
short: Spring 26
key: S26
meta: Batch 67 · 40 marks · 2 hours
paper: https://ourdiu.com/questions/1464
desc: Expression grammar, server logs, simplification and CNF, a PDA for identifiers, the language of a given PDA, pumping lemma for CFL and a 1:3:3 Turing machine
---
## 1(a) | 5 marks · CO3 | derivations-and-parse-trees#lmd Leftmost and rightmost, ambiguity#method Ambiguity in the exam
:::ask
Consider the following CFG:
```cfg X
S -> S−S | S/S | (S) | ID | S+S
ID -> a | b | c | ID2 | ID3
trees (a2−b3)/(c+a23) 1
trees a−b−c 2
```
Given string `(a2−b3)/(c+a23)`

i. Perform LMD and RMD for the given string.
ii. Construct the parse tree for the string.
iii. Determine whether the grammar is ambiguous or not.
:::

The rule $S\to S+S$ is not in the printed paper. It was added by hand during the exam. Without it no string with a + can be derived.

**Plan:** the last operator that is worked out is the division between the two brackets. So the first step is $S\Rightarrow S/S$. An identifier such as $a23$ is built from the **right**: $ID\Rightarrow ID3\Rightarrow ID23\Rightarrow a23$.

**i. Derivations**

```derive X w=(a2−b3)/(c+a23)
```

Both have 17 steps. The rule used stands next to each line.

**ii. Parse tree**

```ptree X w=(a2−b3)/(c+a23) count=1 gap=9 vh=44
cap Leaves: ( a 2 − b 3 ) / ( c + a 2 3 ) ✓
```

**iii. Is the grammar ambiguous?**
This string has only one tree, because its brackets fix the order. But the question asks about the **grammar**. It is ambiguous if **any** string has two trees. Take $a-b-c$, without brackets:

```ptree X w=a−b−c n=2 t1="a − (b − c)" t2="(a − b) − c"
```

:::ans Answer
The grammar is **ambiguous**: the string $a-b-c$ has two parse trees. They even mean different things. With $a=5,\ b=3,\ c=1$ the first gives $5-(3-1)=3$, the second gives $(5-3)-1=1$.
:::

:::bn
ফাঁদ এখানে: দেওয়া string-টার tree **একটাই**, কারণ bracket সব ঠিক করে দিয়েছে। এতে অনেকে লেখে "ambiguous না"। কিন্তু প্রশ্ন **grammar** নিয়ে। $S\to S-S$ এর মতো rule থাকলে তিনটা operand দিয়ে ($a-b-c$) দেখালেই দুইটা tree পাওয়া যায়।
:::

## 1(b) i | 3 marks · CO3 | context-free-grammars#harder Two counts around a middle part
:::ask
A company stores logs where every login (L) must have a matching logout (O). Any number of error messages (E) may appear in between. Construct a CFG and show the derivation of LLEEOO.
:::

**Plan:** a login and its logout belong together like a pair of brackets, so write them in **one** rule. The errors stand in the middle.

```cfg LOG
S -> LSO | A
A -> EA | ε
check LEO 9 : w => { const k = w.match(/^(L*)(E*)(O*)$/); return !!k && k[1].length === k[3].length }
trees LLEEOO 1
```

- $S\to LSO$ adds one login and its logout at the same time. So the numbers are always equal.
- $A\to EA\mid\varepsilon$ puts any number of errors between them, also none.

```derive LOG l w=LLEEOO title="Derivation of LLEEOO"
```

:::ans Answer
$S\to LSO\mid A,\quad A\to EA\mid\varepsilon$. The language is $\{L^nE^mO^n\mid n,m\ge0\}$, and $LLEEOO$ has $n=2$, $m=2$ ✓
:::

:::more A more general log
Real logs hold several sessions one after the other, and errors at any place inside, for example $LEO\,LEEO$ or $LELOO$. Then treat L and O like brackets:
```cfg LOG2
S -> LSOS | ES | ε
check LEO 8 : w => { let d = 0; for (const c of w) { if (c === 'L') d++; if (c === 'O') d--; if (d < 0) return false } return d === 0 }
trees LLEEOO 1
```
This grammar also makes $LLEEOO$.
:::

:::bn
Login আর logout হলো **bracket খোলা আর বন্ধ করা**। যতবার খুলবে ততবার বন্ধ করতে হবে, তাই এক rule-এ দুইজনকে একসাথে বসাও: $S\to LSO$। আলাদা rule-এ দিলে সংখ্যা মিলবে না।
:::

## 1(b) ii | 2 marks · CO3 | context-free-grammars#re Regular expression to CFG
:::ask
Derive the following regular expression into a CFG: $10(10+1)^*(0+11)^*$
:::

Three pieces in a row: the fixed letters $10$, the star $(10+1)^*$ and the star $(0+11)^*$. One variable for each star.

```cfg R2
S -> 10AB
A -> 10A | 1A | ε
B -> 0B | 11B | ε
check 01 9 : /^10(10|1)*(0|11)*$/.test(w)
```

:::ans Answer
$S\to10AB,\quad A\to10A\mid1A\mid\varepsilon,\quad B\to0B\mid11B\mid\varepsilon$
:::

## 2 | 10 marks · CO3 | simplification#epsilon Step 1, simplification#unit Step 2, simplification#useless Step 3, normal-forms#convert Conversion to CNF
:::ask
Consider the following CFG:
```cfg G0
S -> Aba | bB | ε
A -> aA | BC | CD
B -> bB | ε | b
C -> D | Ab | ε
D -> d | S
nullable S B C | A D
```
Perform the following steps:
i) Eliminate null productions (ε) from the grammar.
ii) Remove unit productions from the grammar.
iii) Eliminate useless symbols from the grammar.
iv) Convert the resulting grammar into Chomsky normal form (CNF).
:::

### i. Null productions
| Round | New nullable variables | Because |
|---|---|---|
| 1 | S, B, C | each has an ε-rule |
| 2 | A, D | $A\to BC$ and $D\to S$ |

All five are nullable. Write each rule with and without them:

- $Aba$ gives $Aba\mid ba$. $\ bB$ gives $bB\mid b$. $\ aA$ gives $aA\mid a$. $\ Ab$ gives $Ab\mid b$.
- $BC$ gives $BC\mid B\mid C$. $\ CD$ gives $CD\mid C\mid D$.

```cfg G1 title="After step i" marks
S -> Aba | +ba | bB | +b | ε
A -> aA | +a | BC | +B | +C | CD | +D
B -> bB | b | -ε
C -> D | Ab | +b | -ε
D -> d | S
same G0 6
is noeps
units A : B C D S
units C : D S
units D : S
```

Only the start symbol keeps its ε.

### ii. Unit productions
Now the unit productions are $A\to B$, $A\to C$, $A\to D$, $C\to D$ and $D\to S$.

```fa static
grid 130 74
A @ 0 0.5
B @ 1 0
C @ 1 1
D @ 2 0.5
S @ 3 0.5
A -> B : x | hide c=0
A -> C : x | hide c=0
A -> D : x | hide c=0
C -> D : x | hide c=0
D -> S : x | hide c=0
```

| Variable | Reaches | Takes these non-unit rules |
|---|---|---|
| D | S | $Aba\mid ba\mid bB\mid b$ |
| C | D, S | $d$ and all rules of S |
| A | B, C, D, S | $bB\mid b$, $Ab$, $d$ and all rules of S |

```cfg G2 title="After step ii" marks
S -> Aba | ba | bB | b | ε
A -> aA | a | BC | CD | +bB | +b | +Ab | +d | +Aba | +ba
B -> bB | b
C -> Ab | b | +d | +Aba | +ba | +bB
D -> d | +Aba | +ba | +bB | +b
same G0 6
is noeps nounit
gen S A B C D
reach S A B C D
```

Do **not** copy $S\to\varepsilon$ to D, C or A. The ε-rules were removed in step i, and only S may keep its own.

### iii. Useless symbols
- **Generating:** $S\to b$, $A\to a$, $B\to b$, $C\to b$, $D\to d$. All of them end.
- **Reachable:** S uses A and B. A uses C and D. All of them are reached.

Nothing is useless. The grammar stays the same.

### iv. Chomsky normal form
**Terminals inside longer rules:** $X\to a$, $Y\to b$. The rule $d$ stands alone, so it needs nothing.

**Long rules:** only $Aba=AYX$ is longer than two. Take $P\to YX$, then $Aba=AP$. The rule $ba$ is $YX$ itself.

```cfg G3 title="Final grammar in CNF"
S -> AP | YX | YB | b | ε
A -> XA | a | BC | CD | YB | b | AY | d | AP | YX
B -> YB | b
C -> AY | b | d | AP | YX | YB
D -> d | AP | YX | YB | b
P -> YX
X -> a
Y -> b
same G0 6
is cnf useful
```

:::ans Answer
The grammar above. S stands on no right side any more, so $S\to\varepsilon$ is allowed in CNF.
:::

:::bn
দুইটা জায়গায় নম্বর যায়:
1. $BC$ থেকে শুধু $B$ আর $C$-ও আসে, কারণ দুইজনই nullable। এই নতুন **unit production** গুলো step ii-তে আবার সরাতে হয়।
2. $D\to S$ সরানোর সময় S-এর সব rule আসবে, কিন্তু **ε আসবে না**।
:::

## 3(a) | 5 marks · CO4 | pda-design#recipe The recipe, pda-design#skip A middle part that is skipped
:::ask
Suppose you are designing a syntax checker for a programming language. The language allows expressions of the form $id^n\,\$\$\,id^n$, where id = identifier $(a,b)$ and \$ = separator. The number of identifiers before and after \$ must be equal. Illustrate the pushdown automaton for this language.
:::

**Reading the question.** An identifier is one letter, a or b. The PDA must compare only **how many** there are, not which ones. So $ab\$\$ba$ and $ab\$\$bb$ are both correct. We take $n\ge1$.

**Plan:** three phases, three states and a final state.

- $q_0$: push one symbol I for **every** identifier, no matter if a or b.
- $q_1,q_2$: read exactly two \$ signs and leave the stack alone.
- $q_2$: pop one I for every identifier.
- When only $Z_0$ is left at the end, accept.

```pda IDS
start q0
accept q3
grid 165 105
q0 @ 0 0
q1 @ 1 0
q2 @ 2 0
q3 @ 3 0
q0 -> q0 : a, Z0 → IZ0 ; b, Z0 → IZ0 ; a, I → II ; b, I → II | loop=up
q0 -> q1 : $, I → I
q1 -> q2 : $, I → I
q2 -> q2 : a, I → ε ; b, I → ε | loop=up
q2 -> q3 : ε, Z0 → Z0
run ab$$ba a$$b aab$$ab ab$ab
check ab$ 8 : w => { const k = w.match(/^([ab]+)\$\$([ab]+)$/); return !!k && k[1].length === k[2].length }
```

$M=(\{q_0,q_1,q_2,q_3\},\{a,b,\$\},\{I,Z_0\},\delta,q_0,Z_0,\{q_3\})$

```delta IDS
```

**Test with** $ab\$\$ba$:

```ids IDS ab$$ba
expect yes
```

With $aab\$\$ab$ one I is left on the stack, so the machine stops in $q_2$ and rejects ✓

:::ans Answer
The PDA above: push I for each identifier before \$\$, skip the two \$, pop I for each identifier after them, and accept with $\varepsilon,Z_0\to Z_0$. It is deterministic.
:::

If $n=0$ should be allowed too, the string is just $\$\$$. Then add the moves $\delta(q_0,\$,Z_0)=(q_1,Z_0)$ and $\delta(q_1,\$,Z_0)=(q_2,Z_0)$.

:::bn
এখানে a আর b আলাদা করে মেলাতে হবে **না**, শুধু সংখ্যা মেলাতে হবে। তাই a হোক বা b, stack-এ একই চিহ্ন $I$ রাখো। দুইটা \$ আলাদা দুই state দিয়ে পড়ো, নাহলে একটা \$ বা তিনটা \$ থাকলেও accept হয়ে যাবে।
:::

## 3(b) | 5 marks · CO4 | pushdown-automata#id Instantaneous descriptions, pushdown-automata#accept When does a PDA accept
:::ask
Given the following transition functions of a PDA, where $q_f$ is the final state:

```rules LP
q0 a Z0 = q0 AZ0
q0 a A = q0 AA
q0 b A = q1 ε
q1 b A = q1 ε
q1 b Z0 = q2 BZ0
q2 b B = q2 BB
q2 c B = q3 ε
q3 c B = q3 ε
q3 ε Z0 = qf Z0
```

i) Analyze the language accepted by the PDA.
ii) Verify whether the following strings are accepted or rejected. Show all steps using instantaneous descriptions (ID): $w=aaabbbbcc$ and $aaabbbccc$.
:::

```pda LP
start q0
accept qf
grid 150 105
q0 @ 0 0
q1 @ 1 0
q2 @ 2 0
q3 @ 3 0
qf @ 4 0
q0 -> q0 : a, Z0 → AZ0 #1 ; a, A → AA #2 | loop=up
q0 -> q1 : b, A → ε #3
q1 -> q1 : b, A → ε #4 | loop=up
q1 -> q2 : b, Z0 → BZ0 #5
q2 -> q2 : b, B → BB #6 | loop=up
q2 -> q3 : c, B → ε #7
q3 -> q3 : c, B → ε #8 | loop=up
q3 -> qf : ε, Z0 → Z0 #9
run aaabbbbcc aaabbbccc aabbbc abbbcc
check abc 9 : w => { const k = w.match(/^(a+)(b+)(c+)$/); return !!k && k[2].length === k[1].length + k[3].length }
```

**i. The language**

| State | What happens there |
|---|---|
| $q_0$ | push A for each a |
| $q_1$ | pop A for each b, until all a's are paid |
| $q_2$ | **more** b's come: push B for each of them |
| $q_3$ | pop B for each c |
| $q_f$ | only $Z_0$ is left: accept |

Call the number of a's $n$ and the number of c's $m$. The first $n$ b's cancel the a's, the next $m$ b's are cancelled by the c's. So there are $n+m$ b's in the middle:

$$ L=\{a^n\,b^{\,n+m}\,c^m\mid n\ge1,\ m\ge1\} $$

Why $n,m\ge1$? In $q_0$ a b needs an A on the stack, so at least one a must come first. And $q_f$ can only be reached from $q_3$, so at least one c is needed.

**ii. The two strings**

$aaabbbbcc$: 3 a's, **4** b's, 2 c's. It would need $3+2=5$ b's.

```ids LP aaabbbbcc
expect no
```

One c is still unread and the stack holds only $Z_0$. In $q_3$ with $Z_0$ on top there is no move for c. Rule 9 would lead to $q_f$, but the input is **not finished**, and $q_f$ has no moves. So the string is **rejected**.

$aaabbbccc$: 3 a's, **3** b's, 3 c's. It would need 6 b's.

```ids LP aaabbbccc
expect no
```

After the three b's the stack holds only $Z_0$ and the state is $q_1$. There is no move for c in $q_1$. So the string is **rejected**.

:::ans Answer
i. $L=\{a^nb^{n+m}c^m\mid n,m\ge1\}$
ii. Both strings are **rejected**. $aaabbbbcc$ has one b too few, $aaabbbccc$ has three b's too few.
:::

For comparison, a string that is accepted, $n=2$ and $m=1$:

```ids LP aabbbc
expect yes
```

:::bn
b-গুলো দুই ভাগে কাজ করে: প্রথম ভাগ a-দের শোধ করে, দ্বিতীয় ভাগ c-দের জন্য জমা হয়। তাই **b = a + c**। এটা ধরতে পারলে trace করার আগেই উত্তর জানা যায়: 3 + 2 = 5, কিন্তু b আছে 4টা, তাই reject।
:::

## 4(a) | 5 marks · CO4 | beyond-context-free#ijk Example 2, beyond-context-free#lemma The statement
:::ask
Use the pumping lemma for CFL to prove that $L=\{a^ib^jc^k\mid i<j<k\}$ is not a CFL.
:::

**1. Assume** that $L$ is context-free. Let $p$ be the pumping length.

**2. Choose** the string where both conditions are only just true:

$$ w=a^p\,b^{p+1}\,c^{p+2} $$

It is in $L$, because $p<p+1<p+2$, and $|w|=3p+3\ge p$.

**3. Cut.** The lemma gives $w=uvxyz$ with $|vxy|\le p$, $|vy|\ge1$ and $uv^ixy^iz\in L$ for all $i\ge0$.

```fig split
row a,p,4 b,p+1,4.4 c,p+2,4.8
cut u,2.6 v,.7,hot x,1.3 y,.7,hot z,7.9
cap The window v x y has at most p letters. It touches one block or two neighbouring blocks.
```

The window cannot hold a's **and** c's, because $p+1$ b's lie between them. So there are two cases.

**4. Case 1: vxy has no c.** Take $i=2$, so v and y appear twice.

- If $vy$ holds a **b**, there are now at least $p+2$ b's. The c's are still $p+2$. So $j<k$ is false.
- If $vy$ holds **only a's**, there are now at least $p+1$ a's. The b's are still $p+1$. So $i<j$ is false.

**5. Case 2: vxy has a c,** so it has no a. Take $i=0$, so v and y disappear.

- If $vy$ holds a **b**, at most $p$ b's are left. The a's are still $p$. So $i<j$ is false.
- If $vy$ holds **only c's**, at most $p+1$ c's are left. The b's are still $p+1$. So $j<k$ is false.

:::ans Answer
Every possible cut leaves the language for $i=2$ or $i=0$. This contradicts the pumping lemma. So $L=\{a^ib^jc^k\mid i<j<k\}$ is **not context-free**. $\blacksquare$
:::

Try some cuts yourself:

```sim pump k=cfl p=c2
```

:::bn
কৌশল: string এমন বাছো যেন পার্থক্য মাত্র **1** হয় ($p,\ p+1,\ p+2$)। তাহলে একটা অক্ষর বাড়লে বা কমলেই শর্ত ভেঙে যায়।

Window **বাম দিকে** (a, b) থাকলে **বাড়াও** ($i=2$): ছোটটা বড় হয়ে পাশেরটাকে ধরে ফেলে। Window **ডান দিকে** (b, c) থাকলে **কমাও** ($i=0$): বড়টা ছোট হয়ে যায়।
:::

## 4(b) | 5 marks · CO4 | turing-machines#recipe The marking recipe, turing-machines#three Three blocks
:::ask
Illustrate a Turing machine to recognize the language $L=\{0^n1^{3n}2^{3n},\ n\ge1\}$.
:::

**Plan:** the ratio is 1 : 3 : 3. In one round mark **one 0** with X, **three 1's** with Y and **three 2's** with Z. Go back to the last X and repeat. When no 0 is left, only Y's and Z's may be left.

```tm T
start q0 up
accept q9
grid 150 112
q0 @ 0 0
q1 @ 1 0
q2 @ 2 0
q3 @ 3 0
q4 @ 3 1.15
q5 @ 2 1.15
q6 @ 1 1.15
q7 @ 0 1.15
q8 @ -1 0
q9 @ -1 1.15
q0 -> q1 : 0/X, R
q1 -> q1 : 0, R ; Y, R | loop=up
q1 -> q2 : 1/Y, R
q2 -> q3 : 1/Y, R
q3 -> q4 : 1/Y, R
q4 -> q4 : 1, R ; Z, R | loop=right
q4 -> q5 : 2/Z, R
q5 -> q6 : 2/Z, R
q6 -> q7 : 2/Z, L
q7 -> q7 : 0, L ; 1, L ; Y, L ; Z, L | loop=down
q7 -> q0 : X, R
q0 -> q8 : Y, R
q8 -> q8 : Y, R ; Z, R | loop=up
q8 -> q9 : B, R
run 0111222 00111111222222 011222 01112222
check 012 8 : w => { const k = w.match(/^(0+)(1+)(2+)$/); return !!k && k[2].length === 3 * k[1].length && k[3].length === 3 * k[1].length }
sweep 0 1 2 : 0..4 0..13 0..13 : (i, j, k) => i >= 1 && j === 3 * i && k === 3 * i
no 0111222111222 00111222111222 0121212 0111222012
```

| State | Its job |
|---|---|
| $q_0$ | mark the next 0. If a Y comes instead, all 0's are done: go and check |
| $q_1$ | run right over 0's and Y's, mark the first 1 |
| $q_2,q_3$ | mark the second and the third 1 |
| $q_4$ | run right over 1's and Z's, mark the first 2 |
| $q_5,q_6$ | mark the second and the third 2, then turn around |
| $q_7$ | run left to the last X, step right |
| $q_8$ | only Y's and Z's may be left until the blank |
| $q_9$ | accept |

```delta T sym=012XYZB
```

**Trace for** $0111222$ ($n=1$):

```ids T 0111222
expect yes
```

**The tape for** $n=2$:

```tape T 00111111222222
0 | Round 1 begins.
11 | One 0, three 1's and three 2's are marked. The head turns around.
21 | Back at the last X, one step right. Round 2 begins.
end | Everything is marked. Accepted.
```

:::ans Answer
$M=(\{q_0,\dots,q_9\},\{0,1,2\},\{0,1,2,X,Y,Z,B\},\delta,q_0,B,\{q_9\})$ with the transitions above. It accepts exactly the strings $0^n1^{3n}2^{3n}$ with $n\ge1$.
:::

If a 1 or a 2 is missing, the machine gets stuck in $q_1$ to $q_6$. If one is left over, it gets stuck in $q_8$. The empty string is rejected, because $q_0$ has no move for a blank. That fits $n\ge1$.

:::bn
অনুপাত 1 : 3 : 3, তাই এক round-এ একটা 0, **পরপর তিনটা** 1 আর **পরপর তিনটা** 2 কাটা হয়। তিনটা কাটার জন্য তিনটা arrow লাগে, loop দিলে হবে না। তিন block-এর জন্য তিন রকম চিহ্ন (X, Y, Z) নাও, তাহলে গুলিয়ে যাবে না।
:::
