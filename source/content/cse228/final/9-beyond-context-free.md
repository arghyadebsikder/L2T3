---
title: Languages that are not context-free
short: Not CFL
desc: The pumping lemma for context-free languages, four proofs, closure properties, and what can be decided
lead: One stack can match one pair of counts. Two pairs at the same time are too much, and the second pumping lemma proves it.
keys: pumping lemma for cfl context-free languages uvxyz uvwxy a^n b^n c^n a^i b^j c^k i<j<k ww closure properties intersection decidable undecidable emptiness membership finiteness homomorphism
---
## A tall tree repeats a variable {#idea} | Pumping lemma, CFL: 2–11
For regular languages a long string repeats a **state**. For context-free languages a long string has a tall parse tree, and a tall tree repeats a **variable** on one path.

Take a grammar in [[normal-forms|Chomsky normal form]] with $m$ variables. Its trees are binary, so a string of length $2^m$ or more needs a path with at least $m+1$ variables. Two of them must be the same. Call it $A$.

```fig pumptree
cap The tree of w, then with the outer A replaced by the inner one, then with the inner A replaced by the outer one
```

The outer $A$ makes $vxy$, the inner $A$ makes $x$. Wherever an $A$ stands we may hang either of the two. So $uxz$, $uvxyz$, $uvvxyyz$, … are all in the language. The parts $v$ and $y$ are always repeated **together**.

## The statement {#lemma} | Pumping lemma, CFL: 4
:::def Pumping lemma for context-free languages
If $L$ is context-free, there is a number $p$ such that **every** $w\in L$ with $|w|\ge p$ can be cut into $w=uvxyz$ with

- $|vxy|\le p$
- $|vy|\ge1$, so v and y are not both empty
- $uv^ixy^iz\in L$ for **every** $i\ge0$
:::

| | Regular | Context-free |
|---|---|---|
| Cut into | 3 parts, $xyz$ | 5 parts, $uvxyz$ |
| Repeated | $y$ | $v$ and $y$ together |
| Short part | $\lvert xy\rvert\le p$, at the **beginning** | $\lvert vxy\rvert\le p$, **anywhere** in the string |

:::note Letters on your slides
The CFL slides and parts of the Course 2 notes write $z=uvwxy$ with $|vwx|\le n$ and $|vx|\ge1$. It is the same lemma: their $w$ is our $x$, their $x$ is our $y$.
:::

## The idea behind every proof {#pattern}
The window $vxy$ has at most $p$ letters. If the string has blocks of at least $p$ equal letters, the window can touch **at most two neighbouring blocks**.

```fig split
row a,p,4 b,p,4 c,p,4
cut u,2.6 v,.7,hot x,1.3 y,.7,hot z,6.7
cap The window v x y can never reach from the a's to the c's.
```

So at least one block does not change when we pump, while another one does.

:::bn
Window $vxy$-এর দৈর্ঘ্য সর্বোচ্চ $p$, আর প্রতিটা block-এ $p$টা অক্ষর। তাই window একসাথে তিনটা block ছুঁতে পারে না, বড়জোর পাশাপাশি দুইটা। Pump করলে দুইটা block বদলায়, তৃতীয়টা বদলায় না। তাই তিনটা আর সমান থাকে না।
:::

## Example 1: aⁿbⁿcⁿ {#anbncn} | Context-free slides: 38, Course 2 pumping lemma: 2–3
Assume $L=\{a^nb^nc^n\mid n\ge1\}$ is context-free with pumping length $p$. Choose $w=a^pb^pc^p$. Then $w=uvxyz$ with $|vxy|\le p$ and $|vy|\ge1$.

- **Case 1: vxy has no c.** Take $i=0$. We lose at least one a or b, but the number of c's is still $p$.
- **Case 2: vxy has no a.** Take $i=0$. We lose at least one b or c, but the number of a's is still $p$.

There is no other case, because a window with a's **and** c's would have to contain all $p$ b's and would be longer than $p$. In both cases the three counts are not equal, so $uxz\notin L$. Contradiction: $L$ is not context-free. $\blacksquare$

