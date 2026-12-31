---
title: Programmable logic
short: PLD
desc: Fuses, PROM, PLA and PAL, with programming tables and live arrays for every example on the slides
lead: One chip, many jobs. It holds an array of AND gates and an array of OR gates, and you choose the connections.
keys: pld prom pla pal fuse and array or array product term programming table excess-3 square xor t c
---
## What a PLD is {#what} | 2–4
A NOT gate is always a NOT gate. A **programmable logic device (PLD)** has no fixed job when you buy it. You make connections inside it to get your function.

- It is an IC with an array of **AND gates** followed by an array of **OR gates**, so it naturally builds **sum of products**.
- The connections are **fuses**. In a new chip all fuses are intact. Programming **blows** the ones you do not want.
- “Programming” here means changing hardware connections, not writing software.

**Array notation.** A gate with many inputs is drawn with one line. A **×** means the fuse is kept (connected). A **dot** means a fixed connection. No mark means not connected.

## Three types {#types} | 5
```fig boxes cap="Blue means you can program it"
size 610 232
a1 "PROM" 0 12 90 40 none
a2 "AND array|fixed (decoder)" 120 8 180 50 soft
a3 "OR array|programmable" 370 8 180 50 acc
b1 "PLA" 0 92 90 40 none
b2 "AND array|programmable" 120 88 180 50 acc
b3 "OR array|programmable" 370 88 180 50 acc
c1 "PAL" 0 172 90 40 none
c2 "AND array|programmable" 120 168 180 50 acc
c3 "OR array|fixed" 370 168 180 50 soft
a1 -> a2
a2 -> a3
b1 -> b2
b2 -> b3
c1 -> c2
c2 -> c3
```

## PROM {#prom} | 6–12
**Fixed AND, programmable OR.** The AND part is a full decoder, so **every minterm** is already there. You only choose which minterms go to each OR gate. No simplification is needed.

A 32 × 4 PROM has 5 inputs, 32 decoder outputs and 4 OR gates, so $32\times4=128$ programmable links.

**Example.** $F_1(A_1,A_0)=\sum(1,2,3)$ and $F_2(A_1,A_0)=\sum(0,2)$. Two inputs and two outputs: a **4 × 2 PROM**.

```pld prom
in A1 A0=1
F1 : 1,2,3
F2 : 0,2
cap The dots on the left are fixed. Only the × marks on the right are programmed. Tap the inputs.
```

### Exercise: square of a 3-bit number
The largest answer is $7^2=49$, which needs 6 bits.

| A₂A₁A₀ | Square | B₅ | B₄ | B₃ | B₂ | B₁ | B₀ |
|---|---|---|---|---|---|---|---|
| 000 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| 001 | 1 | 0 | 0 | 0 | 0 | 0 | 1 |
| 010 | 4 | 0 | 0 | 0 | 1 | 0 | 0 |
| 011 | 9 | 0 | 0 | 1 | 0 | 0 | 1 |
| 100 | 16 | 0 | 1 | 0 | 0 | 0 | 0 |
| 101 | 25 | 0 | 1 | 1 | 0 | 0 | 1 |
| 110 | 36 | 1 | 0 | 0 | 1 | 0 | 0 |
| 111 | 49 | 1 | 1 | 0 | 0 | 0 | 1 |

Two columns need no ROM at all: $B_1$ is always 0, and $B_0$ is the same as $A_0$. So an **8 × 4 ROM** is enough.

```pld prom
in A2 A1=1 A0=1
B5 : 6,7
B4 : 4,5,7
B3 : 3,5
B2 : 2,6
cap Input 011 (three) gives $B_5B_4B_3B_2=0010$. Add $B_1=0$ and $B_0=A_0=1$: 001001 = 9.
```

### Exercise: 3-bit binary to excess-3
Add 3 to the input.

| Input | 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 |
|---|---|---|---|---|---|---|---|---|
| Output | 0011 | 0100 | 0101 | 0110 | 0111 | 1000 | 1001 | 1010 |

```pld prom
in B2 B1 B0=1
E3 : 5,6,7
E2 : 1,2,3,4
E1 : 0,3,4,7
E0 : 0,2,4,6
cap An 8 × 4 PROM. Input 001 gives 0100, which is 1 + 3 = 4.
```

## PLA {#pla} | 13–21
**Programmable AND, programmable OR.** It does not make all the minterms. You make only the **product terms** you need, and two outputs can **share** a term. Each output also has an XOR gate: put 0 on it for the true output (**T**), or 1 to invert it (**C**, complement).

$$ \text{size of a PLA}=\text{inputs}\times\text{product terms}\times\text{outputs} $$

:::fix
Slide 13 says “The **PAL** is a device with programmable AND gates followed by programmable OR gates”. That sentence describes the **PLA**. In a PAL the OR array is fixed.
:::

### Example 1
$F_1=AB'+AC+A'BC'$ and $F_2=(AC+BC)'$ with 3 inputs, 4 product terms and 2 outputs. $AC$ is used twice but made once.

```pldtable pla
in A B C
F1 = AB' + AC + A'BC'
F2 = (AC + BC)'
```

**How to read the table:** 1 = connect the variable, 0 = connect its complement, – = not connected.

```pld pla
in A=1 B C=1
F1 = AB' + AC + A'BC'
F2 = (AC + BC)'
check F1 : 2,4,5,7
check F2 : 0,1,2,4,6
```

