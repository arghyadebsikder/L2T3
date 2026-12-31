---
title: Boolean algebra
short: Boolean algebra
desc: Laws, duality, the three extra rules and step-by-step simplification
lead: Fewer terms mean fewer gates. These laws let you shrink an expression by hand.
keys: absorption de morgan dominance idempotent
---
## Why simplify | 2
A shorter expression gives a cheaper, faster circuit that uses less power.

- Fewer **terms** → fewer gates.
- Fewer **variables in a term** → fewer inputs on each gate.

There are two main ways to simplify: **algebra** (this lesson) and the **Karnaugh map** ([[k-maps|lesson 5]]). A third way, tabulation, is for functions with many variables.

:::tip A plan that works
1. Open the brackets.
2. Remove repeats ($x+x=x$).
3. Absorb or factor until nothing more cancels.
:::

## The laws {#laws} | 3
| Law | OR form | AND form |
|---|---|---|
| Identity | $x+0=x$ | $x\cdot1=x$ |
| Complement | $x+x'=1$ | $x\cdot x'=0$ |
| Idempotent | $x+x=x$ | $x\cdot x=x$ |
| Dominance | $x+1=1$ | $x\cdot0=0$ |
| Involution | $(x')'=x$ | |
| Commutative | $x+y=y+x$ | $xy=yx$ |
| Associative | $x+(y+z)=(x+y)+z$ | $x(yz)=(xy)z$ |
| Distributive | $x(y+z)=xy+xz$ | $x+yz=(x+y)(x+z)$ |
| De Morgan | $(x+y)'=x'y'$ | $(xy)'=x'+y'$ |
| Absorption | $x+xy=x$ | $x(x+y)=x$ |

You can check any law with a truth table. Here is De Morgan: the last two columns match in every row.

```truth
vars x y
(x+y)' := (x+y)'
x'y' := x'y'
```

## Duality and useful identities {#duality} | 4
**Duality principle:** take a true identity, swap AND with OR and swap 0 with 1. You get another true identity.

$$ A(B+C)=AB+AC \quad\Longleftrightarrow\quad A+BC=(A+B)(A+C) $$

Three more that appear again and again:

$$ y(x+x')=y \qquad x'y+xy'=x\oplus y \qquad x'y'+xy=(x\oplus y)' $$

## Three extra rules | 5
:::cols 2
:::ex Rule A: $A+AB=A$
$$ \begin{aligned} A+AB &= A(1+B)\\ &= A\cdot1 = A \end{aligned} $$
:::
:::ex Rule B: $A+A'B=A+B$
$$ \begin{aligned} A+A'B &= A+AB+A'B\\ &= A+B(A+A')\\ &= A+B \end{aligned} $$
This is the rule you will use most.
:::
:::ex Rule C: $(A+B)(A+C)=A+BC$
$$ \begin{aligned} &= AA+AC+AB+BC\\ &= A(1+C+B)+BC\\ &= A+BC \end{aligned} $$
:::
:::

## Worked examples {#examples} | 6–7
:::ex Example 1: $AB+A(B+C)+B(B+C)$
$$ \begin{aligned} &= AB+AB+AC+BB+BC && \text{distribute}\\ &= AB+AC+B+BC && AB+AB=AB,\; BB=B\\ &= AB+AC+B && B+BC=B\\ &= \mathbf{B+AC} && AB+B=B \end{aligned} $$
:::

:::ex Example 2: $F=A'B+BC'+BC+AB'C'$
$$ \begin{aligned} &= A'B+BC'+BC'+BC+AB'C' && \text{repeat } BC' \text{ (idempotent)}\\ &= A'B+B(C'+C)+C'(B+AB') && \text{factor}\\ &= A'B+B+C'(B+A) && C'+C=1,\; B+AB'=B+A\\ &= B+BC'+AC' && A'B+B=B\\ &= \mathbf{B+AC'} && B+BC'=B \end{aligned} $$
:::

:::ex Example 3: $f(a,b,c,d)=\sum m(3,7,11,12,13,14,15)$
$$ \begin{aligned} &= cd(a'b'+a'b+ab')+ab(c'd'+c'd+cd'+cd)\\ &= cd(a'+ab')+ab\\ &= cd(a'+b')+ab && \text{Rule B}\\ &= cd(ab)'+ab && \text{De Morgan}\\ &= \mathbf{ab+cd} && X+X'Y=X+Y \end{aligned} $$
:::

:::note The limit of algebra
You must see which law to apply, and it is easy to stop too early. A K-map makes the same simplification visual, so use it to check your answer.
:::

Try your own expression. The lab below finds the simplest form, so you can compare.

```sim expr e="AB + A(B+C) + B(B+C)" vars="A B C"
```

:::more Practice from the class sheet
1. $F=A'B+AB'+AB$ → **$A+B$**
2. $F=A+A'B+AB'$ → **$A+B$**
3. $F=ABC+A'BC+AB'C+ABC'$ → **$AB+BC+AC$**
4. $F=A'B'C+A'BC+ABC'+ABC$ → **$A'C+AB$**
5. $F=AB+A'C+BC$ → **$AB+A'C$** (the term $BC$ is redundant: this is the *consensus theorem*)
:::
