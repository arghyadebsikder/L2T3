---
title: Solved Mid: Spring 26
short: Spring 26
key: S26
meta: Batch 67 · 25 marks · 1 hour 30 minutes
paper: https://ourdiu.com/questions/1287
desc: Σ⁴, extended transition function, counting NFAs, the MRT ticket machine, NFA to DFA, expressions, ε-NFA and state elimination
---
## 1(a) | 2 marks · CO1 | introduction#power Powers of an alphabet
:::ask
Consider the alphabet set $\Sigma=\{x,y\}$. Compute $\Sigma^4$. How many strings can be generated if someone wants to generate only 5-length strings?
:::

$\Sigma^4$ is the set of all strings of length exactly 4. There are 2 choices for each of 4 places: $2^4=16$ strings. Write them in order, as if you count in binary with x = 0 and y = 1:

$$ \begin{aligned}\Sigma^4=\{&xxxx,\;xxxy,\;xxyx,\;xxyy,\\&xyxx,\;xyxy,\;xyyx,\;xyyy,\\&yxxx,\;yxxy,\;yxyx,\;yxyy,\\&yyxx,\;yyxy,\;yyyx,\;yyyy\}\end{aligned} $$

For length 5:

$$ |\Sigma^5|=|\Sigma|^5=2^5=32 $$

:::ans Answer
$\Sigma^4$ has 16 strings (listed above). There are **32** strings of length 5.
:::

:::bn
নিয়ম: $|\Sigma^n|=|\Sigma|^n$। Alphabet-এ 2টা symbol, দৈর্ঘ্য 4 হলে $2^4=16$টা।

কোনোটা যেন বাদ না পড়ে, তাই binary গোনার মতো সাজিয়ে লেখো: xxxx, xxxy, xxyx, xxyy … প্রতি লাইনে 4টা।
:::

## 1(b) | 2 marks · CO1 | nfa#extended Extended transition function
:::ask
Evaluate the string “abbab” using the extended transition function for the following NFA.

| δ | a | b |
|---|---|---|
| → p | {p, q} | {p} |
| q | {r} | {r} |
| r | {s} | ∅ |
| * s | {s} | {s} |
:::

Start with $\hat\delta(p,\varepsilon)=\{p\}$.

| !Read | How | $\hat\delta(p,\text{read})$ |
|---|---|---|
| a | $\delta(p,a)$ | $\{p,q\}$ |
| ab | $\delta(p,b)\cup\delta(q,b)=\{p\}\cup\{r\}$ | $\{p,r\}$ |
| abb | $\delta(p,b)\cup\delta(r,b)=\{p\}\cup\emptyset$ | $\{p\}$ |
| abba | $\delta(p,a)$ | $\{p,q\}$ |
| abbab | $\delta(p,b)\cup\delta(q,b)=\{p\}\cup\{r\}$ | $\{p,r\}$ |

:::ans Answer
$\hat\delta(p,abbab)=\{p,r\}$. The final state s is not in it, so **abbab is rejected**.
:::

```fa nfa
start p
accept s
grid 116 90
p @ 0 0
q @ 1 0
r @ 2 0
s @ 3 0
p -> p : a,b | loop=up
p -> q : a | c=0
q -> r : a,b | c=0
r -> s : a | c=0
s -> s : a,b | loop=up
run abbab abab
no abbab
check ab 9 : /a.a/.test(w)
```

**Meaning:** this NFA accepts every string where two a’s stand exactly two places apart, such as a**aba** or b**aaa**. In abbab the a’s are three places apart.

:::bn
r থেকে b পড়লে কোথাও যাওয়া যায় না ($\emptyset$)। তার মানে ঐ রাস্তাটা শেষ, কিন্তু p-এর রাস্তা এখনো চলছে। তাই $\{p\}\cup\emptyset=\{p\}$।

শেষ set $\{p,r\}$-এ s নেই, তাই rejected।
:::

