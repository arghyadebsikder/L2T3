---
title: Regular expressions and automata
short: RE and automata
desc: RE to NFA with ε-moves, DFA to RE by state elimination, and closure properties
lead: Regular expressions, NFAs and DFAs describe exactly the same languages. This lesson shows how to move between them.
keys: thompson construction epsilon nfa state elimination gnfa generalized convert closure union intersection reverse complement kleene
---
## Same power {#power} | 2, 5
A language that has a regular expression also has a finite automaton, and the other way round. Such a language is called **regular**.

| From | To | How |
|---|---|---|
| Regular expression | NFA | small machines joined with [[#thompson|ε-moves]] |
| NFA | DFA | [[nfa-to-dfa|subset construction]] |
| DFA | Regular expression | [[#elimination|state elimination]] |

## RE to NFA: the pieces {#thompson} | 5–6
There is one small machine for each case of the definition. Build from the inside of the expression to the outside.

:::cols
```fa static
start A
accept B
grid 100 80
A @ 0 0 " "
B @ 1 0 " "
A -> B : a | c=0
cap A symbol: a
```
```fa static
start A
accept A
A @ 0 0 " "
cap ε
```
```fa static
start A
A @ 0 0 " "
cap ∅ (nothing is accepted)
```
:::

:::cols
```re static
expr ab
cap Concatenation ab: the end of the first part is the start of the second
```
```re static
expr a+b
cap Union a + b: a new start and a new end, joined with ε to both parts
```
```re static
expr a*
cap Star a*: one ε back to repeat, one ε around it to skip
```
:::

:::note Slide or textbook drawing?
The slide leaves several accepting states for a union, and joins two parts with an extra ε. Here every part has **one** start and **one** end, so the parts fit together directly. Both are correct. You may add extra ε-moves, but do not leave out the back arrow or the skip arrow of a star.
:::

## Worked example: (a∪b)*aba {#example} | 7
```flow
Inside the bracket: draw the union $a+b$
Star: add a new start and a new end, the **back** arrow and the **skip** arrow
Then $a$, $b$, $a$ one after the other. The last state is final
```

```re
expr (a+b)*aba
run aba bbaba ab
check ab 9 : w.endsWith("aba")
```

Try any other expression:

```sim re e=(ba*)*+bab
```

## DFA to RE: state elimination {#elimination} | 8–11
Remove the states one by one. Before a state goes, put its work on the arrows around it. For this the arrows may carry whole **regular expressions**. The slides call such a machine a **GNFA**.

```flow
Add a new start **s** with ε to the old start, and a new final state **f** with ε from every old final state
Write a label such as a,b as $a+b$
Pick a state to remove, not s or f. For **every** pair “in → state → out” repair the arrow with the rule below
Repeat until only s and f are left. The label from s to f is the answer
```

:::cols 2
```fa static
start S
grid 88 100
S @ 0 0 "i"
X @ 1 1 "x"
D @ 2 0 "j"
S -> D : R₄ | c=0
S -> X : R₁ | c=0 side=-1
X -> X : R₂ | loop=down
X -> D : R₃ | c=0 side=-1
norun
cap Before: x will be removed
```
```fa static
start S
grid 230 100
S @ 0 0 "i"
D @ 1 0 "j"
S -> D : R₁R₂*R₃+R₄ | c=0
norun
cap After: one repaired arrow
```
:::

$$ R_1\,(R_2)^*\,R_3+R_4 $$

In words: go in, go round the loop as often as you like, go out. **Or** take the old direct arrow. If there is no loop, $R_2^*$ is just ε. If there is no direct arrow, leave out $R_4$.

### Two states {#two-state}
:::ex Slide 12
```fa static
start s
accept f
grid 100 80
s @ 0 0
1 @ 1 0
2 @ 2 0
f @ 3 0
s -> 1 : ε | c=0
1 -> 1 : a | loop=up
1 -> 2 : b | c=0
2 -> 2 : a+b | loop=up
2 -> f : ε | c=0
cap With s and f added
```
**Remove 1.** s → 2: $\varepsilon\cdot a^*\cdot b=a^*b$
**Remove 2.** s → f: $a^*b\cdot(a+b)^*\cdot\varepsilon$
$$ a^*b(a+b)^* $$
:::

### Three states {#three-state}
:::ex Slide 13
```fa dfa=ab static
start 1
accept 2 3
grid 168 134
1 @ 0 0
2 @ 1 0
3 @ 0.5 1
1 -> 2 : a | c=.14
2 -> 1 : a | c=.14 t=.4
1 -> 3 : b | c=.14 t=.62
3 -> 1 : b | c=.14
2 -> 2 : b | loop=right
3 -> 2 : a | c=0 side=-1
same ab 9 : (a(aa+b)*ab+b)((ba+a)(aa+b)*ab+bb)*((ba+a)(aa+b)*+ε)+a(aa+b)*
```
| Removed | New arrows |
|---|---|
| **1** | s → 2: $a$<br>s → 3: $b$<br>2 → 2: $aa+b$<br>2 → 3: $ab$<br>3 → 2: $ba+a$<br>3 → 3: $bb$ |
| **2** | s → 3: $a(aa+b)^*ab+b$<br>s → f: $a(aa+b)^*$<br>3 → 3: $(ba+a)(aa+b)^*ab+bb$<br>3 → f: $(ba+a)(aa+b)^*+\varepsilon$ |
| **3** | s → f: the answer |

$$ (a(aa+b)^*ab+b)\,((ba+a)(aa+b)^*ab+bb)^*\,((ba+a)(aa+b)^*+\varepsilon)+a(aa+b)^* $$
:::

### Do it yourself {#practice}
```sim elim
```

:::tip Which state first?
Any order is correct, but the answers look different. Remove the state with the **fewest arrows** first. The expression stays short. A state that cannot reach a final state (a trap) can be deleted at once.
:::

This is question 3(c) every semester: [[solved-fall-26#3c|Fall 26]], [[solved-spring-26#3c|Spring 26]], [[solved-fall-25#3c|Fall 25]].

## The algorithm in short {#algorithm} | 14
**CONVERT(G)**, where G is the GNFA:
1. If G has only 2 states, return the label from start to accept.
2. Otherwise choose a state $q_{rip}$ that is neither start nor accept.
3. For every remaining pair $q_i,q_j$ set
$$ \delta'(q_i,q_j)=\delta(q_i,q_{rip})\allowbreak\,\delta(q_{rip},q_{rip})^*\allowbreak\,\delta(q_{rip},q_j)\cup\delta(q_i,q_j) $$
4. Delete $q_{rip}$ and call CONVERT on the smaller machine.

## Closure properties {#closure} | 15
If $A$ and $B$ are regular, these are regular too:

| Operation | Meaning | Why |
|---|---|---|
| Union $A\cup B$ | in $A$ or in $B$ | RE: $R+S$ |
| Concatenation $AB$ | a string of $A$, then one of $B$ | RE: $RS$ |
| Star $A^*$ | zero or more strings of $A$ | RE: $R^*$ |
| Complement $\overline A$ | not in $A$ | swap the final and non-final states of a DFA |
| Intersection $A\cap B$ | in both | a DFA with [[dfa-design#pairs|pairs of states]] |
| Reverse $A^R$ | every string read backwards | turn all arrows round, swap start and final |
