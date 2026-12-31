---
title: Simplifying a grammar
short: Simplify
desc: Removing ε-productions, unit productions and useless symbols, in the right order
lead: Every final paper gives 10 marks for this. Three clean-up steps, always in the same order, and the language stays the same.
keys: simplification of cfg null production epsilon production nullable variable unit production unit closure useless symbol generating non-generating reachable inaccessible
---
## The plan {#plan} | CFG notes: 14, Week 10: 12
| Step | Remove | Looks like |
|---|---|---|
| 1 | ε-productions, also called null productions | $A\to\varepsilon$ |
| 2 | Unit productions | $A\to B$, one single variable on the right |
| 3 | Useless symbols | variables that never help to make a string |

Then the grammar is ready for [[normal-forms|Chomsky normal form]].

:::note Why this order
Removing ε can **create** unit productions: if $A$ is nullable, $S\to AB$ also gives $S\to B$. Removing unit productions can make a variable **unreachable**. So every step cleans up what the step before has left behind.
:::

## Step 1: ε-productions {#epsilon} | CFG simplification: 26–31, CFG notes: 15
**Find the nullable variables.** A variable is nullable if it can become ε.

- Round 1: every variable with a rule $A\to\varepsilon$.
- Next rounds: every variable with a right side made **only of nullable variables**. One terminal in the right side is enough to spoil it.
- Stop when a round finds nothing new.

**Write every rule with and without them.** In each right side, leave every nullable variable in or out, in all combinations.

| Rule | Nullable | New alternatives |
|---|---|---|
| $A\to X_1X_2X_3X_4$ | $X_1,X_3$ | $X_1X_2X_3X_4\mid X_2X_3X_4\mid X_1X_2X_4\mid X_2X_4$ |
| $S\to aXbX$ | $X$ | $aXbX\mid abX\mid aXb\mid ab$ |
| $C\to CD$ | $C,D$ | $CD\mid D\mid C$, and $C\to C$ is thrown away |

**Delete all rules** $A\to\varepsilon$.

:::cols 2
```cfg EP title="Before"
S -> A | B | C
A -> aAa | B
B -> bB | bb
C -> aCaa | D
D -> baD | abD | ε
nullable D | C | S
```

```cfg EPA title="After" marks
S -> A | B | C | +ε
A -> aAa | B
B -> bB | bb
C -> aCaa | D | +aaa
D -> baD | abD | -ε | +ba | +ab
same EP 9
is noeps
```
:::

Rounds: D has $D\to\varepsilon$. Then C, because $C\to D$. Then S, because $S\to C$.

:::note The start symbol
If $S$ itself is nullable, ε belongs to the language. Then keep $S\to\varepsilon$, but **only for the start symbol**. The strict version adds a new start $S_0\to S\mid\varepsilon$, so that the start symbol never stands on a right side.
:::

:::more Another example: S → ABCD
CFG simplification, slide 31. Round 1: B and C. Round 2: D, because $D\to BC$.
:::cols 2
```cfg EQ title="Before"
S -> ABCD
A -> a
B -> ε
C -> ED | ε
D -> BC
E -> b
nullable B C | D
```
```cfg EQA title="After" marks
S -> ABCD | +ABC | +ABD | +ACD | +AB | +AC | +AD | +A
A -> a
B -> -ε
C -> ED | +E | -ε
D -> BC | +B | +C
E -> b
same EQ 5
```
:::
Now B has no rule at all. It is useless, and step 3 will delete every alternative that contains B.
:::

:::fix
Lecture 2, slide 37 removes the ε-rules from $S\to AB,\ A\to aAA\mid\varepsilon,\ B\to bBB\mid\varepsilon$. Two things are missing there. The second line must start with $A$, not $S$. And $S$ is nullable, so ε is in the language and the answer needs $S\to\varepsilon$:
```cfg L37 hide
S -> AB
A -> aAA | ε
B -> bBB | ε
nullable A B | S
```
```cfg L37A
S -> AB | A | B | ε
A -> aAA | aA | a
B -> bBB | bB | b
same L37 9
```
:::

## Step 2: unit productions {#unit} | CFG simplification: 32–38, CFG notes: 16
**Follow the chains.** For each variable, list all variables it reaches with unit productions only.

**Copy.** Give it all **non-unit** rules of the variables it reaches. Then delete every unit production.

:::cols 2
```cfg UN title="Before"
S -> A | Bb
A -> C | a
B -> aBa | b
C -> aSa
units S : A C
units A : C
```

```cfg UNA title="After" marks
S -> -A | Bb | +a | +aSa
A -> -C | a | +aSa
B -> aBa | b
C -> aSa
same UN 9
is nounit
```
:::

S reaches A, and A reaches C. So S takes the rule $a$ from A and the rule $aSa$ from C.

### When the chain is a circle
```fa static
grid 120 80
S @ 0 0
A @ 1 0
B @ 2 0
C @ 3 0
S -> A : x | hide
A -> B : x | hide c=0
B -> C : x | hide c=0
C -> A : x | hide c=.22
```

:::cols 2
```cfg CY title="Before"
S -> A | B | C
A -> aa | B
B -> bb | C
C -> cc | A
units A : B C
units B : A C
units C : A B
```
```cfg CYA title="After"
S -> aa | bb | cc
A -> aa | bb | cc
B -> aa | bb | cc
C -> aa | bb | cc
same CY 5
is nounit
```
:::

