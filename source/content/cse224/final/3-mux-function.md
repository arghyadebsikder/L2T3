---
title: Session 9: Logic function with a multiplexer
short: MUX function
desc: F(A,B,C) = Σ(1,3,5,6) with one 74153 chip and a 7404, from the table to the pins
lead: A multiplexer can replace a whole network of gates. The trick is what you connect to its data inputs.
keys: 74153 7404 implementation table sum of minterms 1 3 5 6 session 9
---
## Aim and equipment {#aim} | Manual p. 23
**Aim:** realise $F(A,B,C)=\sum(1,3,5,6)$ with a 4-to-1 multiplexer.

**Equipment:** AT-700 trainer, **74153** (two 4-to-1 multiplexers in one chip), 7404 (NOT).

## From function to inputs {#table} | Manual p. 23
Put **B and C** on the select lines. Then **A** is left over. Write the minterms in two rows, one for $A'$ and one for $A$, and circle the ones in F (bold here).

| | I₀ | I₁ | I₂ | I₃ |
|---|---|---|---|---|
| BC | 00 | 01 | 10 | 11 |
| $A'$ | 0 | **1** | 2 | **3** |
| $A$ | 4 | **5** | **6** | 7 |
| Input | **0** | **1** | **A** | **A′** |

- Both circled → connect **1**.
- None circled → connect **0**.
- Only the $A$ row → connect **A**. Only the $A'$ row → connect **A′**.

```circuit
in A@5=1 B@24=1 C@29
n = NOT A @ 1 12
F = MUX2 0 1 A n B C "4 × 1|MUX" @ 2 0
out F
check F : 1,3,5,6
record
label n "A′"
gap 6 2
cap $ABC=110$ is minterm 6, so F = 1. Tap through all 8 rows and compare with the truth table.
```

## Wiring the 74153 {#wiring} | Manual p. 23
The chip has two multiplexers, a and b. They share the select pins. We use only **a**. Its enable $\overline{E_a}$ is active-LOW, so it must be connected to **0**.

```fig dip t=74153 cap="Blue pins are used in this experiment"
Ēa S1 I3a I2a I1a I0a Ya GND Yb I0b I1b I2b I3b S0 Ēb +5V
use 1 2 3 4 5 6 7 8 14 16
```

| Pin | Name | Connect to |
|---|---|---|
| 1 | $\overline{E_a}$ | 0 (GND) |
| 2 | $S_1$ | B |
| 14 | $S_0$ | C |
| 6 | $I_{0a}$ | 0 |
| 5 | $I_{1a}$ | 1 |
| 4 | $I_{2a}$ | A |
| 3 | $I_{3a}$ | A′ (from the 7404) |
| 7 | $Y_a$ | LED 0 (this is F) |
| 16 | $V_{CC}$ | +5V |
| 8 | GND | GND |

:::tip Watch the pins
The 74153 has **16** pins, so power is on **16** and **8**, not on 14 and 7. The data pins also run backwards: $I_0$ is pin 6 and $I_3$ is pin 3.
:::

## Procedure | Manual p. 24
```flow
Build the circuit. Switches 0, 1, 2 give A, B, C. Switch 3 stays at 1
Connect $Y_a$ (pin 7) to LED 0
Go through all 8 combinations of A, B, C and write down F
Compare with the truth table: F must be 1 only for 1, 3, 5 and 6
```

**Expected result**

```truth
vars A B C
idx
list F 1,3,5,6
```

:::more What to say in the discussion
- The LED was on only for minterms 1, 3, 5 and 6, so the circuit realises F.
- Without the MUX, $F=A'C+B'C+ABC'$ needs several AND, OR and NOT gates. With the MUX it needs one chip and one NOT gate.
- A function of $n$ variables fits in a MUX with $n-1$ select lines.
:::

:::note Theory
See [[cse223/final/multiplexers#functions|A function with a MUX]] for four-variable functions, and try your own in [[cse223/final/multiplexers#try|the MUX trainer]].
:::
