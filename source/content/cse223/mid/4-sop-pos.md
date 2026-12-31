---
title: SOP, POS and canonical forms
short: SOP & POS
desc: Minterms, maxterms, canonical and standard forms, and converting between them
lead: Every truth table can be written in two standard ways: from its 1s or from its 0s.
keys: sum of products product of sums minterm maxterm canonical standard
---
## Function, expression, SOP and POS | 2
A Boolean **function** $F(A,B,C)$ fixes the output for every input. An **expression** such as $AB+A'C$ is one way to write that function. One function can have many expressions.

| | SOP: sum of products | POS: product of sums |
|---|---|---|
| Looks like | $xyz+x'yz+xy'z+\dots$ | $(x+y+z)(x'+y+z)\dots$ |
| Gates | ANDs feeding one OR | ORs feeding one AND |
| Built from | the **1s** of the function | the **0s** of the function |

## Minterms and maxterms {#minterms} | 3
- A **minterm** is an AND of *all* variables. It is 1 for exactly one input combination. Write a variable plain if it is 1, with a prime if it is 0.
- A **maxterm** is an OR of *all* variables. It is 0 for exactly one combination. Here it is the other way round: plain if the variable is 0, with a prime if it is 1.

| # | A | B | C | Minterm | Maxterm | F |
|---|---|---|---|---|---|---|
| 0 | 0 | 0 | 0 | $A'B'C'$ | $A+B+C$ | 0 |
| 1 | 0 | 0 | 1 | $A'B'C$ | $A+B+C'$ | **1** |
| 2 | 0 | 1 | 0 | $A'BC'$ | $A+B'+C$ | 0 |
| 3 | 0 | 1 | 1 | $A'BC$ | $A+B'+C'$ | **1** |
| 4 | 1 | 0 | 0 | $AB'C'$ | $A'+B+C$ | 0 |
| 5 | 1 | 0 | 1 | $AB'C$ | $A'+B+C'$ | 0 |
| 6 | 1 | 1 | 0 | $ABC'$ | $A'+B'+C$ | **1** |
| 7 | 1 | 1 | 1 | $ABC$ | $A'+B'+C'$ | **1** |

This is the table of $F=AB+A'C$. So

$$ F=\sum m(1,3,6,7)=\prod M(0,2,4,5) $$

The two lists never overlap and together cover every row. That is the quickest check of your answer.

:::note How many are there?
With $n$ variables there are $2^n$ minterms and $2^{2^n}$ different functions. For $n=3$ that is 8 minterms and 256 functions.
:::

## Canonical and standard forms {#forms} | 4, 7
For the same $F=AB+A'C$:

| | Canonical (every variable in every term) | Standard (simplified) |
|---|---|---|
| SOP | $A'B'C+A'BC+ABC'+ABC$ | $AB+A'C$ |
| POS | $(A+B+C)(A+B'+C)(A'+B+C)(A'+B+C')$ | $(A+C)(A'+B)$ |

**Canonical form**
- Good: it is unique, clear, and can describe any function.
- Bad: it gets long, takes work to compute and repeats information.

**Standard form** is short and is what you build in hardware. It comes from the truth table, a K-map or algebra.

## Converting to canonical form {#convert} | 5–6
**To canonical SOP:** find the missing variables of each term and multiply by $(X+X')$, which equals 1.

:::ex $F=A+B'C$ as a sum of minterms
$$ A = A(B+B')(C+C') = ABC+ABC'+AB'C+AB'C' $$
$$ B'C = B'C(A+A') = AB'C+A'B'C $$
Join them and write the repeated term $AB'C$ once:
$$ F=A'B'C+AB'C'+AB'C+ABC'+ABC=\sum m(1,4,5,6,7) $$
:::

**To canonical POS:** list the rows where F = 0 and write a maxterm for each.

:::ex $F=xy+x'z$ as a product of maxterms
```truth
vars x y z
idx
xy := xy
x'z := x'z
F := xy+x'z
```
F is 0 in rows 0, 2, 4 and 5, so
$$ F=(x+y+z)(x+y'+z)(x'+y+z)(x'+y+z')=\prod M(0,2,4,5) $$
:::

:::fix Slide correction
An older version of this slide lists only three maxterms for this example. Row 5 (x = 1, y = 0, z = 1) also gives F = 0, so $(x'+y+z')$ must be there too.
:::

:::tip Fast way in the exam
Do not expand by algebra if you are short of time. Mark which cells each term covers: $AC$ covers every row with A = 1 and C = 1. Collect the row numbers for SOP; the numbers left over are the POS.
:::

```sim expr e="A'B' + AC + BD'" vars="A B C D"
```

The expression in the box is the one from [[solved-fall-26#2a|Fall 26 Q2(a)]]. A similar question is [[solved-spring-26#1c|Spring 26 Q1(c)]].
