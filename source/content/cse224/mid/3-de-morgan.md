---
title: Session 3: De Morgan’s theorem
short: De Morgan
desc: Building both sides of each equation and comparing the truth tables
lead: Two circuits that look different give exactly the same output. Build both sides and compare.
keys: 7404 7408 7432 7400 7402 theorem verification
---
## Aim and equipment {#aim} | Manual p. 8
**Aim:** verify both De Morgan equations by building a truth table for each side.

$$ (A\cdot B)'=A'+B' \qquad (A+B)'=A'\cdot B' $$

**Equipment:** AT-700 trainer, 7404 (NOT), 7408 (AND), 7432 (OR), 7400 (NAND), 7402 (NOR).

:::def In words
Break the bar, change the sign. The bar over the whole expression splits into a bar over each variable, and AND turns into OR (or OR into AND).
:::

## First equation: (AB)′ = A′ + B′ {#first} | Manual p. 8–9
**Left side:** one NAND gate.

```circuit
in A=1 B=1
Y = NAND A B
out Y
check Y : (AB)'
```

**Right side:** two NOT gates and one OR gate.

```circuit
in A=1 B=1
n1 = NOT A
n2 = NOT B
Y = OR n1 n2
out Y
label n1 "A′"
label n2 "B′"
check Y : (AB)'
```

| Side | From | To |
|---|---|---|
| Left | Switch 0 (A), switch 1 (B) | 7400 pins 1, 2 |
| Left | 7400 pin 3 | LED 0 |
| Right | Switch 2 (A), switch 3 (B) | 7404 pins 1, 3 |
| Right | 7404 pins 2, 4 | 7432 pins 1, 2 |
| Right | 7432 pin 3 | LED 1 |

```truth
vars A B
(AB)' := (AB)'
A'+B' := A'+B'
```

The last two columns must be identical.

## Second equation: (A + B)′ = A′B′ {#second} | Manual p. 9–10
**Left side:** one NOR gate.

```circuit
in A B
Y = NOR A B
out Y
check Y : (A+B)'
```

**Right side:** two NOT gates and one AND gate.

```circuit
in A B
n1 = NOT A
n2 = NOT B
Y = AND n1 n2
out Y
label n1 "A′"
label n2 "B′"
check Y : (A+B)'
```

| Side | From | To |
|---|---|---|
| Left | Switch 0 (A), switch 1 (B) | 7402 pins 2, 3 |
| Left | 7402 pin 1 | LED 0 |
| Right | Switch 2 (A), switch 3 (B) | 7404 pins 1, 3 |
| Right | 7404 pins 2, 4 | 7408 pins 1, 2 |
| Right | 7408 pin 3 | LED 1 |

```truth
vars A B
(A+B)' := (A+B)'
A'B' := A'B'
```

## Procedure | Manual p. 8–10
```flow
Build both sides of the first equation next to each other. Power every chip
Left side: move switches 0 and 1 through 00 to 11 and record LED 0
Right side: move switches 2 and 3 through 00 to 11 and record LED 1
Compare the two columns
Repeat for the second equation
```

:::more What to say in the discussion
- For every input the two outputs were the same, so both equations are verified.
- The theorem lets you replace a gate with other gates. A NAND does the same job as an OR with inverted inputs, and a NOR does the same job as an AND with inverted inputs.
- The left side uses one gate and the right side uses three, so the left form is cheaper to build.
:::
