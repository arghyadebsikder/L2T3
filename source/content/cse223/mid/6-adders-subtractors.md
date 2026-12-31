---
title: Adders and subtractors
short: Adders
desc: Half and full adder, half and full subtractor, 4-bit adder and the adder-subtractor
lead: Small circuits that add or subtract one bit, joined into a chain that handles whole numbers.
keys: half adder full adder ripple carry borrow HA FA HS FS
---
## Half adder {#half-adder} | 2
A **half adder** adds two bits and gives a **sum** S and a **carry** C. Read the output as the two-bit number $(CS)_2$.

:::cols
```truth
vars A B
C := AB
S := A^B
```
```circuit
in A=1 B=1
S = XOR A B
C = AND A B
out S C
check S : A^B
check C : AB
```
:::

$$ S=A\oplus B \qquad C=AB $$

$1+1$: S = 0 and C = 1, so the answer is $10_2=2$. It is called *half* because it cannot take a carry from a previous column.

## Full adder {#full-adder} | 3–4
A **full adder** adds three bits: A, B and a carry-in $C_{in}$. That is what you need for every column after the first.

```truth
vars A B Cin
idx
Cout := AB+Cin(A^B)
S := A^B^Cin
```

$$ S=A\oplus B\oplus C_{in} \qquad C_{out}=AB+C_{in}(A\oplus B) $$

S is 1 when an **odd** number of inputs are 1. $C_{out}$ is 1 when **two or more** inputs are 1.

### Full adder from two half adders {#fa-from-ha}
```circuit
in A=1 B=1 Cin=1
S1 C1 = HA A B "HA 1"
S C2 = HA S1 Cin "HA 2"
Cout = OR C1 C2
out S Cout
label S1 "S1"
label C1 "C1"
label C2 "C2"
check S : A^B^Cin
check Cout : AB+Cin(A^B)
cap Two half adders and one OR gate
```

```flow
HA 1 adds A and B: $S_1=A\oplus B$, $C_1=AB$
HA 2 adds $S_1$ and $C_{in}$: $S=S_1\oplus C_{in}$, $C_2=C_{in}(A\oplus B)$
The OR joins the carries: $C_{out}=C_1+C_2$
```

Check with $1+1+1$: $S_1=0,\,C_1=1$, then $S=1,\,C_2=0$, so $C_{out}=1$. The answer is $11_2=3$.

:::note The same circuit with plain gates
A K-map gives the equal form $C_{out}=AB+AC_{in}+BC_{in}$. Both are correct: when A = B = 1 the term AB already gives 1, so it does not matter whether the other term uses XOR or OR.
:::

This derivation was a full question in [[solved-spring-26#3a|Spring 26 Q3(a)]].

## Half subtractor {#half-subtractor} | 5
A **half subtractor** computes A − B. The outputs are the **difference** D and the **borrow** $B_{out}$.

:::cols
```truth
vars A B
Bout := A'B
D := A^B
```
```circuit
in A B=1
D = XOR A B
n1 = NOT A
Bout = AND n1 B
out D Bout
check D : A^B
check Bout : A'B
```
:::

$$ D=A\oplus B \qquad B_{out}=A'B $$

It is the half adder with one change: A goes through a NOT before the AND. You borrow only when you try to take 1 from 0.

## Full subtractor {#full-subtractor} | 6
A **full subtractor** computes $A-B-B_{in}$, where $B_{in}$ is the borrow already taken by the column on the right.

```truth
vars A B Bin
idx
Bout := A'B+Bin(A^B)'
D := A^B^Bin
```

$$ D=A\oplus B\oplus B_{in} \qquad B_{out}=A'B+B_{in}(A\oplus B)' $$

```circuit
in A B=1 Bin=1
D1 B1 = HS A B "HS 1"
D B2 = HS D1 Bin "HS 2"
Bout = OR B1 B2
out D Bout
label D1 "D1"
label B1 "B1"
label B2 "B2"
check D : A^B^Bin
check Bout : A'B+Bin(A^B)'
cap Two half subtractors and one OR gate
```

Check with $0-1-1$: $D_1=1,\,B_1=1$, then $D=0,\,B_2=1$, so $B_{out}=1$. In numbers: borrow 2, then $2-1-1=0$.

| | Adder | Subtractor |
|---|---|---|
| Result | $A\oplus B\oplus C_{in}$ | $A\oplus B\oplus B_{in}$ (same) |
| Passed on | $AB+AC_{in}+BC_{in}$ | $A'B+A'B_{in}+BB_{in}$ |

## 4-bit adder {#four-bit} | 7
Connect four full adders. Each carry-out feeds the next carry-in, so the carry *ripples* from right to left. This is a **ripple-carry adder**.

```fig adder4
A 0110
B 0011
M 0
```

With $C_0=0$ the result is $C_4S_3S_2S_1S_0$. Here $0110+0011=1001$, that is $6+3=9$.

| Bit | A | B | Carry in | Sum | Carry out |
|---|---|---|---|---|---|
| 0 | 0 | 1 | 0 | **1** | 0 |
| 1 | 1 | 1 | 0 | **0** | 1 |
| 2 | 1 | 0 | 1 | **0** | 1 |
| 3 | 0 | 0 | 1 | **1** | 0 |

## 4-bit adder-subtractor {#adder-subtractor} | 8
One circuit can do both jobs. Put an XOR gate in front of each B input and connect the **mode** input M to every XOR and to $C_0$.

```fig adder4
A 0111
B 0011
M 1
xor
```

| M | Each XOR gives | $C_0$ | Circuit computes |
|---|---|---|---|
| 0 | $B_i\oplus0=B_i$ | 0 | $A+B$ |
| 1 | $B_i\oplus1=B_i'$ | 1 | $A+B'+1=A-B$ |

Adding $B'+1$ is adding the [[number-systems#subtraction|2’s complement]] of B, which is subtraction.

**Reading the answer when M = 1**
- $C_4=1$: the result is positive. Ignore the carry.
- $C_4=0$: the result is negative and is in 2’s complement form. Take the 2’s complement again to see its size.

```sim addsub a=7 b=3 m=1
```

:::tip Practise the negative case
[[solved-fall-25#3a|Fall 25 Q3(a)]] used A = 1011, B = 1101, M = 1. That gives $C_4=0$, a negative answer. Set those switches above and compare with the solution.
:::
