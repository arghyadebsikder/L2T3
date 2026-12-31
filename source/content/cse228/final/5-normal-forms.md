---
title: Normal forms and the CYK table
short: CNF
desc: Chomsky normal form step by step, Greibach normal form, and testing a string with the CYK table
lead: A normal form allows only one or two shapes of rules. That makes proofs short, and a simple table can decide whether a string is in the language.
keys: cnf chomsky normal form gnf greibach normal form cyk membership algorithm conversion parsing triangular table convert cfg to cnf
---
## Chomsky normal form {#cnf} | CNF Form: 2–3, Lecture 1 CNF: 2, 6–7
A grammar is in **Chomsky normal form** (CNF) if every rule has one of these shapes:

| Shape | In words |
|---|---|
| $A\to BC$ | exactly **two variables** |
| $A\to a$ | exactly **one terminal** |
| $S\to\varepsilon$ | only the start symbol, and only if ε is in the language |

:::cols 2
```cfg C1 title="In CNF"
S -> AS | a
A -> SA | b
is cnf
```
```cfg C2 title="Not in CNF"
S -> AS | AAS
A -> SA | aa
cap $AAS$ has three variables, $aa$ has two terminals.
```
:::

**Why it is useful.** Every rule either splits one variable into two or turns a variable into one letter. So a string of $n$ letters needs $n-1$ splits and $n$ letters, together exactly $2n-1$ steps. The parse tree is a binary tree. This is the base of the CYK table below and of the [[beyond-context-free|pumping lemma for context-free languages]].

## How to convert {#convert} | CNF Form: 4–8, Course 2 CNF: 34–37
```flow
Remove the ε-productions, the unit productions and the useless symbols, as in the last lesson.
**Terminals.** In every right side of length 2 or more, replace each terminal by a new variable. For a write X → a.
**Long rules.** Cut every right side with 3 or more variables into pairs, with new variables.
```

Rules that already look like $A\to a$ stay as they are.

The example from the Course 2 slides, 28–32:

:::cols 3
```cfg D0 title="Given"
S -> ABa
A -> aab
B -> Ac
```
```cfg D1 title="Terminals"
S -> ABT1
A -> T1T1T2
B -> AT3
T1 -> a
T2 -> b
T3 -> c
same D0 8
```
```cfg D2 title="Pairs"
S -> AV1
V1 -> BT1
A -> T1V2
V2 -> T1T2
B -> AT3
T1 -> a
T2 -> b
T3 -> c
same D0 8
is cnf
```
:::

:::tip Reuse the new variables
If the same pair appears twice, use the same new variable twice. And a terminal needs only one new variable for the whole grammar.
:::

:::bn
CNF-এ ডান পাশে হয় **দুইটা variable**, নয় **একটা terminal**। তাই দুইটা কাজ: লম্বা rule-এর ভেতরে terminal থাকলে তার জন্য নতুন variable নাও ($X\to a$), আর তিন বা বেশি variable থাকলে দুইটা দুইটা করে ভাঙো ($ABC$ হবে $AV$, যেখানে $V\to BC$)।
:::