## 2(a) | 3 marks · CO2 | nfa#design Designing an NFA
:::ask
(i) Design an NFA over {0, 1} that accepts all strings that contain at least one 0 and at most two 1’s.
(ii) Design an NFA that accepts strings over {a, b, c} that contain at most 4 occurrences of b.
(iii) Give an NFA for the set of strings that end with ba, bb and baa.
:::

**(i)** Remember two things: has a 0 come yet (row), and how many 1s so far (column). After two 1s there is **no arrow** for another 1, so that path dies.

```fa nfa
start A
accept D E F
grid 126 100
A @ 0 0
B @ 1 0
C @ 2 0
D @ 0 1
E @ 1 1
F @ 2 1
A -> B : 1 | c=0
B -> C : 1 | c=0
A -> D : 0 | c=0
B -> E : 0 | c=0
C -> F : 0 | c=0
D -> D : 0 | loop=down
E -> E : 0 | loop=down
F -> F : 0 | loop=down
D -> E : 1 | c=0
E -> F : 1 | c=0
run 1010 0111 11 0
check 01 9 : w.includes("0")&&w.split("1").length<=3
cap Top row: no 0 yet. Bottom row: at least one 0
```

**(ii)** Five states count the b’s: 0, 1, 2, 3, 4. All of them accept. There is no arrow for a fifth b.

```fa nfa
start q0
accept q0 q1 q2 q3 q4
grid 104 90
q0 @ 0 0
q1 @ 1 0
q2 @ 2 0
q3 @ 3 0
q4 @ 4 0
q0 -> q0 : a,c | loop=up
q1 -> q1 : a,c | loop=up
q2 -> q2 : a,c | loop=up
q3 -> q3 : a,c | loop=up
q4 -> q4 : a,c | loop=up
q0 -> q1 : b | c=0
q1 -> q2 : b | c=0
q2 -> q3 : b | c=0
q3 -> q4 : b | c=0
run abcb bbbb bbbbb ε
check abc 7 : w.split("b").length<=5
```

**(iii)** The paper prints the alphabet as {0, 1}, but the strings use a and b, so take $\Sigma=\{a,b\}$. “And” means that all three endings are allowed. Guess the b that starts the ending.

```fa nfa
start S
accept B C D
grid 120 80
S @ 0 0.5
A @ 1 0.5
B @ 2 0
D @ 3 0
C @ 2 1
S -> S : a,b | loop=up
S -> A : b | c=0
A -> B : a | c=0
A -> C : b | c=0 side=-1
B -> D : a | c=0
run aaba abb abaa aa
check ab 9 : w.endsWith("ba")||w.endsWith("bb")||w.endsWith("baa")
cap B: ends with ba. C: ends with bb. D: ends with baa
```

:::bn
“at most” মানে শূন্য থেকে ঐ সংখ্যা পর্যন্ত সব ঠিক, তাই গোনার সবগুলো state-ই final। বেশি হলে NFA-তে arrow না দিলেই হয়, trap আঁকতে হয় না।

(iii)-এ question-এ alphabet ভুল ছাপা ($\{0,1\}$), উত্তরে এক লাইনে লিখে দাও যে তুমি $\{a,b\}$ ধরেছ।
:::

## 2(b) | 5 marks · CO2 | dfa-design#counting Counting, dfa-design#ends Ends with a pattern
:::ask
Design DFAs for the following:
(i) A new MRT ticket-vending machine issues a ticket only when exactly Tk 25 has been inserted. It accepts only notes of 5, 10 or 25 taka. If at any step the total would exceed 25, the machine moves to a “trap” (dead) state and never issues a ticket. If the insertion ends with a total less than 25, it rejects. Only sequences whose sum is exactly 25 are accepted.
(ii) The set of strings containing the substring aba or bab anywhere.
:::

### (i) The ticket machine
**What to remember:** the total so far. The input symbols are the notes 5, 10 and 25. So the states are the possible totals 0, 5, 10, 15, 20, 25 and the trap.

