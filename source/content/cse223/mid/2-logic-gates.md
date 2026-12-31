---
title: Logic gates and circuits
short: Gates
desc: The seven gates, reading and drawing circuits, NAND-only and NOR-only design
lead: Seven small building blocks, how to read a circuit, how to draw one, and why NAND or NOR alone is enough.
keys: universal gate timing diagram XOR XNOR
---
## What a logic gate is | 3–5
A **logic gate** is an electronic circuit that takes one or more input signals and produces one standard output signal. Gates are the bricks of every computer circuit.

You can describe a gate in three ways, and they all say the same thing:

- **Symbol:** how it looks in a circuit.
- **Truth table:** the output for every input combination. With $n$ inputs there are $2^n$ rows.
- **Timing diagram:** inputs and output drawn as waves over time.

Notation: $AB$ or $A\cdot B$ is AND, $A+B$ is OR, $A'$ (or $\bar A$) is NOT, $A\oplus B$ is XOR.

```sim gate
```

## NOT, AND and OR | 6–12
| Gate | Rule | Think of it as |
|---|---|---|
| NOT, $X=A'$ | The output is the opposite of the input. It has one input only. | Whatever you say, it says the reverse. |
| AND, $X=AB$ | 1 only when **all** inputs are 1. | Two switches in series. |
| OR, $X=A+B$ | 1 when **any** input is 1; 0 only when all are 0. | Two switches in parallel. |

```fig switches
```

**A real AND: the seat-belt alarm.** The alarm must sound only if the ignition is on (A = 1), the belt is not buckled (B = 1) and the 30-second timer is still running (C = 1). All three at once, so use a 3-input AND.

```circuit
in A=1 B=1 C
X = AND A B C
out X
cap A ignition, B belt unbuckled, C timer. Tap the inputs.
```

With three inputs the rules do not change: AND gives 1 only for 111, OR gives 0 only for 000.

**Reading a timing diagram.** Pick one time slot and look straight down. In slot 3 below, x = 1 and y = 1, so AND = 1. OR is 1 in slots 2, 3 and 4. NOT is always the opposite of x.

```fig timing
x 0 0 1 1 0
y 0 1 1 0 0
AND := xy
OR := x+y
NOT x := x'
```

## NAND, NOR, XOR and XNOR | 13–18
- **NAND** $=(AB)'$: AND followed by NOT. Output 0 only when all inputs are 1.
- **NOR** $=(A+B)'$: OR followed by NOT. Output 1 only when all inputs are 0.
- **XOR** $=A\oplus B=AB'+A'B$: output 1 when the inputs are **different**.
- **XNOR** $=(A\oplus B)'=AB+A'B'$, also written $A\odot B$: output 1 when the inputs are the **same**.

```truth
vars A B
AND := AB
OR := A+B
NAND := (AB)'
NOR := (A+B)'
XOR := A^B
XNOR := (A^B)'
```

XNOR is always the exact opposite of XOR:

```fig timing
A 0 1 1 0 1 0
B 0 0 1 1 1 0
XOR := A^B
XNOR := (A^B)'
```

## From a circuit to an expression {#circuit-to-expression} | 20–21
```flow
Label every input
Walk from the inputs to the output and write the expression on each wire
The expression on the last wire is the answer
```

```circuit
in A B=1 C
n1 = NOT A
o1 = OR B C
D = AND n1 o1
out D
label n1 "A′"
label o1 "B+C"
check D : A'(B+C)
cap $D = A'(B+C)$
```

The second example hides a surprise. Its output column is 0, 1, 1, 0, so this is XOR built from AND, OR and NOT.

```circuit
in A=1 B
o1 = OR A B
a1 = AND A B
n1 = NOT a1
C = AND o1 n1
out C
label o1 "A+B"
label a1 "AB"
label n1 "(AB)′"
check C : A^B
cap $C=(A+B)(AB)' = A\oplus B$
```

## From an expression to a circuit {#expression-to-circuit} | 22–25
Work in this order: brackets, then NOT, then AND, then OR. Draw one gate per operation, starting from the innermost one.

**1.** $X = AB + C$

```circuit
in A B C=1
a1 = AND A B
X = OR a1 C
out X
label a1 "AB"
check X : AB+C
```

**2.** $X = AB' + C(A+BD)$. Order: $B'$, $AB'$, $BD$, $A+BD$, $C(A+BD)$, final OR.

