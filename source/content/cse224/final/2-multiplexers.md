---
title: Session 8: Multiplexers
short: Multiplexers
desc: A 2-to-1 multiplexer from gates, then a 4-to-1 multiplexer from three 2-to-1 multiplexers
lead: Two inputs share one wire. The select switch decides which one gets through.
keys: 7404 7408 7432 mux 2 to 1 4 to 1 select session 8
---
## Aim and equipment {#aim} | Manual p. 21
**Aim:** build a 2-to-1 multiplexer with gates, then use three of them to make a 4-to-1 multiplexer.

**Equipment:** AT-700 trainer, 7404 (NOT), 7408 (AND), 7432 (OR).

```fig ic t=7404,7408,7432
```

## 2-to-1 multiplexer {#two} | Manual p. 21
When $s=0$ the output copies $w_0$. When $s=1$ it copies $w_1$.

$$ f=s'w_0+s\,w_1 $$

```circuit
in w0=1 s w1
n = NOT s @ 1 6
a = AND w0 n @ 2 3
b = AND s w1 @ 2 11
f = OR a b @ 3 7
out f
check f : s'w0+sw1
record
label n "s′"
gap 6 2
cap One NOT, two AND, one OR. Tap through all 8 rows to fill the table.
```

**Pins for one 2-to-1 MUX**

| Wire | From | To |
|---|---|---|
| $s$ | switch 0 | 7404 pin 1, 7408 pin 5 |
| $s'$ | 7404 pin 2 | 7408 pin 2 |
| $w_0$ | switch 1 | 7408 pin 1 |
| $w_1$ | switch 2 | 7408 pin 4 |
| $s'w_0$ | 7408 pin 3 | 7432 pin 1 |
| $s\,w_1$ | 7408 pin 6 | 7432 pin 2 |
| $f$ | 7432 pin 3 | LED 0 |

## 4-to-1 multiplexer {#four} | Manual p. 21–22
$s_0$ goes to both first-stage multiplexers. $s_1$ picks between their outputs.

```circuit
in w0@2 w1@7 w2@17=1 w3@22 s0@30 s1@36=1
a = MUX1 w0 w1 s0 "2-to-1" @ 1 1
b = MUX1 w2 w3 s0 "2-to-1" @ 1 16
f = MUX1 a b s1 "2-to-1" @ 2 9
out f
check f : s1's0'w0+s1's0w1+s1s0'w2+s1s0w3
gap 6 2
cap $s_1s_0=10$ selects $w_2$.
```

$$ f=s_1's_0'w_0+s_1's_0w_1+s_1s_0'w_2+s_1s_0w_3 $$

| s₁ | s₀ | f |
|---|---|---|
| 0 | 0 | w₀ |
| 0 | 1 | w₁ |
| 1 | 0 | w₂ |
| 1 | 1 | w₃ |

**Parts:** three 2-to-1 blocks need 6 AND and 3 OR gates. Only 2 NOT gates are needed, because both first-stage blocks can share $s_0'$. So: one 7404, two 7408 and one 7432.

## Procedure | Manual p. 22
```flow
Build the 2-to-1 circuit. Power every chip: pin 14 to +5V, pin 7 to GND
Connect switches 0, 1, 2 to s, w0, w1 and LED 0 to f
Set s = 0 and flip w0: the LED follows it. Flip w1: nothing happens. Then set s = 1 and repeat
Build the 4-to-1 circuit and connect six switches to s0, s1 and w0 to w3
For each of the 4 select codes, check that only the chosen input controls the LED
```

:::more What to say in the discussion
- The output followed only the selected input. The other inputs had no effect.
- $n$ select lines control $2^n$ inputs: 1 line for 2 inputs, 2 lines for 4 inputs.
- A 4-to-1 multiplexer can be built from three 2-to-1 multiplexers, so big ones can be made from small ones.
:::

:::note Theory
See [[cse223/final/multiplexers|Multiplexers]] in Digital Logic Design for 8 × 1 and 16 × 1.
:::
