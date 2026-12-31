---
title: Lab project
short: Project
desc: Group topics, the 40-mark plan, what to submit, and a starting circuit idea for each topic
lead: A group mini project worth 40 marks. You solve one real problem with sensors and digital logic.
keys: complex engineering problem ep1 ep2 ep3 rubric report presentation prototype group topic
---
## Topics {#topics} | Guideline p. 1
| Group | Title | Main block |
|---|---|---|
| 1 | Digital lock with binary code | AND, OR, XOR, adder |
| 2 | Garden irrigation system | decoder |
| 3 | Water dispenser | AND, OR, NOT |
| 4 | LED dimmer with encoder | encoder |
| 5 | LED colour changer | multiplexer |

## What to do {#steps} | Guideline p. 1–2
```flow
**Identify the problem:** who has it, and what must the circuit do?
**Requirement analysis:** list the inputs (sensors, switches) and the outputs (LED, motor, buzzer)
**Design:** truth table, equations, circuit diagram
**Build the prototype** and test every row of the truth table
**Report and present:** what works, what does not, what you would improve
```

**You must submit:** the project report (PDF), a screenshot of the prototype, and a 5-minute group presentation.

## Marks {#marks} | Guideline p. 1–3
| Part | Attribute | Marks |
|---|---|---|
| Basic knowledge and understanding | EP1 | 7 |
| Requirement analysis | EP2 | 10 |
| Design and implementation | EP1, EP3 | 10 |
| Evaluation and reflection | EP3 | 8 |
| Communication and presentation | all | 5 |
| **Total** | | **40** |

- **EP1:** use what you know from mathematics, science and engineering.
- **EP2:** find, study and analyse the problem.
- **EP3:** go deep enough to build a prototype for real use.

## Starting ideas {#ideas} | Extra help
These are not from the guideline. Use them only as a first sketch and change them for your own design.

:::more Group 1: digital lock
Compare the typed code with the stored code bit by bit. XNOR gives 1 when two bits are equal. AND all of them: the lock opens only if every bit matches.

```circuit
in A2=1 A1 A0=1 K2=1 K1 K0=1
x2 = XNOR A2 K2 @ 1 1
x1 = XNOR A1 K1 @ 1 10
x0 = XNOR A0 K0 @ 1 19
OPEN = AND x2 x1 x0 @ 2 9
out OPEN
gap 8 2
cap A is the typed code, K is the stored key
```
:::

:::more Group 2: garden irrigation
Two switches choose one of four garden zones. A 2-to-4 decoder opens one valve. The soil sensor drives the enable pin: water flows only when the soil is dry.

```circuit
in Z1=1 Z0 DRY=1
V0 V1 V2 V3 = DEC2 Z1 Z0 DRY "2 to 4|decoder" @ 1 1
out V0 V1 V2 V3
```
:::

:::more Group 3: water dispenser
Water flows when a cup is present, the tank is not empty, and the button is pressed.

```circuit
in CUP=1 EMPTY BTN=1
n = NOT EMPTY @ 1 6
WATER = AND CUP n BTN @ 2 4
out WATER
gap 6 2
```
:::

:::more Group 4: LED dimmer
Four push buttons give four brightness levels. A 4-to-2 encoder turns the pressed button into a 2-bit number, and the two bits switch LEDs (or resistors) on.

```circuit
in B3 B2=1 B1 B0
L1 L0 = ENC2 B3 B2 B1 B0 "4 to 2|encoder" @ 1 1
out L1 L0
```
:::

:::more Group 5: colour changer
A 2-bit select picks one of four signals for each colour. One 4-to-1 multiplexer controls the red LED. Add one more for green and one for blue, with the same select lines.

```circuit
in S1=1 S0
R = MUX2 1 0 1 0 S1 S0 "4 × 1|red" @ 1 0
G = MUX2 0 1 1 0 #S1 #S0 "4 × 1|green" @ 2 0
B = MUX2 0 0 0 1 #S1 #S0 "4 × 1|blue" @ 3 0
out R^ G^ B^
cap $S_1S_0$: 00 red, 01 green, 10 yellow (red + green), 11 blue
```
:::