```circuit
in A B=1 C=1 D=1
n1 = NOT B
a1 = AND A n1
a2 = AND B D
o1 = OR A a2
a3 = AND C o1
X = OR a1 a3
out X
label a1 "AB′"
label a2 "BD"
label o1 "A+BD"
label a3 "C(A+BD)"
check X : AB'+C(A+BD)
```

**3.** $X=(AB)'+CD+(EF)'$. The last OR has three inputs, one per term.

```circuit
in A=1 B=1 C D E=1 F=1
a1 = NAND A B
a2 = AND C D
a3 = NAND E F
X = OR a1 a2 a3
out X
label a1 "(AB)′"
label a2 "CD"
label a3 "(EF)′"
check X : (AB)'+CD+(EF)'
```

:::more Try it: draw x = (A + B)(B′ + C)
Build $A+B$ and $B'+C$ first, then AND them.

```circuit
in A=1 B C
n1 = NOT B
o1 = OR A B
o2 = OR n1 C
x = AND o1 o2
out x
check x : (A+B)(B'+C)
```
:::

## Universal gates {#universal} | 27–29
AND, OR and NOT together can build any Boolean expression. If one gate type can imitate all three, it can build everything. **NAND** can. So can **NOR**. That is why they are called **universal gates**: a circuit made of one gate type needs only one kind of chip.

### Using NAND only

```circuit
in A=1
X = NAND A A
out X
nums
cap NOT: tie both inputs together. $(AA)'=A'$
```

```circuit
in A=1 B=1
n1 = NAND A B
X = NAND n1 n1
out X
nums
check X : AB
cap AND: a NAND, then a NAND used as an inverter. $((AB)')'=AB$
```

```circuit
in A=1 B
n1 = NAND A A
n2 = NAND B B
X = NAND n1 n2
out X
nums
check X : A+B
cap OR: invert both inputs, then NAND. $(A'B')'=A+B$ by De Morgan
```

### Using NOR only

```circuit
in A=1
X = NOR A A
out X
nums
cap NOT: tie both inputs together. $(A+A)'=A'$
```

```circuit
in A=1 B
n1 = NOR A B
X = NOR n1 n1
out X
nums
check X : A+B
cap OR: a NOR, then a NOR used as an inverter
```

```circuit
in A=1 B=1
n1 = NOR A A
n2 = NOR B B
X = NOR n1 n2
out X
nums
check X : AB
cap AND: invert both inputs, then NOR. $(A'+B')'=AB$ by De Morgan
```

## Building with only NAND or only NOR {#nand-nor} | 30–32
```flow
Draw the normal AND/OR/NOT circuit. Assume both $X$ and $X'$ are available as inputs.
Replace every gate by its NAND (or NOR) version from above.
Two inverters in a row cancel, because $A''=A$. Delete them. An inverter on a single input becomes the complemented input.
```

Both circuits below make the same $X = AB' + C(A+BD)$.

```circuit
in A B Bn~B C D An~A
g1 = NAND A Bn
g2 = NAND B D
g3 = NAND g2 An
g4 = NAND C g3
X = NAND g1 g4
out X
nums
label g1 "(AB′)′"
label g2 "(BD)′"
label g3 "A+BD"
label g4 "(C(A+BD))′"
check X : AB'+C(A+BD)
cap NAND only: 5 gates
```

```circuit
in An~A A B Bn~B Dn~D Cn~C
g1 = NOR An B
g2 = NOR Bn Dn
g3 = NOR g2 A
g4 = NOR g3 Cn
g5 = NOR g1 g4
X = NOR g5 g5
out X
nums
label g1 "AB′"
label g2 "BD"
label g3 "(A+BD)′"
label g4 "C(A+BD)"
check X : AB'+C(A+BD)
cap NOR only: 6 gates. Gate 6 inverts the last NOR to give OR back
```

:::tip If complements are not available
Some questions give only $A, B, C, D$. Then every $X'$ costs one more gate (a NAND or NOR with its inputs tied). [[solved-fall-26#1b|Fall 26 Q1(b)]] is exactly this.
:::

:::more Quick check
1. Which gates are universal? **NAND and NOR.**
2. How do you make NOT from a NAND? **Tie both inputs together.**
3. What do two inverters in a row do? **Nothing, they cancel.**
4. How many NAND gates make A + B? **Three.**
:::
