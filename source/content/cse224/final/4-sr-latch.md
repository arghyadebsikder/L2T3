---
title: Session 10: SR latch
short: SR latch
desc: SR latch with an enable input, built once with a 7400 (NAND) and once with 7402 (NOR) chips
lead: The first circuit in this lab that remembers. Turn the switch off and the LED stays as it was.
keys: 7400 7402 enable set reset no change invalid nand nor session 10
---
## Aim and equipment {#aim} | Manual p. 25
**Aim:** build an SR latch with NAND gates and again with NOR gates, and check the input-output table of both.

**Equipment:** AT-700 trainer, 7400 (NAND), 7402 (NOR).

```fig ic t=7400,7402
```

## With NAND gates {#nand} | Manual p. 25
Four NAND gates: exactly **one 7400**. The two on the left let S and R through only when $E=1$. The two on the right are the latch.

```circuit
in S@3=1 E@13=1 R@23
a = NAND S E @ 1 2
b = NAND E R @ 1 20
Q = NAND a Qn @ 2 4
Qn = NAND Q b @ 2 18
start Q=0 Qn=1
out Q Qn
say E' : E = 0: no change
say SR : S = R = 1: not allowed, both LEDs are on
say S : Set: Q = 1
say R : Reset: Q = 0
say 1 : S = R = 0: no change
trace Q Qn : init 10 | S=0 10 | R=1 01 | R=0 01 | E=0 01 | S=1 01
gap 6 2
nums
cap Turn S on, then off. Q stays at 1. That is memory.
```

| Wire | From | To |
|---|---|---|
| S | switch 1 | pin 1 |
| E | switch 0 | pins 2 and 4 |
| R | switch 2 | pin 5 |
| gate 1 out | pin 3 | pin 9 |
| gate 2 out | pin 6 | pin 13 |
| Q | pin 8 | pin 12, LED 0 |
| Q′ | pin 11 | pin 10, LED 1 |

Gates 1 and 2 are the first pair. Gate 3 (pins 9, 10 → 8) gives Q and gate 4 (pins 12, 13 → 11) gives Q′.

## With NOR gates {#nor} | Manual p. 25
The latch itself needs two NOR gates. The rest of the drawing makes $R\cdot Clk$ and $S\cdot Clk$ from NOR gates only, because a NOR with inverted inputs is an AND:

$$ (R'+Clk')'=R\cdot Clk $$

```circuit
in R@1 CLK@13=1 S@27=1
r = NOR R R @ 1 0
c = NOR CLK CLK @ 1 12
s = NOR S S @ 1 26
a = NOR r c @ 2 4
b = NOR c s @ 2 20
Q = NOR a Qn @ 3 5
Qn = NOR Q b @ 3 19
start Q=0 Qn=1
out Q Qn
say CLK' : Clk = 0: no change
say SR : S = R = 1: not allowed, both LEDs are off
say S : Set: Q = 1
say R : Reset: Q = 0
say 1 : S = R = 0: no change
trace Q Qn : init 10 | S=0 10 | R=1 01 | R=0 01
gap 6 2
cap In the manual $Clk'$ is made twice, so it uses 8 NOR gates (two 7402 chips). One shared inverter, as here, saves a gate.
```

:::tip 7402 pins
On the 7402 the **output comes first**: pin 1 is the output, and pins 2 and 3 are the inputs. On the 7400 it is the other way round.
:::

## Record {#record} | Manual p. 26
| E | S | R | Q(t+1) | Meaning |
|---|---|---|---|---|
| 0 | X | X | Q(t) | no change |
| 1 | 0 | 0 | Q(t) | no change |
| 1 | 0 | 1 | 0 | reset |
| 1 | 1 | 0 | 1 | set |
| 1 | 1 | 1 | X | not allowed |

$Q(t)$ is the value before, $Q(t+1)$ is the value after.

## Procedure | Manual p. 26
```flow
Build the NAND circuit. Pin 14 to +5V, pin 7 to GND
Connect switches 0, 1, 2 to E, S, R and LEDs 0, 1 to Q, Q′
Set E = 1, S = 1, R = 0, then S = 0. Write down whether Q changed
Do every row of the table. Do the “no change” rows twice: once starting from Q = 0 and once from Q = 1
Repeat everything with the NOR circuit
```

:::more What to say in the discussion
- With S = R = 0 the output kept its last value, so the circuit stores one bit.
- With E = 0 the switches S and R had no effect.
- With S = R = 1 the outputs Q and Q′ were equal: both 1 in the NAND circuit and both 0 in the NOR circuit. That breaks the rule that they must be opposite, so this input is not allowed.
:::

:::note Theory
See [[cse223/final/latches|Latches]] and [[cse223/final/flip-flops#latch-vs-ff|Latch or flip-flop]] in Digital Logic Design.
:::