| Total | +5 | +10 | +25 |
|---|---|---|---|
| → 0 | 5 | 10 | **25** |
| 5 | 10 | 15 | trap |
| 10 | 15 | 20 | trap |
| 15 | 20 | **25** | trap |
| 20 | **25** | trap | trap |
| * 25 | trap | trap | trap |
| trap | trap | trap | trap |

```fa dfa=x
tokens 5 10 25
start 0
accept 25
trap T
grid 106 104
0 @ 0 0
5 @ 1 0
10 @ 2 0
15 @ 3 0
20 @ 4 0
25 @ 5 0
T @ 3 1.6 "trap"
0 -> 5 : 5 | c=0
5 -> 10 : 5 | c=0
10 -> 15 : 5 | c=0
15 -> 20 : 5 | c=0
20 -> 25 : 5 | c=0
0 -> 10 : 10 | c=.2
5 -> 15 : 10 | c=.2
10 -> 20 : 10 | c=.2
15 -> 25 : 10 | c=.2
0 -> 25 : 25 | c=.22
5 -> T : 25 | c=0 t=.4
10 -> T : 25 | c=0 t=.4
15 -> T : 25 | c=0 t=.4
20 -> T : 10,25 | c=0 t=.4
25 -> T : 5,10,25 | c=0 t=.45 side=-1
T -> T : 5,10,25 | loop=down
run 5,10,10 25 10,10 10,10,10
check x 6 : w=>w.reduce((s,c)=>s+ +c,0)===25
cap Write the notes with commas, for example 5,10,10
```

Accepted: 25 · 5,10,10 · 10,10,5 · 5,5,5,5,5. Rejected: 10,10 (only 20) · 10,10,10 (over 25) · 25,5.

### (ii) Contains aba or bab
Follow **both** patterns at the same time. The state is the longest end of the input that is a beginning of aba or bab.

```fa dfa=ab
start s
accept f
grid 122 116
s @ 0 0.5
a @ 1 0
b @ 1 1
ab @ 2 0
ba @ 2 1
f @ 3 0.5
s -> a : a | c=0
s -> b : b | c=0 side=-1
a -> a : a | loop=up
b -> b : b | loop=down
a -> ab : b | c=0
b -> ba : a | c=0 side=-1
ab -> f : a | c=0
ba -> f : b | c=0 side=-1
ab -> b : b | c=0 t=.7
ba -> a : a | c=0 t=.7
f -> f : a,b | loop=right
run aabb abba aba bbabb
check ab 11 : w.includes("aba")||w.includes("bab")
```

Look at state **ab** on b: the input now ends in abb. Only the last b can start a new pattern (bab), so go to state **b**. In the same way **ba** on a goes to **a**.

:::bn
**(i)** Machine-এর মনে রাখার জিনিস একটাই: এ পর্যন্ত মোট কত টাকা। তাই প্রতিটা state একটা যোগফল। 25-এর বেশি হলেই trap, সেখান থেকে আর ফেরা নেই। 25 হয়ে যাওয়ার পর আরেকটা note দিলেও trap, কারণ যোগফল 25 ছাড়িয়ে যায়।

**(ii)** দুইটা pattern আলাদা করে না, একসাথে মনে রাখো। ভুল symbol এলে একদম শুরুতে না গিয়ে দেখো শেষের অংশটুকু কোনো pattern-এর শুরু কি না।
:::

## 2(c) | 3 marks · CO2 | nfa-to-dfa#method Subset construction
:::ask
Convert the NFA given in 1(b) into a DFA.
:::

```subset grid=122,104
alphabet a b
-> p | p,q | p
q | r | r
r | s | -
*s | s | s
p @ 0 0
pq @ 1.1 0
pqr @ 2.4 0
pqrs @ 3.8 0
pr @ 1.8 1.1
pqs @ 3.1 1.1
prs @ 4.5 1.1
ps @ 3.8 2.2
edge p p loop=up
edge p pq c=0
edge pq pqr c=0
edge pq pr c=0 side=-1
edge pqr pqrs c=0
edge pqr pr c=0
edge pqrs pqrs loop=up
edge pqrs prs c=0
edge pr pqs c=0
edge pr p c=0 side=1
edge pqs pqrs c=0
edge pqs prs c=.14
edge prs pqs c=.14
edge prs ps c=0
edge ps pqs c=0
edge ps ps loop=down
run abbab abab baaa
```

