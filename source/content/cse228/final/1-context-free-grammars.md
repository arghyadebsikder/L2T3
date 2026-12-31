---
title: Context-free grammars
short: CFG
desc: Variables, terminals and rules, how to design a grammar, and turning a regular expression into a CFG
lead: A grammar is a short list of replacement rules. One recursive rule can match pairs and count, which no finite automaton can do.
keys: cfg context free grammar variable terminal non-terminal production start symbol design language regular expression to cfg right linear left linear equivalent grammar
---
## Why finite automata are not enough {#why} | CFG slides: 2
A DFA has a fixed number of states, so it cannot remember **how many** a's it has read. That is why $\{a^nb^n\}$ has no DFA. But this kind of matching is everywhere: every `(` needs a `)`, every `{` needs a `}`, every `<b>` needs a `</b>`.

A **context-free grammar** (CFG) describes such nested structures. Compilers use grammars to read programs, and XML documents are described with them too.

```fig langs
cap Every regular language is also context-free. The next lessons fill in the two outer boxes.
```

:::bn
DFA-এর state সংখ্যা fixed, তাই সে গুনতে পারে না। কিন্তু bracket মেলাতে গেলে গুনতে হয়: যতগুলো খুলেছি, ততগুলোই বন্ধ করতে হবে। Grammar-এর একটা recursive rule এই কাজটা সহজে করে।
:::

## The four parts {#definition} | CFG slides: 3, CFG notes: 3–4
$$ G=(V,T,P,S) $$

| Part | Name | Meaning |
|---|---|---|
| $V$ | Variables, also called non-terminals | Symbols that still have to be replaced. Written with capital letters |
| $T$ | Terminals | The real letters of the string. They are never replaced |
| $P$ | Productions, the rules | $A\to\alpha$: **one** variable on the left, any mix of variables and terminals on the right |
| $S$ | Start symbol | Every derivation begins with it |

The smallest interesting example:

```cfg ANBN
S -> aSb | ε
check ab 10 : w => { const k = w.match(/^(a*)(b*)$/); return !!k && k[1].length === k[2].length }
```

Here $V=\{S\}$, $T=\{a,b\}$ and there are two rules: $S\to aSb$ and $S\to\varepsilon$. The bar | means **or**.

To make a string, start with $S$ and keep replacing a variable by one of its right sides:

$$ S\Rightarrow aSb\Rightarrow aaSbb\Rightarrow aabb $$

Each use of $aSb$ adds one a on the left **and** one b on the right. So the counts are always equal: $L(G)=\{a^nb^n\mid n\ge0\}$.

| Word | Meaning |
|---|---|
| $\alpha\Rightarrow\beta$ | $\beta$ follows from $\alpha$ in **one** step |
| $\alpha\Rightarrow^*\beta$ | $\beta$ follows in zero or more steps |
| Sentential form | Any string on the way, such as $aaSbb$. It may still hold variables |
| Sentence | A sentential form with terminals only, such as $aabb$ |
| $L(G)$ | All sentences the grammar can make |
| Equivalent grammars | Two grammars with the same language, for example $S\to aSb\mid\varepsilon$ and $S\to aAb\mid\varepsilon,\ A\to aAb\mid\varepsilon$ |

:::note Empty string
Your slides write the empty string as ε, λ or ∈. All three mean the same thing. This site always writes ε.
:::

:::fix
Course 2, Lecture 6, slide 7 shows a grammar with the rule $AA\to b$. That is a grammar, but it is **not** context-free. A CFG rule has exactly one variable on the left.
:::

## How to design a grammar {#design} | CFG notes: 5
```flow
Read the description and write the alphabet.
Write the four or five shortest strings of the language.
Find the pattern: repetition, matching counts, symmetry, or a fixed beginning or end.
Give each independent part its own variable and write a recursive rule for it.
Add the base case that stops the recursion: ε or the shortest string.
Test it with strings that must be in **and** strings that must stay out.
```

Three building blocks solve most questions:

| You see | Use | Rule |
|---|---|---|
| Free repetition: $a^*$ | Recursion at one end | $A\to aA\mid\varepsilon$ |
| Matching counts: $a^nb^n$ | Grow from **both ends** | $S\to aSb\mid\varepsilon$ |
| Independent parts: $a^nb^m$ | One variable for each part | $S\to AB$ |

:::tip At least one or zero?
$A\to aA\mid\varepsilon$ gives $a^*$. $A\to aA\mid a$ gives $a^+$. Read the condition in the question ($n\ge0$ or $n\ge1$) before you choose the base case.
:::

