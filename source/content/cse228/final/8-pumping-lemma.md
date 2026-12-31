---
title: Pumping lemma for regular languages
short: Pumping
desc: Why a long string must loop, the exact statement, and a fixed pattern for the proof
lead: A DFA has few states, so a long string must visit one state twice. The pumping lemma uses this loop to prove that a language is not regular.
keys: pumping lemma regular language non-regular proof contradiction pigeonhole principle pumping length closure properties prime square 0^n 1^n 0^n 1^3n
---
## A long string must loop {#idea} | Pumping lemma, regular: 4–10
Take a DFA with $p$ states and a string with at least $p$ letters. While it reads the first $p$ letters it is in $p+1$ places, counting the start. But there are only $p$ states. So some state $q$ is visited **twice**. This is the pigeonhole principle.

```fig pumploop
```

- $x$ is the part before the first visit to $q$.
- $y$ is the loop from $q$ back to $q$. It has at least one letter.
- $z$ is the rest.

The machine cannot notice how often we go around the loop. So if $xyz$ is accepted, then $xz$, $xyyz$, $xyyyz$ and so on are accepted too.

:::bn
5টা চেয়ার আর 6 জন মানুষ: অন্তত একটা চেয়ারে দুইজন বসবেই। DFA-এর state হলো চেয়ার। String লম্বা হলে কোনো একটা state-এ দুইবার আসতেই হবে, মানে মাঝে একটা **loop** আছে। সেই loop যতবার খুশি ঘোরা যায়, DFA টের পায় না।
:::

## The statement {#lemma} | Pumping lemma, regular: 8
:::def Pumping lemma
If $L$ is regular, there is a number $p$, the pumping length, such that **every** string $w\in L$ with $|w|\ge p$ can be cut into $w=xyz$ with

- $|y|\ge1$
- $|xy|\le p$
- $xy^iz\in L$ for **every** $i\ge0$
:::

$i=0$ removes the loop, $i=1$ is the string itself, $i=2$ goes around twice.

:::note The same lemma with other letters
| | This site, PDA 2 | Pumping lemma slides | Course 2 notes |
|---|---|---|---|
| Length | $p$ | $n$ | $c$ |
| String | $w=xyz$ | $z=uvw$ | $w=xyz$ |
:::

## What it proves, and what it does not {#use} | Course 2 pumping lemma: 1
Every regular language can be pumped. So if a language **cannot** be pumped, it is **not regular**.

:::note Never use it the other way
Some non-regular languages can be pumped too. So “it can be pumped” does **not** prove that a language is regular. To show that a language is regular, give a DFA, an NFA or a regular expression.
:::

Think of the proof as a game against someone who claims that $L$ is regular:

| Move | Who chooses | Your duty |
|---|---|---|
| 1. The number $p$ | the opponent | Keep it as the letter $p$. Never write a number like 5 |
| 2. A string $w\in L$ with $\lvert w\rvert\ge p$ | **you** | Choose it so that the next move is boring |
| 3. The cut $w=xyz$ | the opponent | Your argument must work for **every** legal cut |
| 4. The number $i$ | **you** | One $i$ that leaves the language is enough |

## The proof, line by line {#pattern}
```flow
**Assume** that $L$ is regular. Then the pumping lemma holds. Let $p$ be the pumping length.
**Choose** a string $w$ that depends on $p$. Say that $w\in L$ and $|w|\ge p$.
**Cut.** By the lemma $w=xyz$ with $|xy|\le p$ and $|y|\ge1$.
**Look at y.** Because $|xy|\le p$, both x and y lie inside the first $p$ letters. If these are all the same letter, y is $0^k$ with $k\ge1$.
**Pump.** Take $i=0$ or $i=2$ and count the letters again.
**Contradiction.** The new string is not in $L$. So the assumption was wrong and $L$ is **not regular**.
```

:::tip Choose w so that it begins with p equal letters
Then the condition $|xy|\le p$ forces y to consist of this one letter only, and there is just **one** case.
:::

## Example 1: 0ⁿ1ⁿ {#anbn} | Course 2 pumping lemma: 2, PDA 2: 32
Show that $L=\{0^n1^n\mid n\ge0\}$ is not regular.

Assume it is, with pumping length $p$. Choose $w=0^p1^p$. It is in $L$ and $|w|=2p\ge p$.

```fig split
row 0,p,5 1,p,5
cut x,1.6 y,1.4,hot z,7
cap $|xy|\le p$, so x and y are inside the 0's.
```