In a circle every variable reaches every other one, so they all get the same rules. This is what happens in [[solved-fall-26#2a|Fall 26, question 2]].

:::more The same thing by substitution
The Course 2 slides (8–14) and CFG simplification slides 35–38 remove one unit production at a time. Start with $S\to aA,\ A\to a\mid B,\ B\to A\mid bb$.

- Replace $A\to B$: wherever $A$ stands on a right side, also write $B$. Now $S\to aA\mid aB$ and $B\to A\mid B\mid bb$.
- $B\to B$ says nothing. Delete it.
- Replace $B\to A$ in the same way: $S\to aA\mid aB\mid aA$. Delete the repeated $aA$.

```cfg SB hide
S -> aA
A -> a | B
B -> A | bb
```
```cfg SB2
S -> aA | aB
A -> a
B -> bb
same SB 5
```
The chain method gives $S\to aA,\ A\to a\mid bb,\ B\to bb\mid a$. It looks different, but both grammars make exactly $aa$ and $abb$. Use the method your teacher used.
```cfg SB3 hide
S -> aA
A -> a | bb
B -> bb | a
same SB 5
```
:::

## Step 3: useless symbols {#useless} | CFG simplification: 13–25, CFG notes: 17
A variable is **useful** only if it takes part in making a real string: $S\Rightarrow^*xAy\Rightarrow^*w$. That needs two things.

| Test | Question | How to mark |
|---|---|---|
| Generating, first | Can it become a string of terminals? | Round 1: variables with a right side of terminals only. Next rounds: right sides with terminals and **marked** variables only |
| Reachable, second | Can we get to it from $S$? | Start with $S$. Add every variable on a right side of a reached one |

Delete the variables that fail, **and every rule that contains them**.

:::cols 2
```cfg US title="Given"
S -> aS | A | C
A -> a
B -> aa
C -> aCb
gen S A B
```
```cfg USA title="Answer"
S -> aS | A
A -> a
same US 9
is useful
```
:::

- **Generating.** Round 1: A and B. Round 2: S, because $S\to A$. C only has $aCb$, so it never ends. Delete C and the rule $S\to C$.
- **Reachable.** From S we reach A. Nobody uses B. Delete B.

:::tip Generating first, reachable second
Take $S\to AB\mid a,\ A\to b$, where B has no rule. If you test reachability first, A and B both look fine. Then B is deleted as non-generating, $S\to AB$ goes with it, and A is left over although nothing reaches it any more. Test **generating first** and the answer is right: $S\to a$.
:::

### Practice
```gwork useless
S -> AB | a ; A -> aA | b ; B -> bC ; C -> cC | D ; D -> dD || D, then C, then B can never end. After that nobody reaches A.
S -> AB | CA ; A -> a ; B -> BC | AB ; C -> aB | b || B always contains B again.
S -> aAa | aB ; A -> aS | bD ; B -> aBa | b ; C -> abb | DD ; D -> aDa || D never ends. Nobody reaches C.
S -> Aab | AB ; A -> a ; B -> bD | bB ; C -> A | B ; D -> a || Everything ends, but nobody reaches C.
S -> AB | aC ; A -> a | BD ; B -> bB | b ; C -> cD ; D -> dD || D never ends, so C never ends.
S -> AB | aC ; A -> a | BD ; B -> bB | b ; C -> cD ; D -> dD | aB || Here D has $aB$. Every variable is useful and nothing changes.
A -> Bac | bTC | ba ; T -> aB | TB ; B -> aTB | bBC ; C -> TBc | aBC | ac || The start symbol is A. B and T never end. After that nobody reaches C.
```

:::bn
দুইটা প্রশ্ন করো। **এক:** এই variable কি কখনো শেষ হয়, মানে শুধু terminal-এ পৌঁছায়? না হলে বাদ। **দুই:** $S$ থেকে কি এখানে আসা যায়? না হলে বাদ। আগে প্রথমটা, পরে দ্বিতীয়টা। উল্টো করলে কিছু আবর্জনা থেকে যায়।
:::

## A full exam question {#full} | CFG simplification: 39
Spring 2025: remove the ε-productions, then the unit productions, then the useless symbols.

```cfg F0
S -> AX | B | ε
A -> aS | ε
B -> bA | C
C -> cB | ε
X -> aB | b
nullable S A C | B
```

**Step 1.** Round 1: S, A and C have an ε-rule. Round 2: B, because $B\to C$. X always has a terminal, so it is not nullable.

```cfg F1 title="After step 1" marks
S -> AX | +X | B | ε
A -> aS | +a
B -> bA | +b | C
C -> cB | +c
X -> aB | +a | b
same F0 7
is noeps
units S : X B C
units B : C
```

$S\to\varepsilon$ stays, because S is the start symbol.

**Step 2.** S reaches X, B and C. B reaches C.

```cfg F2 title="After step 2" marks
S -> AX | +aB | +a | +b | +bA | +cB | +c | ε
A -> aS | a
B -> bA | b | +cB | +c
C -> cB | c
X -> aB | a | b
same F0 7
is noeps nounit
gen S A B C X
reach S A B X
```

**Step 3.** Every variable has a rule with terminals only, so all of them are generating. From S we reach A, X and B. Nobody uses C any more, so delete it.

```cfg F3 title="After step 3"
S -> AX | aB | a | b | bA | cB | c | ε
A -> aS | a
B -> bA | b | cB | c
X -> aB | a | b
same F0 7
is noeps nounit useful
```

The last part of the question, Chomsky normal form, is solved in [[normal-forms#full|the next lesson]].

## Try any grammar {#try}
```sim simplify p=s25
```
