---
title: Ambiguous grammars
short: Ambiguity
desc: How to show that a grammar is ambiguous, seven solved examples, and how to remove the ambiguity
lead: If one string has two different parse trees, the grammar is ambiguous. To prove it you need only one such string.
keys: ambiguous grammar unambiguous two parse trees precedence associativity inherently ambiguous undecidable ll(1) balanced parentheses expression grammar
---
## What ambiguous means {#definition} | CFG: 9–13, CFG notes: 18, Lecture 7: 2–9
A grammar is **ambiguous** if at least **one** string of its language has more than one parse tree. These three statements say the same thing. Any one of them is a full proof:

- the string has two different **parse trees**
- the string has two different **leftmost** derivations
- the string has two different **rightmost** derivations

The classic example is the expression grammar with the string id + id * id. Here $i$ stands for id.

```cfg E
E -> E+E | E*E | i
trees i+i*i 2
```

```ptree E w=i+i*i n=2 t1="i + (i * i)" t2="(i + i) * i"
```

```cfg EW words hide
E -> E + E | E * E | i
```

:::cols 2
```derive EW l title="LMD of tree 1"
[E [E i] + [E [E i] * [E i]]]
```

```derive EW l title="LMD of tree 2"
[E [E [E i] + [E i]] * [E i]]
```
:::

Two trees mean two meanings. With $i=2,3,4$ the first tree gives $2+(3\cdot4)=14$, the second gives $(2+3)\cdot4=20$. A compiler cannot work with that.

:::fix Do not compare an LMD with an RMD
Course 2, Lecture 6, slide 15 says that an ambiguous grammar gives different trees for LMD and RMD. That is not a test. An LMD and an RMD of the **same** tree look different too. Compare LMD with LMD, RMD with RMD, or tree with tree.
:::

:::bn
Ambiguous মানে একই string-এর **দুই রকম অর্থ**। যেমন 2 + 3 * 4: আগে যোগ করলে 20, আগে গুণ করলে 14। প্রমাণ করতে একটা string-ই যথেষ্ট, যার দুইটা আলাদা parse tree আছে। LMD আর RMD আলাদা দেখালেই ambiguous হয় না।
:::

## How to answer in the exam {#method} | Lecture 7: 10–11
There is **no algorithm** that decides ambiguity for every grammar. The problem is undecidable. So we search by hand:

```flow
Look for a rule that repeats its own variable twice, such as S → SS or E → E + E, or for two rules that can make the same piece.
Take a short string that uses this rule **two times**, such as abba or i + i + i.
Draw one tree. Then draw another tree of the same string that starts with a **different first step**.
If you find two trees, write: “string w has two parse trees, so the grammar is ambiguous.”
```

:::tip Three operands
For a rule like $S\to S\,op\,S$ the string with **three** operands always works: group it once from the left and once from the right.
:::

## Seven examples {#examples} | Lecture 7: 12–25
### 1. S → SS, string abba
```cfg P1
S -> SS | a | b
trees abba 5
```
```ptree P1
[S [S a] [S [S b] [S [S b] [S a]]]]
[S [S [S [S a] [S b]] [S b]] [S a]]
```

### 2. Two branches make the same string, string ab
```cfg P2
S -> A | B
A -> aAb | ab
B -> abB | ε
trees ab 2
```
```ptree P2 w=ab n=2
```

### 3. Two ways to match, string aabbccdd
```cfg P3
S -> AB | C
A -> aAb | ab
B -> cBd | cd
C -> aCd | aDd
D -> bDc | bc
trees aabbccdd 2
```
The first branch makes $a^nb^nc^md^m$, the second makes $a^nb^mc^md^n$. A string with all counts equal is in both.
```ptree P3 w=aabbccdd n=2
```

### 4. A fixed shortcut, string aab
```cfg P4
S -> AB | aaB
A -> a | Aa
B -> b
trees aab 2
```
```ptree P4 w=aab n=2
```