## A full exam question {#full} | CNF Form: 9–11, CFG simplification: 39
### Spring 2025, last part
In the [[simplification#full|last lesson]] we stopped here:

```cfg E0
S -> AX | aB | a | b | bA | cB | c | ε
A -> aS | a
B -> bA | b | cB | c
X -> aB | a | b
```

Three terminals stand inside longer rules: a, b and c. Give them $P\to a$, $Q\to b$, $R\to c$.

```cfg E1 title="Chomsky normal form"
S -> AX | PB | a | b | QA | RB | c | ε
A -> PS | a
B -> QA | b | RB | c
X -> PB | a | b
P -> a
Q -> b
R -> c
same E0 7
is cnf
```

No right side is longer than two, so there is nothing to cut.

:::note If S must not stand on a right side
Here S stands on the right side of $A\to PS$, and $S\to\varepsilon$ exists. Some books forbid that. Then add a new start symbol: it gets all rules of S, and S itself loses the ε.
```cfg E2 hide
Z -> AX | PB | a | b | QA | RB | c | ε
S -> AX | PB | a | b | QA | RB | c
A -> PS | a
B -> QA | b | RB | c
X -> PB | a | b
P -> a
Q -> b
R -> c
same E0 7
is cnf
```
$$ S_0\to AX\mid PB\mid QA\mid RB\mid a\mid b\mid c\mid\varepsilon \qquad S\to AX\mid PB\mid QA\mid RB\mid a\mid b\mid c $$
:::

### An example with long rules
CNF Form, slides 9–11: $S\to aXbX,\ X\to aY\mid bY\mid\varepsilon,\ Y\to X\mid c$.

```cfg G0 hide
S -> aXbX
X -> aY | bY | ε
Y -> X | c
nullable X | Y
```
X is nullable, then Y because $Y\to X$. Y reaches X with a unit production. After both steps:

```cfg G1
S -> aXbX | abX | aXb | ab
X -> aY | bY | a | b
Y -> aY | bY | a | b | c
same G0 8
is noeps nounit useful
```

Now $A\to a$, $B\to b$, and the two pairs $E\to AX$ and $F\to BX$. The rule $aXbX=AXBX$ becomes $EF$:

```cfg G2 title="Chomsky normal form"
S -> EF | AF | EB | AB
X -> AY | BY | a | b
Y -> AY | BY | a | b | c
E -> AX
F -> BX
A -> a
B -> b
same G0 8
is cnf
```

### More to practise
:::more S → AbA, A → Aa | ε
CNF Form, slides 12–14. A is nullable.
```cfg H0 hide
S -> AbA
A -> Aa | ε
```
```cfg H1 title="After removing ε"
S -> AbA | bA | Ab | b
A -> Aa | a
same H0 8
```
```cfg H2 title="Chomsky normal form"
S -> TA | BA | AB | b
A -> AC | a
T -> AB
B -> b
C -> a
same H0 8
is cnf
```
:::

:::more S → ASB | AB with longer rules
Lecture 1 CNF, slides 3–5. No ε, no unit and no useless rule here. Take $C\to a$, $D\to b$, then the pairs $E\to SB$, $F\to AS$, $G\to DS$.
```cfg I0 title="Given"
S -> ASB | AB
A -> aAS | aA | a
B -> SbS | bS | Sb | b | aAS | aA | a | bb
is noeps nounit useful
```
```cfg I1 title="Chomsky normal form"
S -> AE | AB
A -> CF | CA | a
B -> SG | DS | SD | b | CF | CA | a | DD
C -> a
D -> b
E -> SB
F -> AS
G -> DS
same I0 7
is cnf
```
:::

:::more The class task: S → ε | ABBA
Lecture 1 CNF, slide 11: $S\to\varepsilon\mid ABBA,\ B\to bCb,\ A\to a,\ C\to c$.
```cfg J0 hide
S -> ε | ABBA
B -> bCb
A -> a
C -> c
```
Only $bCb$ has terminals inside, so $D\to b$. Then cut $ABBA$ and $DCD$. S is the start symbol, so $S\to\varepsilon$ may stay.
```cfg J1 title="Chomsky normal form"
S -> AX | ε
X -> BY
Y -> BA
B -> DZ
Z -> CD
A -> a
C -> c
D -> b
same J0 9
is cnf
```
:::

:::more S → aAbB
Lecture 2, slides 39–40: $S\to aAbB,\ A\to aA\mid a,\ B\to bB\mid b$.
```cfg K0 hide
S -> aAbB
A -> aA | a
B -> bB | b
```
```cfg K1 title="Chomsky normal form"
S -> XU
U -> AV
V -> YB
A -> XA | a
B -> YB | b
X -> a
Y -> b
same K0 9
is cnf
```
:::

## Greibach normal form {#gnf} | Course 2 CNF: 39–43, Lecture 2: 41
In **Greibach normal form** (GNF) every right side begins with **exactly one terminal**, and after it come only variables, maybe none:

$$ A\to a\,V_1V_2\cdots V_k,\qquad k\ge0 $$

:::cols 2
```cfg N1 title="In GNF"
S -> cAB
A -> aA | bB | b
B -> b
is gnf
```
```cfg N2 title="Not in GNF"
S -> abSb | aa
```
:::

In the second grammar the first terminal is fine, but there are more terminals behind it. Give them variables:

```cfg N3 title="Now in GNF"
S -> aBSB | aA
A -> a
B -> b
same N2 9
is gnf
```

| | CNF | GNF |
|---|---|---|
| Right side | two variables, or one terminal | one terminal, then variables |
| Steps for $n$ letters | $2n-1$ | $n$, one letter in each step |
| Finding it | always the same easy steps | hard for many grammars |
| Good for | CYK, proofs | parsing, building a pushdown automaton |

If the language does not contain ε, both forms exist for every context-free grammar.

## Testing a string with CYK {#cyk} | Course 2 CNF: 44–51, Pumping lemma CFL: 19–26
The **CYK algorithm** answers this with a triangle. The grammar must be in CNF. The cell for a piece of the string holds **all variables that can make that piece**.

```flow
Bottom row: for each letter write every variable A with a rule A → letter.
Next rows: take pieces of length 2, then 3, and so on. Cut each piece into a left and a right part in **every** possible way.
If there is a rule A → BC with B in the cell of the left part and C in the cell of the right part, write A.
The string is in the language if the start symbol S stands in the top cell.
```

Example: is $aabbb$ in the language?

```cfg Y
S -> AB
A -> BB | a
B -> AB | b
is cnf
```

```cyk Y aabbb
```

One cell in detail, the piece $aab$. It can be cut in two ways:

- $a\cdot ab$: the cells hold $\{A\}$ and $\{S,B\}$. The pair $AB$ is the right side of S and of B, so write **S, B**.
- $aa\cdot b$: the cell of $aa$ is empty, so nothing comes from here.

The top cell holds S, so $aabbb\in L(G)$. The algorithm needs about $|w|^3$ steps.

```sim cyk
```