## Templates to know by heart {#templates} | CFG notes: 6, 24–25
Try each one first. Tap **Hide the answers**, then tap a hidden answer to check it.

```gramlist ab 9
All strings over {a, b} || S -> aS | bS | ε || true
One or more a's || S -> aS | a || /^a+$/.test(w)
$a^nb^n,\ n\ge0$ || S -> aSb | ε || w => { const k = w.match(/^(a*)(b*)$/); return !!k && k[1].length === k[2].length }
$a^nb^n,\ n\ge1$ || S -> aSb | ab || w => { const k = w.match(/^(a+)(b+)$/); return !!k && k[1].length === k[2].length }
$a^nb^m,\ n,m\ge0$ || S -> AB ; A -> aA | ε ; B -> bB | ε || /^a*b*$/.test(w)
$a^nb^{2n},\ n\ge1$ || S -> aSbb | abb || w => { const k = w.match(/^(a+)(b+)$/); return !!k && 2 * k[1].length === k[2].length }
Palindromes || S -> aSa | bSb | a | b | ε || w === [...w].reverse().join('')
Even palindromes $ww^R$ || S -> aSa | bSb | ε || w.length % 2 === 0 && w === [...w].reverse().join('')
Starts with a and ends with b || S -> aAb ; A -> aA | bA | ε || /^a.*b$/.test(w)
Even length || S -> aaS | abS | baS | bbS | ε || w.length % 2 === 0
Same number of a's and b's, any order || S -> aSbS | bSaS | ε || w.split('a').length === w.split('b').length
```

**Why number 11 works.** If the string starts with a, some later b balances it. Between them and after them the counts are equal again, so both places get an $S$. The other rule does the same for a string that starts with b.

:::bn
11 নম্বরটা পরীক্ষায় আসে। String যদি a দিয়ে শুরু হয়, তাহলে তার জোড়া b কোথাও আছে। a আর তার জোড়া b-এর **মাঝখানে** a, b সমান, আর জোড়ার **পরেও** সমান। তাই $S\to aSbS$। b দিয়ে শুরু হলে উল্টোটা।
:::

## Languages that need a small trick {#harder} | CFG slides: 4–6, Context-free slides: 7
### Two counts around a middle part
$\{0^m1^m2^n3^n\}$ has two matched pairs that stand **side by side**, so join two parts. In $\{a^mb^nc^m\}$ the outer pair is matched and the middle is free, so **nest** them:

:::cols 2
```cfg PAIRS title="Side by side"
S -> AB
A -> 0A1 | ε
B -> 2B3 | ε
check 0123 6 : w => { const k = w.match(/^(0*)(1*)(2*)(3*)$/); return !!k && k[1].length === k[2].length && k[3].length === k[4].length }
cap $0^m1^m2^n3^n$ with $m,n\ge0$
```

```cfg NEST title="Nested"
S -> aSc | B
B -> bB | ε
check abc 7 : w => { const k = w.match(/^(a*)(b*)(c*)$/); return !!k && k[1].length === k[3].length }
cap $a^mb^nc^m$ with $m,n\ge0$
```
:::

### Counts that must be different
$\{0^i1^j\mid i\ne j,\ i,j>0\}$: make equal parts first, then add **at least one more** 0 on the left or **at least one more** 1 on the right.

```cfg NEQ
S -> AC | CB
A -> 0A | 0
B -> B1 | 1
C -> 0C1 | 01
check 01 10 : w => { const k = w.match(/^(0+)(1+)$/); return !!k && k[1].length !== k[2].length }
```

:::fix
CFG slide 5 uses $C\to0C1\mid\varepsilon$. Then $S\Rightarrow AC\Rightarrow0C\Rightarrow0$, and the string 0 has $j=0$. But the question says $i,j>0$. The base case has to be 01.
:::

### Reading a grammar backwards
What does this one make?

```cfg BLOCKS
S -> AS | ε
A -> A1 | 0A1 | 01
check 01 11 : w => { if (!w) return true; const b = w.match(/0+1+/g) || []; return b.join('') === w && b.every(x => x.lastIndexOf('0') + 1 <= x.length / 2) }
```

$A$ makes $0^i1^j$ with $1\le i\le j$: the rule $0A1$ adds a pair, the rule $A1$ adds only a 1. $S$ puts any number of such blocks in a row. So the language is: every block of 0's is followed by at least as many 1's.

### Balanced brackets
```cfg BR
S -> SS | (S) | ()
check () 10 : w => { if (!w) return false; let d = 0; for (const c of w) { d += c === '(' ? 1 : -1; if (d < 0) return false } return d === 0 }
```

$SS$ puts two balanced strings side by side, $(S)$ wraps one, and $()$ is the smallest one.