So $y=0^k$ with $1\le k\le p$. Take $i=2$:

$$ xy^2z=0^{p+k}1^p $$

There are $p+k$ zeros but only $p$ ones, and $k\ge1$. The string is not in $L$. Contradiction, so $L$ is not regular. $\blacksquare$

## Example 2: three times as many 1's {#three} | Pumping lemma, regular: 14–18
$L$ is the set of all strings over $\{0,1\}$ where the number of 1's is **three times** the number of 0's.

Assume it is regular, with pumping length $p$. Choose $w=0^p1^{3p}\in L$. Again $y=0^k$ with $k\ge1$. This time take $i=0$, so y is removed:

$$ xz=0^{p-k}1^{3p} $$

For $L$ we would need $3(p-k)$ ones. But there are $3p$, which is more, because $k\ge1$. So $xz\notin L$. Contradiction. $\blacksquare$

The papers ask the same thing with fixed order: $\{0^n1^{3n}\}$ in [[solved-fall-26#3a|Fall 26]] and $\{x^ny^{2n}\}$ in [[solved-fall-25#3a|Fall 25]].

## Example 3: prime length {#prime} | Pumping lemma, regular: 19–22
$L=\{1^q\mid q\text{ is a prime number}\}$. There is only one letter, so we must count lengths.

There are infinitely many primes, so choose a prime $q\ge p$ and $w=1^q$. Let $|y|=k\ge1$. After pumping, the length is $q+(i-1)k$. Take $i=q+1$:

$$ |xy^{q+1}z|=q+qk=q\,(1+k) $$

Both $q\ge2$ and $1+k\ge2$, so the length is a product of two numbers bigger than 1. It is not prime. Contradiction. $\blacksquare$

## Example 4: square length {#square} | Pumping lemma, regular: 6–7
$L=\{1^{n^2}\mid n>0\}$. Choose $w=1^{p^2}$ and let $|y|=k$ with $1\le k\le p$. Take $i=2$. The new length is $p^2+k$, and

$$ p^2<p^2+k\le p^2+p<p^2+2p+1=(p+1)^2 $$

It lies strictly between two neighbouring squares, so it is not a square. Contradiction. $\blacksquare$

## Which string for which language {#choose}
| Language | Choose $w$ | Pump with | Why it leaves the language |
|---|---|---|---|
| $\{0^n1^n\}$ | $0^p1^p$ | $i=0$ or $2$ | the counts differ |
| $\{x^ny^{2n}\}$ | $x^py^{2p}$ | $i=0$ or $2$ | $2(p\pm k)\ne2p$ |
| Equal number of 0's and 1's | $0^p1^p$ | $i=0$ or $2$ | the counts differ |
| $\{0^i1^j\mid i>j\}$ | $0^{p+1}1^p$ | $i=0$ | $p+1-k\le p$ |
| Palindromes over $\{a,b\}$ | $a^pba^p$ | $i=0$ or $2$ | the b is no longer in the middle |
| $\{ww\}$ | $a^pba^pb$ | $i=0$ or $2$ | the two halves differ |
| Balanced brackets | $(^p\,)^p$ | $i=0$ or $2$ | the counts differ |

:::note Pump down or up?
For “equal” both $i=0$ and $i=2$ work. For $i>j$ pumping **up** only makes the string better, so you must pump **down** with $i=0$. For $i<j$ it is the other way round.
:::

## Play the game {#try}
Try to find a cut that survives. For $a^*b^*$ you will find one, because that language is regular.

```sim pump
```

## What regular languages are closed under {#closure} | Pumping lemma, regular: 23–27
**Closed** means: if you start with regular languages, the result is regular again.

| Operation | Why |
|---|---|
| Union $A\cup B$ | regular expression $r_A+r_B$ |
| Concatenation $AB$ | regular expression $r_Ar_B$ |
| Star $A^*$ | regular expression $r_A^*$ |
| Complement $\overline A$ | swap final and non-final states of the DFA |
| Intersection $A\cap B$ | $A\cap B=\overline{\overline A\cup\overline B}$, and complement and union are closed |
| Reversal $A^R$ | turn all arrows around, swap start and final |

:::tip A quick proof with closure
Let $E$ be all strings with as many 0's as 1's. If $E$ were regular, then $E\cap0^*1^*=\{0^n1^n\}$ would be regular too. But it is not. So $E$ is not regular.
:::
