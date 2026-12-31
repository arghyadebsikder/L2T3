---
title: Derivations and parse trees
short: Derivation
desc: Leftmost and rightmost derivations, parse trees, and how the two belong together
lead: A derivation is the list of steps that makes a string. A parse tree is a picture of the same steps, without the order.
keys: lmd rmd leftmost derivation rightmost derivation parse tree derivation tree yield partial derivation tree mixed derivation sentential form syntax tree
---
## Leftmost and rightmost {#lmd} | CFG notes: 8–10
A sentential form can hold several variables. Which one is replaced first? There are two fixed orders.

| Order | In every step |
|---|---|
| Leftmost derivation (LMD) | replace the variable that stands **furthest left** |
| Rightmost derivation (RMD) | replace the variable that stands **furthest right** |

Make $aabb$ with this grammar:

```cfg G
S -> AB
A -> aA | a
B -> bB | b
trees aabb 1
check ab 9 : /^a+b+$/.test(w)
```

```derive G w=aabb
```

The underlined variable is the one that is replaced next. The rule that was used stands on the right. Both derivations end with the same string and use the same five rules. Only the order is different.

:::tip Write it like this in the exam
Replace **one** variable per line. Underline it. Write the rule at the right margin. Copy every other symbol exactly as it was. Most lost marks come from replacing two variables in one line.
:::

:::note Mixed derivation
If you jump between left and right you still get a correct derivation, but it is neither leftmost nor rightmost. Lecture 2, slides 18–19 call it a mixed derivation.
:::

## Parse trees {#tree} | CFG notes: 11–12, Lecture 2: 16–20
| Part of the tree | What stands there |
|---|---|
| Root | the start symbol |
| Inner nodes | variables |
| Children of a node, left to right | the right side of the rule that was used |
| Leaves | terminals or ε |
| **Yield**: the leaves read from left to right | the string |

```ptree G w=aabb count=1
cap The yield is a a b b
```

### Building a tree step by step
Every step of a derivation hangs one right side under one variable. With $S\to aAB,\ A\to Bba,\ B\to bB\mid c$ the string $acbabc$ grows like this:

```cfg T hide
S -> aAB
A -> Bba
B -> bB | c
trees acbabc 1
check abc 7 : /^ab*cbab*c$/.test(w)
```

```ptree T w=acbabc steps=l gap=8 vh=40
```

The first four pictures still have variables among their leaves. Such a tree is a **partial derivation tree**, and its yield is a sentential form.

:::bn
Parse tree আঁকা মানে derivation-টাকেই ছবি বানানো। যেই variable-এ rule লাগালাম, তার নিচে rule-এর ডান পাশটা ঝুলিয়ে দিলাম। শেষে পাতাগুলো বাম থেকে ডানে পড়লে string-টা পাওয়া যায়। না মিললে কোথাও ভুল আছে।
:::

## One tree, one LMD, one RMD {#relation} | CFG: 4–8, CFG notes: 13
- Every parse tree has **exactly one** leftmost and **exactly one** rightmost derivation.
- Every derivation has exactly one parse tree.
- All derivations of one tree have the same number of steps: the number of inner nodes.

So you can read both derivations from the tree. Start at the root. For the LMD always finish the **left** branch first, for the RMD always finish the **right** branch first.

:::note Different steps do not mean ambiguous
LMD and RMD normally look different, even for a perfectly good grammar. A grammar is ambiguous only when one string has **two different trees**. That is the [[ambiguity|next lesson]].
:::

## Try it {#try}
```sim deriv p=AB
```

## Worked examples {#examples} | CFG slides: 7–8, Lecture 2: 21–27
:::more id + id
Lecture 2, slide 26. Write $i$ for id.
```cfg E1
E -> E+T | T
T -> i
trees i+i 1
```
```derive E1 w=i+i
```
```ptree E1 w=i+i
```
:::

:::more 0110011 from the “blocks” grammar
CFG slides 7–8. $S\to\varepsilon$ ends the list of blocks.
```cfg B1
S -> AS | ε
A -> A1 | 0A1 | 01
trees 0110011 1
```
```derive B1 w=0110011
```
```ptree B1 w=0110011
```
:::

:::more abaabaa
Lecture 2, slide 21.
```cfg A1
S -> aAS | a
A -> bS
trees abaabaa 1
```
```derive A1 w=abaabaa
```
```ptree A1 w=abaabaa
```
:::

:::more aaabbabbba, the long one
Lecture 2, slide 27 and Course 2, Lecture 6, slides 9–13. This string even has three parse trees, because the grammar is [[ambiguity#slide12|ambiguous]]. Here is the one from Lecture 6.
```cfg L1
S -> aB | bA
A -> aS | bAA | a
B -> bS | aBB | b
```
```derive L1 w=aaabbabbba n=1
```
```ptree L1 w=aaabbabbba
```
:::
