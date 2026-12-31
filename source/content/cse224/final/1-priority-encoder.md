---
title: Session 7: Priority encoder
short: Priority encoder
desc: An 8-to-3 priority encoder from NOT, AND and OR gates, with equations, gate count and what to record
lead: The simple encoder gives a wrong code when two inputs are on. A priority encoder listens only to the highest one.
keys: 7404 7408 7432 7411 8 to 3 ascending priority session 7
---
## Aim and equipment {#aim} | Manual p. 19
**Aim:** design and build an **8-to-3 priority encoder** with ascending priority. Input 7 has the highest priority and input 0 the lowest.

**Equipment:** AT-700 trainer, 7404 (NOT), 7408 (AND), 7411 (3-input AND), 7432 (OR).

## Chip pins {#pins} | Manual p. 19
```fig ic t=7404,7408,7432
```

```fig dip t=7411 cap="7411: three AND gates with 3 inputs each. Gate 1 uses pins 1, 2, 13 and gives pin 12."
1A 1B 2A 2B 2C 2Y GND 3Y 3A 3B 3C 1Y 1C +5V
```

## Truth table {#table} | Manual p. 19
X means “0 or 1, it does not matter”.

| 7 | 6 | 5 | 4 | 3 | 2 | 1 | 0 | A₂ | A₁ | A₀ |
|---|---|---|---|---|---|---|---|---|---|---|
| 0 | 0 | 0 | 0 | 0 | 0 | 0 | **1** | 0 | 0 | 0 |
| 0 | 0 | 0 | 0 | 0 | 0 | **1** | X | 0 | 0 | 1 |
| 0 | 0 | 0 | 0 | 0 | **1** | X | X | 0 | 1 | 0 |
| 0 | 0 | 0 | 0 | **1** | X | X | X | 0 | 1 | 1 |
| 0 | 0 | 0 | **1** | X | X | X | X | 1 | 0 | 0 |
| 0 | 0 | **1** | X | X | X | X | X | 1 | 0 | 1 |
| 0 | **1** | X | X | X | X | X | X | 1 | 1 | 0 |
| **1** | X | X | X | X | X | X | X | 1 | 1 | 1 |

## Equations {#equations} | Manual p. 19
Take each input whose number has a 1 in that output bit. Then block it when a **higher** input would give a 0 in that bit.

$$ A_2=I_4+I_5+I_6+I_7 $$
$$ A_1=I_2I_4'I_5'+I_3I_4'I_5'+I_6+I_7 $$
$$ A_0=I_1I_2'I_4'I_6'+I_3I_4'I_6'+I_5I_6'+I_7 $$

**Why $I_1$ is blocked by 2, 4 and 6 only.** In the $A_0$ column, inputs 3, 5 and 7 also give 1, so they do no harm. Only 2, 4 and 6 (which need $A_0=0$) must block input 1.

## Circuit {#circuit} | Manual p. 19
```circuit
in I1@2 I2@8=1 I3@14 I4@20 I5@26=1 I6@32 I7@38
n2 = NOT I2 @ 1 8
n4 = NOT I4 @ 1 20
n6 = NOT I6 @ 1 32
n5 = NOT I5 @ 1 26
a = AND I1 n2 n4 n6 @ 2 0
b = AND I3 n4 n6 @ 2 11
c = AND I5 n6 @ 2 20
d = AND I2 n4 n5 @ 2 27
e = AND I3 n4 n5 @ 2 36
A0 = OR a b c I7 @ 3 8
A1 = OR d e I6 I7 @ 3 30
A2 = OR I4 I5 I6 I7 @ 3 46
out A0 A1 A2
check A0 : I1I2'I4'I6'+I3I4'I6'+I5I6'+I7
check A1 : I2I4'I5'+I3I4'I5'+I6+I7
check A2 : I4+I5+I6+I7
gap 14 2
cap Inputs 2 and 5 are both on. The output is 101 = 5: the higher input wins. Input 0 is not connected: it gives 000.
```

**Making the big gates in the lab**

- The 4-input AND ($I_1I_2'I_4'I_6'$) = one 3-input AND from the 7411, then one 2-input AND from the 7408.
- Each 4-input OR = three 2-input ORs from the 7432.

| Chip | Gates used | Chips |
|---|---|---|
| 7404 NOT | 4 (for inputs 2, 4, 5, 6) | 1 |
| 7411 AND-3 | 4 | 2 |
| 7408 AND-2 | 2 | 1 |
| 7432 OR | 9 (three for each output) | 3 |

## Procedure | Manual p. 20
```flow
Build the circuit. Give every chip +5V on pin 14 and GND on pin 7
Connect data switches 0 to 7 to inputs 0 to 7, and LEDs to A2, A1, A0
Turn on one input at a time, from 0 to 7. This shows the basic encoder
Now turn the inputs on one after another and **leave the lower ones on**. This shows the priority
Write down five input combinations and their outputs
```

**A five-row record you can use:**

| Inputs on | Highest | A₂A₁A₀ |
|---|---|---|
| 0 | 0 | 000 |
| 0, 1 | 1 | 001 |
| 1, 2, 3 | 3 | 011 |
| 2, 5 | 5 | 101 |
| 0, 3, 6 | 6 | 110 |

:::more What to say in the discussion
- With one input on, the circuit worked like a normal encoder.
- With several inputs on, the output was always the number of the highest one. The lower inputs did not matter.
- With no input on, the output is 000, the same as for input 0. A **valid** output ($V$ = OR of all inputs) would remove this doubt.
:::

:::note Theory
See [[cse223/final/encoders#priority|Priority encoder]] in Digital Logic Design for the K-map method and for other priority orders.
:::
