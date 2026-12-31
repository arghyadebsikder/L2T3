---
title: Session 1: AND, OR and NOT gates
short: AND OR NOT
desc: Trainer board, chip pins, and testing the 7408, 7432 and 7404
lead: Meet the trainer board and the chips, then check the three basic gates with switches and LEDs.
keys: at-700 trainer breadboard ic 7404 7408 7432
---
## Aim and equipment {#aim} | Manual p. 3
**Aim:** verify the input and output behaviour of 2-input AND, 2-input OR and 1-input NOT gates.

| You need | What it is |
|---|---|
| AT-700 trainer (or AT-800, AT-701) | Breadboard, +5 V supply, data switches and an 8-bit LED display in one box |
| 7404 | Six NOT gates |
| 7408 | Four 2-input AND gates |
| 7432 | Four 2-input OR gates |

- A **data switch** gives a chip logic 0 or logic 1.
- An **LED that is on** means the output is logic 1. **Off** means logic 0.

## Chip pins {#pins} | Manual p. 3–4
Hold the chip with the notch on the left. Pin 1 is at the bottom left. Count to the right along the bottom, then back along the top.

:::tip Power first, every time
Pin **14** goes to **+5 V** and pin **7** goes to **GND**. This is the same for every chip in these sessions. If nothing works, check these two wires first.
:::

```fig ic t=7408,7432,7404
```

Each chip holds several copies of the same gate. You can use any copy, as long as A, B and Y belong to the **same** gate number.

```sim chip t=7408,7432,7404
```

## Circuit and wiring {#circuit} | Manual p. 3–4
```circuit
in A=1 B
Y1 = AND A B
Y2 = OR A B
Y3 = NOT A
out Y1 Y2 Y3
record
cap Tap A and B. The truth table fills in as you go, like in the lab.
```

| From | To |
|---|---|
| +5 V | pin 14 of all three chips |
| GND | pin 7 of all three chips |
| Data switch 0 (A) | 7408 pin 1, 7432 pin 1, 7404 pin 1 |
| Data switch 1 (B) | 7408 pin 2, 7432 pin 2 |
| 7408 pin 3 (Y1 = AB) | LED 0 |
| 7432 pin 3 (Y2 = A + B) | LED 1 |
| 7404 pin 2 (Y3 = A′) | LED 2 |

## Procedure | Manual p. 4–5
```flow
Find the input and output pins of each gate
Put the chips on the breadboard. Connect pin 14 to +5 V and pin 7 to GND
Connect data switches 0 and 1 to A and B. Connect LEDs 0, 1 and 2 to Y1, Y2 and Y3
Move the switches through 00, 01, 10 and 11. Watch the LEDs
Write what you see in the truth table
```

**Expected result**

```truth
vars A B
Y1=AB := AB
Y2=A+B := A+B
Y3=A' := A'
```

:::more What to say in the discussion
- The AND output was on only when both switches were at 1.
- The OR output was off only when both switches were at 0.
- The NOT output was always the opposite of A.
- The measured table matches the theory, so the gates are verified.

Write your own observations too: a loose wire, a wrong pin, or a missing power connection and how you found it.
:::

:::note Theory
[[cse223/logic-gates|Logic gates]] in Digital Logic Design explains these gates with timing diagrams.
:::
