---
title: Session 2: NAND and NOR gates
short: NAND NOR
desc: Testing the 7400 and 7402, and why the 7402 pins are different
lead: The same test as session 1, with two new chips. One of them has its pins the other way round.
keys: 7400 7402 universal
---
## Aim and equipment {#aim} | Manual p. 6
**Aim:** verify the input and output behaviour of 2-input NAND and NOR gates.

**Equipment:** AT-700 trainer, one **7400** (four NAND gates) and one **7402** (four NOR gates).

## Chip pins {#pins} | Manual p. 6
```fig ic t=7400,7402
```

:::tip The 7402 is different
On the 7400 the output of gate 1 is pin **3**. On the 7402 the output of gate 1 is pin **1** and the inputs are pins 2 and 3. Swapping them is the most common mistake in this session.
:::

```sim chip t=7402,7400
```

## Circuit and wiring {#circuit} | Manual p. 6–7
```circuit
in A=1 B
Y1 = NAND A B
Y2 = NOR A B
out Y1 Y2
record
cap $Y_1=(AB)'$ and $Y_2=(A+B)'$
```

| From | To |
|---|---|
| +5 V | 7400 pin 14, 7402 pin 14 |
| GND | 7400 pin 7, 7402 pin 7 |
| Data switch 0 (A) | 7400 pin 1, 7402 pin 2 |
| Data switch 1 (B) | 7400 pin 2, 7402 pin 3 |
| 7400 pin 3 (Y1) | LED 0 |
| 7402 pin 1 (Y2) | LED 1 |

## Procedure | Manual p. 6–7
```flow
Find the input and output pins of each gate
Put both chips on the board. Pin 14 to +5 V, pin 7 to GND
Connect switches 0 and 1 to A and B, and LEDs 0 and 1 to Y1 and Y2
Go through 00, 01, 10, 11 and record the LEDs
```

**Expected result**

```truth
vars A B
Y1=(AB)' := (AB)'
Y2=(A+B)' := (A+B)'
```

:::more What to say in the discussion
- NAND is 0 only when both inputs are 1. It is AND followed by NOT.
- NOR is 1 only when both inputs are 0. It is OR followed by NOT.
- When both inputs are tied together (rows 00 and 11), each gate gives the opposite of its input. So a NAND or a NOR can be used as a NOT gate.
:::

:::note Theory
See [[cse223/logic-gates#universal|Universal gates]] for how NAND or NOR alone can build AND, OR and NOT.
:::