## Example 2: $a^ib^jc^k$ with i < j < k {#ijk} | Course 2 pumping lemma: 3–4
This is [[solved-spring-26#4a|Spring 26, question 4(a)]]. Choose the string where the conditions are as **tight** as possible:

$$ w=a^pb^{p+1}c^{p+2} $$

Now one letter too many or too few already breaks a condition.

| Case | Choose | What happens |
|---|---|---|
| vy has a **b**, but vxy has no c | $i=2$ | at least $p+2$ b's, still $p+2$ c's, so $j<k$ is false |
| vy has **only a's** | $i=2$ | at least $p+1$ a's, still $p+1$ b's, so $i<j$ is false |
| vxy has a c, and vy has a **b** | $i=0$ | at most $p$ b's, still $p$ a's, so $i<j$ is false |
| vxy has a c, and vy has **only c's** | $i=0$ | at most $p+1$ c's, still $p+1$ b's, so $j<k$ is false |

If vxy contains a c, it cannot contain an a, because $p+1$ b's lie between them. So the table covers every possible cut. Each one leaves the language. $\blacksquare$

:::tip Left side up, right side down
If the window is near the **smallest** block, pump up ($i=2$) so that it grows too big. If it is near the **biggest** block, pump down ($i=0$) so that it becomes too small.
:::

## Example 3: $0^i10^i10^i$ {#blocks} | Pumping lemma, CFL: 12–15
$\{0^i10^i\}$ is context-free: $S\to0S0\mid010$. With **three** equal blocks it is not. Choose $w=0^p10^p10^p$.

- **vy has no 0.** Then vy holds a 1. With $i=0$ at most one 1 is left, but every string of $L$ has exactly two.
- **vy has a 0.** The window is too short to reach all three blocks of 0's. With $i=0$ at least one block still has $p$ zeros and another has fewer. If a 1 is lost too, the string is wrong anyway.

Both cases leave $L$. $\blacksquare$

## Example 4: ww {#ww} | Context-free slides: 39
$\{ww\mid w\in\{0,1\}^*\}$ is not context-free, although $\{ww^R\}$ is. A stack gives the first half back **in reverse**, not in the same order. The proof uses $0^p1^p0^p1^p$: if the window lies in the first or the second half, pumping shifts the middle and the halves differ. If it lies over the middle, $i=0$ leaves $0^p1^j0^k1^p$ where $j$ and $k$ are not both $p$, so the halves differ too.

## Play the game {#try}
```sim pump k=cfl
```

## Closure properties {#closure} | Pumping lemma, CFL: 28–49, Context-free slides: 40
| Operation | Regular | Context-free | How |
|---|---|---|---|
| Union | yes | **yes** | $S\to S_1\mid S_2$ |
| Concatenation | yes | **yes** | $S\to S_1S_2$ |
| Star | yes | **yes** | $S\to S_1S\mid\varepsilon$ |
| Reversal | yes | **yes** | write every right side backwards |
| Homomorphism | yes | **yes** | replace every terminal $a$ by $h(a)$ in the rules |
| Intersection | yes | **no** | see below |
| Difference | yes | **no** | $L\cap M=L-(L-M)$, so it would give intersection |
| Intersection with a **regular** language | yes | **yes** | run the PDA and a DFA at the same time |

**Examples.** The reversal of $S\to0S1\mid01$ is $S\to1S0\mid10$. With $h(0)=ab$ and $h(1)=\varepsilon$ the same grammar becomes $S\to abS\mid ab$.

**Why intersection fails.** Both of these are context-free, because each compares only one pair:

$$ L_2=\{0^n1^n2^i\mid n,i\ge1\} \qquad L_3=\{0^i1^n2^n\mid n,i\ge1\} $$

A string in both has as many 0's as 1's **and** as many 1's as 2's. So $L_2\cap L_3=\{0^n1^n2^n\}$, and that is not context-free.

```cfg L2 hide
S -> AB
A -> 0A1 | 01
B -> 2B | 2
check 012 8 : w => { const k = w.match(/^(0+)(1+)(2+)$/); return !!k && k[1].length === k[2].length }
```

## What can be decided {#decide} | Pumping lemma, CFL: 16–27, Context-free slides: 44
| Question about a CFL | Decidable? | How |
|---|---|---|
| Is $w\in L$? | yes | [[normal-forms#cyk|CYK table]], about $n^3$ steps |
| Is $L$ empty? | yes | check whether $S$ is a [[simplification#useless|generating]] variable |
| Is $L$ finite? | yes | it is infinite if there is a string with length from $p$ to $2p-1$ |
| Is a grammar ambiguous? | **no** | no algorithm exists |
| Do two grammars make the same language? | **no** | no algorithm exists |
| Is $L_1\cap L_2$ empty? | **no** | no algorithm exists |

To talk about “no algorithm exists” we need an exact model of an algorithm. That is the [[turing-machines|Turing machine]].