## Regular expression to CFG {#re} | CFG notes: 20–22
Every regular language is context-free, so this always works. Translate the expression piece by piece:

| In the expression | In the grammar |
|---|---|
| Union $r_1+r_2$ | Two alternatives: $S\to R_1\mid R_2$ |
| Concatenation $r_1r_2$ | Write them in a row: $S\to R_1R_2$ |
| Star $r^*$ | Recursion with ε: $A\to RA\mid\varepsilon$ |
| Plus $r^+$ | Recursion without ε: $A\to RA\mid R$ |

**Example.** $(a+b)^*aa(ba)^*$ has three pieces: a star, the fixed part $aa$, and another star. Name the two stars $X$ and $Y$:

```cfg REX
S -> XaaY
X -> aX | bX | ε
Y -> baY | ε
check ab 9 : /aa(ba)*$/.test(w)
```

More for practice:

```gramlist ab 9 h1="Expression"
re:a* || S -> aS | ε
re:a+b || S -> a | b
re:(ab)* || S -> abS | ε
re:ab* || S -> aA ; A -> bA | ε
re:a*b* || S -> AB ; A -> aA | ε ; B -> bB | ε
re:(a+b)*abb || S -> aS | bS | abb
re:(a+b)a(a+b)* || S -> XaY ; X -> a | b ; Y -> aY | bY | ε
re:(ab+b)*(a+bb)* || S -> XY ; X -> abX | bX | ε ; Y -> aY | bbY | ε
```

:::tip In the exam
Give every bracket with a star its own variable, and copy the fixed letters as they are. All three papers ask this: [[solved-fall-26|Fall 26 1(b)]], [[solved-spring-26|Spring 26 1(b)]], [[solved-fall-25|Fall 25 1(b)]].
:::

:::bn
নিয়ম খুব সহজ: star দেখলে একটা নতুন variable আর recursion ($A\to rA\mid\varepsilon$)। Plus চিহ্ন (অথবা) দেখলে $\mid$। পাশাপাশি থাকলে পাশাপাশি লেখো। Fixed অক্ষরগুলো যেমন আছে তেমন বসিয়ে দাও।
:::

## Linear grammars and automata {#linear} | Lecture 2: 9–15, Context-free slides: 8–9
Some grammars have at most one variable on each right side, always at the same end.

| Type | Every rule looks like | Example |
|---|---|---|
| Right-linear | $A\to wB$ or $A\to w$ | $S\to abS\mid\varepsilon$ |
| Left-linear | $A\to Bw$ or $A\to w$ | $S\to Sab\mid\varepsilon$ |

($w$ is a string of terminals.) If **all** rules are right-linear, or all are left-linear, the grammar is a **regular grammar**. Regular grammars make exactly the regular languages.

### From a DFA to a grammar
Every state becomes a variable. A move $\delta(p,a)=q$ becomes the rule $p\to aq$. A final state also gets the rule $p\to\varepsilon$. This DFA accepts an even number of 0's and an even number of 1's:

:::cols 2
```fa dfa=01
start S
accept S
grid 120 105
S @ 0 0
A @ 1 0
B @ 0 1
C @ 1 1
S -> A : 1
A -> S : 1
B -> C : 1
C -> B : 1
S -> B : 0
B -> S : 0
A -> C : 0
C -> A : 0
run 0011 0101 011
check 01 10 : (w.split('0').length-1)%2===0 && (w.split('1').length-1)%2===0
```

```cfg EVEN
S -> 1A | 0B | ε
A -> 1S | 0C
B -> 0S | 1C
C -> 0A | 1B
check 01 11 : (w.split('0').length-1)%2===0 && (w.split('1').length-1)%2===0
cap One rule for each arrow, and ε for the final state S.
```
:::

:::fix
Lecture 2, slide 11 prints $S\to0A$ and forgets the two rules of $C$. The arrow from S to A is labelled 1, so the rule is $S\to1A$. And without $C\to0A\mid1B$ the variable $C$ could never finish.
:::

### The same language, both ways
$\{a^nb^m\mid n\ge2,\ m\ge3\}$:

:::cols 2
```cfg RL title="Right-linear"
S -> aS | aaA
A -> bA | bbb
check ab 10 : /^a{2,}b{3,}$/.test(w)
```

```cfg LL title="Left-linear"
S -> Sb | Abbb
A -> Aa | aa
same RL 10
```
:::

:::note Every regular language is context-free
A DFA gives a right-linear grammar, and a right-linear grammar is a CFG. So the regular languages are a part of the context-free languages. The other direction is false: $\{a^nb^n\}$ is context-free but not regular.
:::