### 5. One that is not ambiguous
```cfg P5
E -> E+T | T
T -> T*F | F
F -> i
trees i+i*i 1
trees i*i+i*i 1
```
Every string has exactly one tree. The [[#repair|next section]] explains why.

### 6. Equal numbers of a and b, string abab
```cfg P6
S -> aSbS | bSaS | ε
trees abab 2
```
```ptree P6 w=abab n=2
```

### 7. Regular expressions, string ab+a
The dot is concatenation. Write it as a terminal so that the tree is clear.
```cfg P7
R -> R+R | R.R | R* | a | b
trees a.b+a 2
```
```ptree P7 w=a.b+a n=2
```

:::more More from the other decks
**CFG slide 10**, string $abb$:
```cfg M1
S -> AS | a | b
A -> SS | ab
trees abb 2
```
```ptree M1 w=abb n=2
```
**CFG slides 9–10**, string $()()()$:
```cfg M2
S -> SS | (S) | ()
trees ()()() 2
```
```ptree M2 w=()()() n=2
```
**Lecture 2, slide 31**: the string $ab$ comes from $S\Rightarrow ab$ and from $S\Rightarrow aB\Rightarrow ab$.
```cfg M3
S -> aB | ab
A -> aAB | a
B -> ABb | b
trees ab 2
```
**Lecture 2, slide 33**: the string $abab$ comes from $S\Rightarrow abSb\Rightarrow abab$ and from $S\Rightarrow aAb\Rightarrow abSb\Rightarrow abab$.
```cfg M4
S -> a | aAb | abSb
A -> aAAb | bS
trees abab 2
```
**Lecture 2, slide 32**: the slide prints $S\to S\mid S$, but its trees use the letter b between the two S. The rule is $S\to SbS\mid a$ with the string $abababa$.
```cfg M5
S -> SbS | a
trees abababa 5
```
```ptree M5
[S [S a] b [S [S a] b [S [S a] b [S a]]]]
[S [S [S a] b [S a]] b [S [S a] b [S a]]]
```
:::

## A grammar the slide calls unambiguous {#slide12} | Lecture 6: 12–15
:::fix
Course 2, Lecture 6, slide 12 writes “unambiguous grammar” next to this one. It is ambiguous. The short string $aababb$ already has two parse trees.
:::

```cfg Q
S -> aB | bA
A -> aS | bAA | a
B -> bS | aBB | b
trees aababb 2
trees aaabbabbba 3
```
```ptree Q w=aababb n=2
```

After $S\Rightarrow aB\Rightarrow aaBB$ the rest is $babb$. The first B can take only b and leave $abb$ for the second, or take $bab$ and leave b. Both work.

## Removing the ambiguity {#repair} | CFG notes: 19, CFG: 13–24
The bad grammar does not say which operator comes first. The cure is one variable for each **level of precedence**:

```cfg FIX
E -> E+T | T
T -> T*F | F
F -> (E) | i
trees i+i*i 1
trees i+i+i 1
trees (i+i)*i 1
```

| Level | Variable | Holds |
|---|---|---|
| Lowest | $E$, expression | sums of terms |
| Middle | $T$, term | products of factors |
| Highest | $F$, factor | a bracket or a single value |

```ptree FIX w=i+i*i count=1
cap i * i sits lower in the tree, so it is calculated first
```

- **Precedence.** A plus can only appear in $E$. Below a $*$ there is no plus, unless it stands in brackets. So $*$ binds more tightly.
- **Associativity.** $E\to E+T$ repeats $E$ on the **left**, so $i+i+i$ is read as $(i+i)+i$.

:::note Both grammars make the same strings
Ambiguity belongs to the **grammar**, not to the language. Often another grammar for the same language has no ambiguity.
:::

### Balanced brackets without ambiguity
```cfg LLG
B -> (RB | ε
R -> ) | (RR
trees (())() 1
trees ()()() 1
```

$R$ makes strings with exactly one more closing bracket than opening brackets. Reading the string from left to right, the next symbol always tells which rule to use, so there is never a choice:

```derive LLG l w=(())() title=0
```

A grammar where **one** look-ahead symbol is always enough is called **LL(1)**: **l**eft-to-right scan, **l**eftmost derivation, **1** symbol. LL(1) grammars are never ambiguous.

## Inherently ambiguous languages {#inherent} | CFG: 25–27
For some languages **every** grammar is ambiguous. The standard example is $\{0^i1^j2^k\mid i=j\ \text{or}\ j=k\}$.

```cfg INH
S -> AB | CD
A -> 0A1 | 01
B -> 2B | 2
C -> 0C | 0
D -> 1D2 | 12
trees 012 2
check 012 9 : w => { const k = w.match(/^(0+)(1+)(2+)$/); return !!k && (k[1].length === k[2].length || k[2].length === k[3].length) }
```
```ptree INH w=012 n=2
```

One branch compares 0's with 1's, the other compares 1's with 2's. A string such as 012, where all three are equal, comes from both branches.

## Check your own grammar {#try}
```sim deriv p=ex set=ex,un,eq,big,f26,s26,f25
```