**Two rows in detail**
- $\{p,q\}$ on a: $\{p,q\}\cup\{r\}=\{p,q,r\}$. On b: $\{p\}\cup\{r\}=\{p,r\}$.
- $\{p,r\}$ on a: $\{p,q\}\cup\{s\}=\{p,q,s\}$. On b: $\{p\}\cup\emptyset=\{p\}$.

:::ans Answer
The DFA has **8 states**. The start state is {p}. Final states are the sets that contain s: {p,q,r,s}, {p,q,s}, {p,r,s} and {p,s}.
:::

**Check:** abbab gives p → pq → pr → p → pq → pr, not final, the same as in 1(b) ✓

:::note Seen before?
This is the same machine as in [[solved-fall-26#2c|Fall 26]] with other names: p, q, r, s for A, B, C, D and a, b for 0, 1.
:::

:::bn
যে set আগে এসেছে সেটা আবার লিখতে হবে না, শুধু **নতুন** set-এর জন্য নতুন row। s একবার set-এ ঢুকলে আর বের হয় না (s থেকে সব symbol-এ s), তাই ঐ চারটা state-ই final।
:::

## 3(a) | 3 marks · CO2 | regular-expressions#design From words to an expression
:::ask
Construct the regular expressions for the following languages over $\{a,b\}$:
(i) All even-length strings that contain exactly two b’s.
(ii) All strings that contain the substring aba and the substring bab.
(iii) $L=\{w\in\{a,b\}^*\mid\text{the 3rd symbol from the left is }b\}$.
:::

**(i)** The shape is $a^i\,b\,a^j\,b\,a^k$. The length is $i+j+k+2$, so $i+j+k$ must be **even**. Then either all three are even, or exactly two of them are odd. Write even as $(aa)^*$ and odd as $a(aa)^*$:

$$ (aa)^*b(aa)^*b(aa)^* $$
$$ +\;a(aa)^*b\,a(aa)^*b(aa)^* $$
$$ +\;a(aa)^*b(aa)^*b\,a(aa)^* $$
$$ +\;(aa)^*b\,a(aa)^*b\,a(aa)^* $$

**(ii)** Let $S=(a+b)^*$ stand for “anything”. The two substrings can come in either order, or they can **overlap** as abab or baba:

$$ S\,(aba\,S\,bab+bab\,S\,aba+abab+baba)\,S $$

**(iii)** Two free symbols, then b, then anything:

$$ (a+b)(a+b)\,b\,(a+b)^* $$

```recheck ab 11
(aa)*b(aa)*b(aa)*+a(aa)*ba(aa)*b(aa)*+a(aa)*b(aa)*ba(aa)*+(aa)*ba(aa)*ba(aa)* | w.length%2===0&&w.split("b").length===3
(a+b)*(aba(a+b)*bab+bab(a+b)*aba+abab+baba)(a+b)* | w.includes("aba")&&w.includes("bab")
(a+b)(a+b)b(a+b)* | w[2]==="b"
```

**Test (i):** bb ✓, abab ✓, aabb ✓, abb ✗ (length 3), abbb ✗ (three b’s)
**Test (ii):** abab ✓, babaa ✓, ababab ✓, aba ✗

:::bn
(i) দুইটা b-এর আগে, মাঝে আর পরে তিন জায়গায় a থাকে। মোট a জোড় হতে হলে হয় তিনটাই জোড়, নয়তো দুইটা বিজোড়। তাই চারটা অংশ।

(ii)-এ অনেকে overlap ভুলে যায়। **abab**-এর ভিতরেই aba আর bab দুটোই আছে, মাঝে আলাদা কিছু লাগে না।
:::

## 3(b) | 4 marks · CO2 | re-and-automata#thompson RE to NFA
:::ask
Convert the RE into an NFA with ε-transitions:
(i) $(a+b)^*(abb+a^*b)$
(ii) $((ba^*)+a^*b)^*abb$
:::

**(i)** First $(a+b)^*$. Then a union with two branches: abb on top, and $a^*b$ below.

```re
expr (a+b)*(abb+a*b)
run abb aab b aba
check ab 9 : w.endsWith("b")
```

**(ii)** Inside the bracket: a union of $ba^*$ and $a^*b$. Star the bracket: one ε back and one ε around. Then a, b, b.

```re
expr ((ba*)+a*b)*abb
run abb baabb ababb ab
check ab 10 : /^(ba*|a*b)*abb$/.test(w)
```

:::bn
সবচেয়ে ভিতরের অংশ আগে আঁকো, তারপর বাইরের star। দুইটা star পাশাপাশি থাকলে প্রতিটার **নিজের** back arrow আর skip arrow লাগবে।

(i)-এর মানে সহজ: b দিয়ে শেষ হওয়া সব string। কারণ $a^*b$-এর মধ্যে একা b-ও পড়ে।
:::

## 3(c) | 3 marks · CO2 | re-and-automata#elimination State elimination
:::ask
Convert the DFA into an equivalent RE.

```fa static
start q1
accept q2
grid 130 100
q1 @ 0 0
q2 @ 1 0
q3 @ 2 0
q1 -> q1 : 0 | loop=up
q1 -> q2 : 1 | c=0
q2 -> q2 : 1 | loop=up
q2 -> q3 : 0 | c=.2
q3 -> q2 : 0,1 | c=.2
same 01 10 : 0*1(1+0(0+1))*
```
:::

**Step 1. Add s and f:** s –ε→ $q_1$ and $q_2$ –ε→ f.

```fa static
start s
accept f
grid 116 92
s @ 0 0
q1 @ 1 0
q2 @ 2 0
q3 @ 2 1.15
f @ 3 0
s -> q1 : ε | c=0
q1 -> q1 : 0 | loop=up
q1 -> q2 : 1 | c=0
q2 -> q2 : 1 | loop=up
q2 -> q3 : 0 | c=.18
q3 -> q2 : 0+1 | c=.18
q2 -> f : ε | c=0
```

**Step 2. Remove $q_3$.** The only path is $q_2\to q_3\to q_2$. It becomes a loop on $q_2$: $0\,(0+1)$. Join it with the old loop 1: $1+0(0+1)$.

```fa static
start s
accept f
grid 128 80
s @ 0 0
q1 @ 1 0
q2 @ 2 0
f @ 3 0
s -> q1 : ε | c=0
q1 -> q1 : 0 | loop=up
q1 -> q2 : 1 | c=0
q2 -> q2 : 1+0(0+1) | loop=up
q2 -> f : ε | c=0
```

**Step 3. Remove $q_1$.** s → $q_2$: $\varepsilon\cdot0^*\cdot1=0^*1$.

**Step 4. Remove $q_2$.** s → f: $0^*1\cdot(1+0(0+1))^*\cdot\varepsilon$.

:::ans Answer
$$ 0^*1\,(1+0(0+1))^* $$
:::

**Check:** 01 ✓, 100 ✓, 1101 ✓, 0 ✗, 10 ✗ (stops in $q_3$). A program compared the expression with the DFA on all strings up to length 10.

Another order gives an answer that looks different but means the same:

```sim elim p=s26
```

:::bn
আগে $q_3$ বাদ দাও, কারণ ওর arrow সবচেয়ে কম। $q_2$ থেকে বের হয়ে আবার $q_2$-তেই ফেরে, তাই সেটা $q_2$-এর loop হয়ে যায়: $0(0+1)$।

মনে রাখো: ঢোকা × (loop)* × বের হওয়া, তারপর পুরনো সরাসরি label-এর সাথে +।
:::
