---
title: Karnaugh maps
short: K-maps
desc: Map layouts, grouping rules, worked maps for 2, 3 and 4 variables, don't-care conditions
lead: A truth table folded so that neighbours differ in one variable. Circle the 1s and read off the shortest answer.
keys: kmap karnaugh dont care prime implicant grouping
---
## What a K-map is | 2–3
A **K-map** is a truth table drawn as a grid in which neighbouring cells differ in exactly **one** variable. An $n$-variable map has $2^n$ cells. It is practical for 2 to 4 variables.

The rows and columns use **Gray code**: 00, 01, **11, 10**. So 11 comes before 10, and the cell numbers jump: 0, 1, **3, 2**.

:::cols
```kmap
vars A B
ones 
plain
cap 2 variables
```
```kmap
vars A B C
ones 
plain
cap 3 variables
```
```kmap
vars A B C D
ones 
plain
cap 4 variables
```
:::

The small number in each cell is its minterm. Put 1 in the cells of $\sum m$, 0 in the cells of $\prod M$ and X for don’t-cares.

**Edges are neighbours too.** The left column touches the right column, the top row touches the bottom row, and the four corners of a 4-variable map touch each other.

## Grouping rules {#rules} | 4–5
```flow
Plot the 1s (and the Xs)
Circle rectangular groups of 1, 2, 4, 8 or 16 cells
Read each group: keep the variables that **do not change** (1 → plain, 0 → primed), drop the ones that change
OR all the terms together
```

It works because two neighbours differ in one variable, and that variable cancels: $aP+a'P=P$.

- Make every group **as large as possible** → fewest letters in the term.
- Use **as few groups as possible** → fewest terms.
- Overlapping is fine if it makes a group bigger. Diagonal groups are not allowed.
- Drop any group whose 1s are already covered by the others.

| Group size | Letters left, n = 3 | Letters left, n = 4 |
|---|---|---|
| 1 | 3 | 4 |
| 2 | 2 | 3 |
| 4 | 1 | 2 |
| 8 | 0 (F = 1) | 1 |

A group of $2^k$ cells leaves $n-k$ letters.

## Two and three variables {#three} | 6–8
:::cols
```kmap
vars A B
ones 0 1 3
cap $\sum m(0,1,3)=A'+B$
```
```kmap
vars A B C
ones 0 3 5
cap No two 1s touch, so nothing merges
```
```kmap
vars A B C
ones 2 6 7
cap $AB+BC'$. Cell 6 is used twice
```
```kmap
vars x y z
ones 2 3 4 5
cap $x'y+xy'$
```
```kmap
vars x y z
ones 3 4 6 7
cap $yz+xz'$. The orange pair wraps around
```
```kmap
vars A B C
ones 1 2 3 5 7
cap $C+A'B$
```
```kmap
vars x y z
ones 0 2 4 5 6
cap $z'+xy'$. The group of four wraps around
```
```kmap
vars A B C
ones 1 2 3 6
cap $A'C+BC'$
```
:::

**Using the 0s (POS).** Group the 0s instead of the 1s. You get $F'$, then complement it with De Morgan. For $\sum m(2,6,7)$ the 0s give $F'=B'+A'C$, so $F=B(A+C')$.

```kmap
vars A B C
ones 2 6 7
pos
cap Each group of 0s becomes one bracket: $F=B(A+C')$
```

:::note Drawing styles
Some books put A across the top or use AB for the columns. The cell numbers move, but the groups and the answer stay the same.
:::

## Four variables {#four} | 9–11
```kmap
vars w x y z
ones 0 1 2 4 5 6 8 9 12 13 14
cap $F=y'+w'z'+xz'$. A group of eight leaves one letter
```

:::cols
```kmap
vars A B C D
ones 0 1 2 6 8 9 10
cap $B'D'+B'C'+A'CD'$. The four corners make $B'D'$
```
```kmap
vars A B C D
ones 1 2 4 6 9
cap $B'C'D+A'BD'+A'CD'$. Start with the 1 that has only one neighbour
```
:::

**Different groupings, different cost.** Many groupings can cover all the 1s, but not all of them are the shortest.

:::cols
```kmap
vars A B C D
ones 2 3 4 5 7 8 10 13 15
cap Shortest: four terms
```
```kmap
vars A B C D
ones 0 5 7 8 10 12 14 15
group 8,10,12,14
group 0,8
group 5,7
group 14,15
cap Cell 15 needs only one of $ABC$ or $BCD$. Using both is redundant
```
:::

## Don’t-care conditions {#dont-care} | 12
Some inputs never happen. BCD uses 4 bits but only 10 of the 16 codes, so 6 are never used. Mark them **X**.

:::def The rule for X
Treat an X as 1 **only if it makes a group bigger**. Otherwise ignore it. You must cover every 1. You never have to cover an X.
:::

:::cols
```kmap
vars A B C
ones 0 2 6
dc 1 3 5
cap Xs at 1 and 3 complete the group $A'$. The X at 5 is not needed
```
```kmap
vars w x y z
ones 1 3 7 11 15
dc 0 2 5
group 3,7,11,15
group 1,3,5,7
cap X at 5 helps: $F=yz+w'z$
```
```kmap
vars A B C D
ones 1 3 9 11
dc 5 7 13 15
cap All four Xs help: $B'D$ shrinks to $D$
```
```kmap
vars A B C D
ones 0 1
dc 15
cap This X cannot help, so leave it out
```
:::

## Try any map {#solver}
```sim kmap n=4 on=0,1,5,7,9,13,15 dc=2,3,10,12
```

It opens on [[solved-spring-26#2a|Spring 26 Q2(a)]]. K-maps with don’t-cares are asked every semester: see also [[solved-fall-25#2|Fall 25 Q2]] and the unusual [[solved-fall-26#2b|Fall 26 Q2(b)]], where you must decide whether a don’t-care is needed at all.
