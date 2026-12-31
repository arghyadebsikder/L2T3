---
title: Session 4: XOR, XNOR and parity
short: XOR & parity
desc: Testing XOR and XNOR, then an odd parity generator and checker for a 3-bit message
lead: XOR notices a difference. Chain a few of them and you can detect a damaged message.
keys: 7486 odd parity generator checker error detection 74266
---
## Aim and equipment {#aim} | Manual p. 11
**Aim:** verify XOR and XNOR, then use them in a **parity generator** and a **parity checker** for a 3-bit message.

**Equipment:** AT-700 trainer, 7486 (XOR), an XNOR chip.

:::fix Check the XNOR part number
The manual prints 7481 for the XNOR chip. The usual quad XNOR in the 74 series is the **74266**, and its pins are not the same as the 7486. Use the pin-out of the chip your lab gives you. You can also build XNOR from a 7486 followed by a 7404.
:::

## XOR and XNOR | Manual p. 11–12
```circuit
in x=1 y
XOR = XOR x y
XNOR = XNOR x y
out XOR XNOR
record
cap XOR is 1 when the inputs differ. XNOR is 1 when they are the same.
```

```fig ic t=7486
```

| From | To |
|---|---|
| Switch 0 (x), switch 1 (y) | 7486 pins 1, 2 |
| 7486 pin 3 | LED 0 (XOR) and 7404 pin 1 |
| 7404 pin 2 | LED 1 (XNOR) |

```sim chip t=7486
```

## Odd parity generator {#generator} | Manual p. 11–12
The sender adds one extra bit $p$ so that the total number of 1s in $x, y, z, p$ is **odd**.

$$ p=(x\oplus y\oplus z)' $$

```circuit
in x=1 y=1 z
a = XOR x y
p = XNOR a z
out p
label a "x⊕y"
record
check p : (x^y^z)'
cap If xyz already has an odd number of 1s, p = 0. Otherwise p = 1.
```

## Parity checker {#checker} | Manual p. 11–13
The receiver gets four bits and checks them with one more XOR.

$$ C=(x\oplus y\oplus z\oplus p)' $$

- **C = 0:** the number of 1s is odd, so no error was found.
- **C = 1:** the number of 1s is even, so a bit changed on the way.

```circuit
in x=1 y=1 z p=1
a = XOR x y
b = XOR z p
C = XNOR a b
out C
label a "x⊕y"
label b "z⊕p"
record
check C : (x^y^z^p)'
cap 110 was sent with p = 1. Flip any one switch to imitate noise: C becomes 1.
```

:::note One circuit, two jobs
Hold p at 0 in the checker and it becomes the generator, because $(x\oplus y\oplus z\oplus0)'=(x\oplus y\oplus z)'$. The manual suggests this so you do not have to rebuild the circuit.
:::

## Procedure | Manual p. 11–13
```flow
Wire one XOR and one XNOR gate. Record their truth tables with x and y
Wire the generator. Connect switches 0, 1, 2 to x, y, z and LED 0 to p. Record all 8 rows
Wire the checker. Connect switches 0 to 3 to x, y, z, p and LED 0 to C. Record all 16 rows
Mark the rows where C = 1. In each of them the number of 1s is even
```

:::more What to say in the discussion
- XOR gives 1 for an odd number of 1s, and this stays true when XOR gates are chained. That is why it suits parity.
- The checker found every single-bit error.
- It cannot find a **two-bit** error. Flip two switches: the count is odd again and C stays 0.
:::

:::note Theory
See [[cse223/number-systems#parity|Parity bit]] in Digital Logic Design.
:::
