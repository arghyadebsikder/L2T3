---
title: Decoders
short: Decoders
desc: 2-to-4 decoder, bigger decoders from smaller ones, and building functions with a decoder
lead: Give it a binary number and it switches on exactly one output. Because each output is a minterm, it can build any function.
keys: enable 3 to 8 4 to 16 minterm generator octal bcd hexadecimal
---
## What a decoder is {#what} | 2
A **decoder** is a combinational circuit with $n$ inputs and up to $2^n$ outputs. When it is enabled, exactly **one** output is 1: the output whose number is on the inputs. Input 101 means 5, so $Y_5=1$ and all the others stay 0.

- Each output is one **minterm** of the inputs.
- **Enable E = 1:** the decoder works.
- **Enable E = 0:** every output is 0, whatever the inputs are.

| Size | Inputs | Outputs | Also called |
|---|---|---|---|
| 2 to 4 | $A_1,A_0$ | $Y_0$ to $Y_3$ | |
| 3 to 8 | $A_2,A_1,A_0$ | $Y_0$ to $Y_7$ | binary to octal |
| 4 to 10 | $A,B,C,D$ | $Y_0$ to $Y_9$ | BCD to decimal: 1010 to 1111 switch on nothing |
| 4 to 16 | $A_3$ to $A_0$ | $Y_0$ to $Y_{15}$ | binary to hexadecimal |

Decoders are used for memory address decoding, instruction decoding, choosing a device, driving displays, and building Boolean functions.

## 2-to-4 decoder {#two-to-four} | 3
| E | A₁ | A₀ | Y₃ | Y₂ | Y₁ | Y₀ |
|---|---|---|---|---|---|---|
| 0 | x | x | 0 | 0 | 0 | 0 |
| 1 | 0 | 0 | 0 | 0 | 0 | **1** |
| 1 | 0 | 1 | 0 | 0 | **1** | 0 |
| 1 | 1 | 0 | 0 | **1** | 0 | 0 |
| 1 | 1 | 1 | **1** | 0 | 0 | 0 |

$$ Y_3=EA_1A_0 \qquad Y_2=EA_1A_0' \qquad Y_1=EA_1'A_0 \qquad Y_0=EA_1'A_0' $$

The circuit is two NOT gates and four 3-input AND gates. Tap the inputs and watch the 1 move.

```circuit
in E=1 A1=1 A0
n1 = NOT A1 @ 1 5
n0 = NOT A0 @ 1 11
Y0 = AND E n1 n0 @ 2 0
Y1 = AND E n1 A0 @ 2 8
Y2 = AND E A1 n0 @ 2 16
Y3 = AND E A1 A0 @ 2 24
gap 10 2
out Y0 Y1 Y2 Y3
check Y0 : EA1'A0'
check Y1 : EA1'A0
check Y2 : EA1A0'
check Y3 : EA1A0
```

## Bigger decoders from smaller ones {#bigger} | 4–5
$$ \text{number of small decoders}=\frac{\text{outputs you need}}{\text{outputs of one small decoder}} $$

:::cols
:::ex 3 to 8 from 2 to 4
$8/4=2$ decoders.
$A_1,A_0$ go to both.
$A_2$ picks which one is on.
:::
:::ex 4 to 16 from 3 to 8
$16/8=2$ decoders.
$A_2,A_1,A_0$ go to both.
$A_3$ picks which one is on.
:::
:::

**The trick is the enable input.** The extra (top) address bit goes straight to the enable of one decoder and through a NOT to the enable of the other. So exactly one decoder is awake.

```circuit
in A1=1 A0 A2=1
n = NOT A2
Y4 Y5 Y6 Y7 = DEC2 A1 A0 A2 "2 to 4|upper" @ 2 0
Y0 Y1 Y2 Y3 = DEC2 A1 A0 n "2 to 4|lower" @ 2 20
out Y4 Y5 Y6 Y7 Y0 Y1 Y2 Y3
label n "A2′"
cap 3-to-8 decoder. $A_2=1$ wakes the upper decoder ($Y_4$ to $Y_7$). $A_2=0$ wakes the lower one ($Y_0$ to $Y_3$).
```

```circuit
in A2 A1=1 A0=1 A3=1
n = NOT A3
Y8 Y9 Y10 Y11 Y12 Y13 Y14 Y15 = DEC3 A2 A1 A0 A3 "3 to 8|upper" @ 2 0
Y0 Y1 Y2 Y3 Y4 Y5 Y6 Y7 = DEC3 A2 A1 A0 n "3 to 8|lower" @ 2 28
out Y8 Y9 Y10 Y11 Y12 Y13 Y14 Y15 Y0 Y1 Y2 Y3 Y4 Y5 Y6 Y7
label n "A3′"
cap 4-to-16 decoder. $A_3=1$ gives $Y_8$ to $Y_{15}$. $A_3=0$ gives $Y_0$ to $Y_7$. Inside each chip the pins are still called $Y_0$ to $Y_7$.
```

This exact design was asked in [[solved-fall-25#3b|Fall 25 Q3(b)]].

## Any function from a decoder {#functions} | 6
A decoder already makes every minterm. So to build a function, OR together the outputs in its $\sum m$ list. No simplification is needed.

```flow
Write the truth table
Write each output as $\sum m(\dots)$
Connect the inputs to a decoder with E = 1
OR the listed Y lines, one OR gate for each output
```

### Full adder
$$ S=\sum m(1,2,4,7)=Y_1+Y_2+Y_4+Y_7 \qquad C_{out}=\sum m(3,5,6,7)=Y_3+Y_5+Y_6+Y_7 $$

```circuit
in A=1 B=1 Cin
Y0 Y1 Y2 Y3 Y4 Y5 Y6 Y7 = DEC3 A B Cin "3 to 8|decoder"
S = OR Y1 Y2 Y4 Y7 @ 2 2
Cout = OR Y3 Y5 Y6 Y7 @ 2 14
gap 8 2
out S Cout
check S : A^B^Cin
check Cout : AB+ACin+BCin
cap A = 1, B = 1, Cin = 0: only $Y_6$ is on, so S = 0 and Cout = 1
```

### Full subtractor
$$ D=\sum m(1,2,4,7) \qquad B_{out}=\sum m(1,2,3,7) $$

```circuit
in A B=1 Bin=1
Y0 Y1 Y2 Y3 Y4 Y5 Y6 Y7 = DEC3 A B Bin "3 to 8|decoder"
D = OR Y1 Y2 Y4 Y7 @ 2 2
Bout = OR Y1 Y2 Y3 Y7 @ 2 14
gap 9 2
out D Bout
check D : A^B^Bin
check Bout : A'B+A'Bin+BBin
cap 0 − 1 − 1: only $Y_3$ is on, so D = 0 and Bout = 1
```

| | From the K-map | From a decoder |
|---|---|---|
| Work | Simplify, then draw many gates | Copy the $\sum m$ list |
| Full adder carry | $AB+AC_{in}+BC_{in}$ | $Y_3+Y_5+Y_6+Y_7$ |
| Parts | XOR, AND and OR gates | One 3-to-8 decoder and two 4-input ORs |

:::tip In the exam
Always label A as the most significant input, write E = 1 (or EN = 1), and put a dot where lines join. See [[solved-fall-26#3a|Fall 26 Q3(a)]] for a full-subtractor answer with the $\sum m$ steps.
:::