### Example 2: too many terms, so use the complement
$F_1=\sum(3,5,6,7)$ and $F_2=\sum(0,2,4,7)$, but only **four** product terms are allowed.

:::cols 2
:::div
```kmap
vars A B C
ones 0 1 2 4
expect A'B' + A'C' + B'C'
cap Map of $F_1'$ (the 0s of $F_1$): $F_1'=A'B'+A'C'+B'C'$
```
:::
:::div
```kmap
vars A B C
ones 0 2 4 7
expect A'C' + B'C' + ABC
cap $F_2=A'C'+B'C'+ABC$
```
:::
:::

- $F_1$ as it is: $AB+AC+BC$. With $F_2$ that makes $3+3=6$ different terms. Too many.
- $F_1'$ instead: it shares $A'C'$ and $B'C'$ with $F_2$. Total: $A'B',\ A'C',\ B'C',\ ABC$, which is **4**.

$$ F_1=(A'B'+A'C'+B'C')' \qquad F_2=A'C'+B'C'+ABC $$

```pldtable pla
in A B C
F1 = (A'B' + A'C' + B'C')'
F2 = A'C' + B'C' + ABC
```

```pld pla
in A B=1 C=1
F1 = (A'B' + A'C' + B'C')'
F2 = A'C' + B'C' + ABC
check F1 : 3,5,6,7
check F2 : 0,2,4,7
```

:::more Example 3 solved: three outputs
$F_1=AB'C+A'BC'+A'B'C'$, $F_2=AB+AC+A'B'C'$, $F_3=\sum m(0,2,6,7)$.

Simplify first. $A'BC'+A'B'C'=A'C'$, so $F_1=AB'C+A'C'$. And $F_3=A'C'+AB$. Now $A'C'$ and $AB$ are shared.

```pldtable pla
in A B C
F1 = AB'C + A'C'
F2 = AB + AC + A'B'C'
F3 = A'C' + AB
```

```pld pla
in A B C
F1 = AB'C + A'C'
F2 = AB + AC + A'B'C'
F3 = A'C' + AB
check F1 : 0,2,5
check F2 : 0,5,6,7
check F3 : 0,2,6,7
```
:::

:::more Example 4 solved: share by using a complement
$F_1=\sum m(2,3,4,6)$ and $F_2=\sum m(0,1,2,4)$.

$F_1=A'B+AC'$ and $F_2=A'B'+A'C'+B'C'$ need 5 terms with nothing shared. But $F_1'=\sum m(0,1,5,7)=A'B'+AC$ shares $A'B'$ with $F_2$, so **4 terms** are enough.

```pldtable pla
in A B C
F1 = (A'B' + AC)'
F2 = A'B' + A'C' + B'C'
```

```pld pla
in A=1 B C
F1 = (A'B' + AC)'
F2 = A'B' + A'C' + B'C'
check F1 : 2,3,4,6
check F2 : 0,1,2,4
```
:::

## PAL {#pal} | 22–26
**Programmable AND, fixed OR.** Each OR gate has its own AND gates, already wired. So it is easier to program than a PLA, but a product term **cannot be shared**: if two outputs need it, you make it twice.

**Example.** $F_1=\sum m(3,5,7)$ and $F_2=\sum m(4,5,7)$.

:::cols 2
:::div
```kmap
vars A B C
ones 3 5 7
expect AC + BC
cap $F_1=AC+BC$
```
:::
:::div
```kmap
vars A B C
ones 4 5 7
expect AB' + AC
cap $F_2=AB'+AC$
```
:::
:::

```pldtable pal
in A B C
F1 = AC + BC
F2 = AB' + AC
```

```pld pal
in A=1 B C=1
F1 = AC + BC
F2 = AB' + AC
check F1 : 3,5,7
check F2 : 4,5,7
cap $AC$ appears twice: once for $F_1$ and once for $F_2$. The wires into the OR gates are fixed.
```

This exact pair came in [[solved-fall-25#3c|Fall 25 Q3(c)]]. A different pair came in [[solved-fall-26#2e|Fall 26 Q2(e)]].

## PROM, PLA and PAL compared {#compare} | 27
| | PROM | PLA | PAL |
|---|---|---|---|
| AND array | fixed (all minterms) | programmable | programmable |
| OR array | programmable | programmable | fixed |
| Simplify first? | no | yes, and look for shared terms | yes, each output alone |
| Sharing a term | yes (minterms) | yes | no |
| Flexibility | medium | highest | lowest |
| Cost and complexity | cheap, but large for many inputs | highest | low, easy to use |
| Speed | slower for large sizes | slower (two programmable arrays) | faster |
| Best for | complete truth tables, many minterms | many outputs with common terms | ordinary SOP circuits |

:::bn
তিনটা নাম মনে রাখার উপায়: কোন দিকটা **programmable**, শুধু সেটা দেখো। PROM-এ শুধু **OR**, PAL-এ শুধু **AND**, আর PLA-তে **দুটোই** (All)।

PROM-এ simplify করার দরকার নেই, কারণ সব minterm আগে থেকেই আছে। PLA আর PAL-এ আগে K-map দিয়ে ছোট করতে হয়। PLA-তে একই term দুই output ব্যবহার করতে পারে, PAL-এ পারে না।
:::

:::tip In the exam
Show four things: the minimised SOP (with K-maps), the programming table, the array with × marks, and one line that says which array is fixed.
:::
