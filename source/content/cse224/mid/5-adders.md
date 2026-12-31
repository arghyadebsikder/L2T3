---
title: Session 5: Half adder and full adder
short: Adders
desc: Building a half adder from XOR and AND, then two half adders into a full adder
lead: Build a circuit that adds two bits, then cascade two of them to add three.
keys: 7486 7408 7432 half adder full adder cascade
---
## Aim and equipment {#aim} | Manual p. 14
**Aim:** design a half adder with basic gates, then connect two of them to make a full adder.

**Equipment:** AT-700 trainer, 7408 (AND), 7432 (OR), 7486 (XOR).

## Half adder {#half} | Manual p. 14–15
$$ S=x\oplus y \qquad C=xy $$

```circuit
in x=1 y=1
S = XOR x y
C = AND x y
out S C
record
check S : x^y
check C : xy
```

| From | To |
|---|---|
| Switch 0 (x) | 7486 pin 1, 7408 pin 1 |
| Switch 1 (y) | 7486 pin 2, 7408 pin 2 |
| 7408 pin 3 (C) | LED 0 |
| 7486 pin 3 (S) | LED 1 |

Put C on the left LED and S on the right one. Then the two LEDs read as a binary number: $1+1$ shows 10.

## Full adder {#full} | Manual p. 14–15
$$ S=x\oplus y\oplus z \qquad C=xy+z(x\oplus y) $$

```circuit
in x=1 y=1 z=1
s1 = XOR x y @ 1 1
c1 = AND x y @ 1 17
S = XOR s1 z @ 2 1
c2 = AND s1 z @ 2 9
C = OR c2 c1 @ 3 11
gap 5 2
out S C
label s1 "S1"
label c1 "C1"
label c2 "C2"
record
check S : x^y^z
check C : xy+z(x^y)
```

| From | To | Job |
|---|---|---|
| Switch 0 (x) | 7486 pin 1, 7408 pin 1 | Half adder 1 |
| Switch 1 (y) | 7486 pin 2, 7408 pin 2 | Half adder 1 |
| 7486 pin 3 (S1) | 7486 pin 4, 7408 pin 4 | into half adder 2 |
| Switch 2 (z) | 7486 pin 5, 7408 pin 5 | into half adder 2 |
| 7408 pin 3 (C1), 7408 pin 6 (C2) | 7432 pins 1, 2 | join the carries |
| 7432 pin 3 (C) | LED 0 | carry |
| 7486 pin 6 (S) | LED 1 | sum |

Only three chips are needed: two gates of the 7486, two gates of the 7408 and one gate of the 7432.

## Procedure | Manual p. 14–15
```flow
Build the half adder. Test all 4 inputs and compare with the truth table
Keep it on the board. Add the second half adder and the OR gate
Test all 8 inputs of the full adder and compare with the truth table
```

:::more If one row is wrong
- Row 011 or 101 wrong: check the second half adder (7486 pins 4, 5, 6 and 7408 pins 4, 5, 6).
- Row 110 wrong: check the first carry (7408 pin 3 to 7432).
- Every row wrong: check pin 14 and pin 7 on all three chips.
:::

:::more What to say in the discussion
- The half adder cannot take a carry from a previous column. The full adder can.
- $S$ is 1 for an odd number of 1s and $C$ is 1 for two or more 1s.
- Chaining full adders, carry to carry, adds numbers of any length.
:::

:::note Theory
See [[cse223/adders-subtractors#full-adder|Full adder]] in Digital Logic Design.
:::
