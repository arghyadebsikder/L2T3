---
title: Introduction: languages and proof
short: Introduction
desc: What computation is, alphabets, strings, languages, direct proof and induction
lead: What can a computer solve at all? Before answering that we need a precise way to talk about strings, languages and proof.
keys: automata computability complexity epsilon empty string alphabet concatenation power induction sigma star plus
---
## What TOC is about {#what} | 4–7
**Computation** means transforming information according to well-defined rules: input → process → output.

**Theory of computation** studies this with mathematical models. Instead of “How do we program it?” it asks **“What is computable?”**

| Area | Question |
|---|---|
| **Automata theory** | How do abstract machines recognize patterns and languages? |
| **Computability** | Which problems can an algorithm solve at all? |
| **Complexity** | How much time and memory does a problem need? |

Why study it: to understand computation without hardware details, to design recognizers and parsers, to know what computers *cannot* do, and to study time and memory.

## Abstract machines {#automata} | 8–9
A real computer has a CPU, memory, devices and an operating system. An **abstract machine** keeps only what matters: states + input + rules. That makes it possible to *prove* things about it.

An **automaton** is an abstract machine. It reads input symbols and changes its state by rules:

$$ \text{current state}+\text{next symbol}\;\rightarrow\;\text{next state} $$

At the end it **accepts** or **rejects** the input. Invalid input is simply rejected.

## Alphabet, string and length {#strings} | 12–15
| Term | Meaning | Example |
|---|---|---|
| **Alphabet** $\Sigma$ | A finite, non-empty set of symbols | $\{0,1\}$, $\{a,b,c\}$ |
| **String** | A finite sequence of symbols from an alphabet | 101, 0011, 0 |
| **Length** $\lvert w\rvert$ | The number of symbols in $w$ | $\lvert10110\rvert=5$, $\lvert001011\rvert=6$ |
| **Empty string** $\varepsilon$ | The string with no symbols | $\lvert\varepsilon\rvert=0$ |

Order matters: 01 ≠ 10.

:::note $\varepsilon$ is not $\emptyset$
$\varepsilon$ is a **string** of length 0. $\emptyset$ is a **set** with nothing in it. The set $\{\varepsilon\}$ has one member.
:::

## Powers of an alphabet {#power} | 16
$\Sigma^n$ is the set of **all strings of length exactly n**. If $\Sigma$ has $k$ symbols, then $\Sigma^n$ has $k^n$ strings.

- $\Sigma^0=\{\varepsilon\}$
- $\Sigma^1=\Sigma$
- For $\Sigma=\{0,1\}$: $\Sigma^2=\{00,01,10,11\}$

```sim strings
```

Two more sets use all the powers together:

$$ \Sigma^*=\Sigma^0\cup\Sigma^1\cup\Sigma^2\cup\dots \qquad \Sigma^+=\Sigma^1\cup\Sigma^2\cup\Sigma^3\cup\dots $$

$\Sigma^*$ is every possible string **including** $\varepsilon$. $\Sigma^+$ is the same **without** $\varepsilon$. So $\Sigma^*=\Sigma^+\cup\{\varepsilon\}$.

## Concatenation {#concatenation} | 17–18
Write the second string right after the first. With $u=01$ and $v=10$: $uv=0110$ but $vu=1001$. The order matters, so concatenation is **not commutative**. Joining with $\varepsilon$ changes nothing: $w\varepsilon=\varepsilon w=w$.

## Language {#language} | 11, 19–21
A **language** over $\Sigma$ is any **set of strings** over $\Sigma$, finite or infinite.

- $\{0,1,01\}$ is a language over $\{0,1\}$.
- $L=\{w\mid w\text{ ends in }1\}=\{1,01,11,001,101,\dots\}$ is infinite.
- 101 alone is a string, not a language.
- $\{0,2\}$ is not a language over $\{0,1\}$, because 2 is not in the alphabet.

```flow
**Alphabet:** symbols
**String:** a sequence of symbols
**Language:** a set of strings
**Problem:** is this string in the language?
**Automaton:** the machine that answers yes or no
```

:::fix Slide correction
Lecture 2 calls “all strings that start with *a*” a *finite* language. It is **infinite**: a, aa, ab, aaa, … never ends. The *automaton* is finite, not the language.
:::

## Direct proof {#direct} | 22–25
A statement $P\Rightarrow Q$ has a **hypothesis** $P$ (what we assume) and a **conclusion** $Q$ (what we prove).

**Pattern:** assume P → use the definition → algebra or logic → conclude Q.

:::ex If n is even, then n² is even
$$ n=2k\;\Rightarrow\;n^2=(2k)^2=4k^2=2(2k^2) $$
This is 2 times an integer, so $n^2$ is even. ∎
:::

An odd number is written $n=2k+1$. A multiple of 3 is $n=3k$.

:::more Practice: if n is divisible by 3, then n² is divisible by 3
$n=3k$, so $n^2=9k^2=3(3k^2)$. That is 3 times an integer. ∎
:::

:::more Assignment: if n is even, then n³ is even
$n=2k$, so $n^3=8k^3=2(4k^3)$. That is 2 times an integer. ∎
:::

## Mathematical induction {#induction} | 26–29
Think of dominoes. The first one falls, and whenever one falls the next one falls too. So all of them fall.

```flow
**Base case:** show it is true for the first value
**Inductive step:** assume it is true for $k$, prove it for $k+1$
**Conclusion:** it holds for every $n$ from the base case on
```

:::ex $1+2+\dots+n=\dfrac{n(n+1)}2$
**Base, n = 1:** left side 1, right side $\frac{1\cdot2}2=1$ ✓
**Step:** assume $1+\dots+k=\frac{k(k+1)}2$. Then
$$ 1+\dots+k+(k+1)=\frac{k(k+1)}2+(k+1)=\frac{(k+1)(k+2)}2 $$
which is the formula for $k+1$. ∎
:::

:::more Assignment: $1+3+5+\dots+(2n-1)=n^2$
**Base, n = 1:** $1=1^2$ ✓
**Step:** assume the sum up to $2k-1$ is $k^2$. The next odd number is $2k+1$, and $k^2+(2k+1)=(k+1)^2$. ∎
:::

| Direct proof | Induction |
|---|---|
| Start from the hypothesis and derive the conclusion | Prove a base case and the link from $k$ to $k+1$ |
| Best when a definition leads straight to the result | Best for statements about all natural numbers |

:::tip In the exam
Question 1(a) is always about $\Sigma^n$, $\Sigma^*$ or $\Sigma^+$: [[solved-fall-26#1a|Fall 26]], [[solved-spring-26#1a|Spring 26]], [[solved-fall-25#1a|Fall 25]].
:::
