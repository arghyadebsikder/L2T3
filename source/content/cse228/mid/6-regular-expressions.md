---
title: Regular expressions
short: Regular expressions
desc: Union, concatenation and star, the rules, and 39 verified expressions from the class sheets
lead: A regular expression is a short formula for a language. Three operations are enough to build all of them.
keys: re regex union concatenation kleene star precedence identities even odd length contains no consecutive exercise practice answers
---
## Three operations {#operations} | 3
| Operation | Written | Meaning |
|---|---|---|
| **Union** | $R+S$, also $R\cup S$ or $R{\mid}S$ | a string from $R$ **or** a string from $S$ |
| **Concatenation** | $RS$, also $R\cdot S$ | a string from $R$, **then** one from $S$ |
| **Star** | $R^*$ | zero or more strings from $R$, one after another |

**Order:** star first, then concatenation, then union. Use brackets for anything else.

- $ab^*$ means a, ab, abb, abbb, … but $(ab)^*$ means ε, ab, abab, …
- $0+1^*$ is **not** $(0+1)^*$. The first one can never give 01.

:::cols
:::ex $(0\cup1)0^*$
A 0 or a 1, followed by any number of 0s: 0, 1, 00, 10, 000, 100, …
:::
:::ex $(0\cup1)^*$
Every string of 0s and 1s, also ε.
:::
:::

:::note Two different plus signs
In $a+b$ the plus means **or**. A small raised plus means **one or more**: $a^+=aa^*$.
:::

```sim relang
```

## Formal definition {#definition} | 4
$R$ is a regular expression if it is one of these six:

| Expression | Language |
|---|---|
| $a$, for a symbol $a\in\Sigma$ | $\{a\}$ |
| $\varepsilon$ | $\{\varepsilon\}$, only the empty string |
| $\emptyset$ | $\{\}$, no string at all |
| $(R_1\cup R_2)$ | $L(R_1)\cup L(R_2)$ |
| $(R_1\cdot R_2)$ | $L(R_1)\cdot L(R_2)$ |
| $(R_1^*)$ | $L(R_1)^*$ |

:::fix Slide correction
Slide 6 writes $L(R)=\{R_1,R_2\}$ for a union. The language is the union of the two languages, $L(R_1)\cup L(R_2)$, not a set of two expressions.
:::

## Useful identities {#identities} | 4
| Always true | Be careful |
|---|---|
| $R+\emptyset=R$ | $R+\varepsilon$ may differ from $R$: it adds ε |
| $R\cdot\varepsilon=\varepsilon\cdot R=R$ | $R\cdot\emptyset=\emptyset$, not $R$ |
| $\emptyset^*=\varepsilon$ and $\varepsilon^*=\varepsilon$ | $(R+S)^*$ is not $R^*+S^*$ |
| $(R^*)^*=R^*$ and $R^*R^*=R^*$ | $(RS)^*$ is not $R^*S^*$ |
| $(R^*+S)^*=(R+S)^*$ | |

## From words to an expression {#design} | Practice sheet, page 3
```flow
Write down the alphabet. “Anything” is then $(0+1)^*$ or $(a+b)^*$
Translate the condition into union, concatenation and star
Test with strings that must match and strings that must not. Always test ε
```

| The question says | Expression over $\{0,1\}$ |
|---|---|
| starts with $w$ | $w(0+1)^*$ |
| ends with $w$ | $(0+1)^*w$ |
| contains $w$ | $(0+1)^*w(0+1)^*$ |
| exactly two 1s | $0^*10^*10^*$ |
| at least two 1s | $(0+1)^*1(0+1)^*1(0+1)^*$ |
| at most one 1 | $0^*(1+\varepsilon)0^*$ |
| number of 1s divisible by k | a block with exactly k ones, starred |
| even length | $((0+1)(0+1))^*$ |
| the 3rd symbol is 1 | $(0+1)(0+1)1(0+1)^*$ |

Different expressions can describe the same language. All correct ones get the marks.

## Practice with the teacher’s answers {#practice} | Practice sheet, pages 1–2
Hide the answers, write your own, then tap a cell to check. Every expression here was tested by a program on all short strings.

Over $\{a,b\}$:

```relist ab 9
Only a, including ε | a* | !w.includes("b")
One or more b’s | bb* | w.length>0&&!w.includes("a")
All strings | (a+b)* | true
Starts with a | a(a+b)* | w.startsWith("a")
Ends with b | (a+b)*b | w.endsWith("b")
Contains both a and b | (a+b)*a(a+b)*b(a+b)*+(a+b)*b(a+b)*a(a+b)* | w.includes("a")&&w.includes("b")
```

Over $\{0,1\}$:

```relist 01 11
Starts with 1 and ends with 0 | 1(0+1)*0 | w.startsWith("1")&&w.endsWith("0")
Contains 101 | (0+1)*101(0+1)* | w.includes("101")
Exactly one 1 | 0*10* | w.split("1").length===2
At least two 1s | (0+1)*1(0+1)*1(0+1)* | w.split("1").length>=3
No two 1s next to each other | (0+10)*(ε+1) | !w.includes("11")
Even number of 0s | 1*(01*01*)* | w.split("0").length%2===1
Odd number of 1s | 0*1(0*10*1)*0* | w.split("1").length%2===0
Length exactly three | (0+1)(0+1)(0+1) | w.length===3
Ends with 00 or 11 | (0+1)*(00+11) | w.endsWith("00")||w.endsWith("11")
```

## Exercise sheet, solved {#exercise} | Exercise sheet, 1–24
The sheet has no answers. These are ours, over $\{a,b\}$.

```relist ab 10
Length exactly 2 | (a+b)(a+b) | w.length===2
Length at most 2 | (ε+a+b)(ε+a+b) | w.length<=2
Length at least 2 | (a+b)(a+b)(a+b)* | w.length>=2
Even length | ((a+b)(a+b))* | w.length%2===0
Odd length | (a+b)((a+b)(a+b))* | w.length%2===1
Length divisible by 3 | ((a+b)(a+b)(a+b))* | w.length%3===0
Starts with a | a(a+b)* | w.startsWith("a")
Ends with a | (a+b)*a | w.endsWith("a")
Contains a | (a+b)*a(a+b)* | w.includes("a")
Starts with ab | ab(a+b)* | w.startsWith("ab")
Ends with ab | (a+b)*ab | w.endsWith("ab")
Contains ab | (a+b)*ab(a+b)* | w.includes("ab")
Even number of a’s | b*(ab*ab*)* | w.split("a").length%2===1
Number of a’s mod 3 is 1 | b*ab*(ab*ab*ab*)* | (w.split("a").length-1)%3===1
Exactly three a’s | b*ab*ab*ab* | w.split("a").length===4
Starts with a and ends with b | a(a+b)*b | w.startsWith("a")&&w.endsWith("b")
Starts and ends with the same symbol | a+b+a(a+b)*a+b(a+b)*b | w.length>0&&w[0]===w[w.length-1]
Starts and ends with different symbols | a(a+b)*b+b(a+b)*a | w.length>0&&w[0]!==w[w.length-1]
Every a is followed by b | (b+ab)* | !/a(?!b)/.test(w)
No a is followed by b | b*a* | !w.includes("ab")
Every a is followed by bb | (b+abb)* | !/a(?!bb)/.test(w)
No a is followed by bb | b*(a+ab)* | !w.includes("abb")
Begins or ends with ab | ab(a+b)*+(a+b)*ab | w.startsWith("ab")||w.endsWith("ab")
Contains three b’s in a row | (a+b)*bbb(a+b)* | w.includes("bbb")
```

:::note Two ideas that solve many of these
**Blocks.** “Every a is followed by b” means that a never stands alone. So the string is made of the blocks b and ab: $(b+ab)^*$.
**Counting.** For “even number of a’s” build one block with exactly two a’s, $ab^*ab^*$, and repeat it. Put $b^*$ in front for the b’s before the first a.
:::

:::tip In the exam
Question 3(a) asks for three expressions, one mark each: [[solved-fall-26#3a|Fall 26]], [[solved-spring-26#3a|Spring 26]], [[solved-fall-25#3a|Fall 25]].
:::
