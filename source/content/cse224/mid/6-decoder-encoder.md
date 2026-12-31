---
title: Session 6: Decoder and encoder
short: Decoder
desc: A 2-to-4 decoder with enable and a 4-to-2 encoder from basic gates
lead: A decoder turns a code into one active line. An encoder does the opposite.
keys: 7404 7408 7432 enable 2 to 4 4 to 2
---
## Aim and equipment {#aim} | Manual p. 16
**Aim:** build a 2-to-4 decoder and a 4-to-2 encoder with logic gates.

**Equipment:** AT-700 trainer, 7404 (NOT), 7408 (AND), 7432 (OR).

## 2-to-4 decoder {#decoder} | Manual p. 16–17
Inputs $w_1, w_0$ choose which output is 1. **En** must be 1, otherwise all outputs are 0.

$$ y_0=En\,w_1'w_0' \qquad y_1=En\,w_1'w_0 \qquad y_2=En\,w_1w_0' \qquad y_3=En\,w_1w_0 $$

```circuit
in En=1 w1=1 w0
n1 = NOT w1 @ 1 5
n0 = NOT w0 @ 1 11
y0 = AND En n1 n0 @ 2 0
y1 = AND En n1 w0 @ 2 8
y2 = AND En w1 n0 @ 2 16
y3 = AND En w1 w0 @ 2 24
gap 10 2
out y0 y1 y2 y3
record
cap Exactly one output is on when En = 1
```

:::tip Making a 3-input AND
The 7408 has only 2-input ANDs. Use two of them: $En\cdot w_1\cdot w_0=(w_1\cdot w_0)\cdot En$. The decoder needs four 3-input ANDs, so that is eight 2-input gates, or **two 7408 chips**.
:::

```circuit
in w1=1 w0=1 En=1
a = AND w1 w0
y3 = AND a En
out y3
label a "w1w0"
cap One output of the decoder, built the way you wire it in the lab
```

## 4-to-2 encoder {#encoder} | Manual p. 16–18
Four inputs, and only **one** of them is 1 at a time. The output is the number of that input in binary.

| w₃ | w₂ | w₁ | w₀ | y₁ | y₀ |
|---|---|---|---|---|---|
| 0 | 0 | 0 | 1 | 0 | 0 |
| 0 | 0 | 1 | 0 | 0 | 1 |
| 0 | 1 | 0 | 0 | 1 | 0 |
| 1 | 0 | 0 | 0 | 1 | 1 |

$y_0$ is 1 for inputs 1 and 3. $y_1$ is 1 for inputs 2 and 3:

$$ y_0=w_1+w_3 \qquad y_1=w_2+w_3 $$

```circuit
in w3 w2=1 w1 w0
y1 = OR w3 w2
y0 = OR w3 w1
out y1 y0
check y1 : w2+w3
check y0 : w1+w3
cap Two OR gates. Input w0 is not connected to anything.
```

:::note Why w₀ is not used
When $w_0=1$ the answer is 00, which is also what you get when no input is 1. This simple encoder cannot tell the two apart. It also gives a wrong code if two inputs are 1 together: $w_1=w_2=1$ gives 11, which means 3. The **priority encoder** in session 7 solves this.
:::

## Procedure | Manual p. 17–18
```flow
Build the decoder. Connect switches 0, 1, 2 to En, w0, w1 and LEDs 0 to 3 to y0 to y3
Test all 8 inputs. Check that every output is 0 while En = 0
Build the encoder. Connect switches 0 to 3 to w0 to w3 and LEDs 0, 1 to y0, y1
Turn on one input at a time and check the binary code
```

:::more What to say in the discussion
- Each decoder output is one minterm of the inputs, so only one LED was on at a time.
- With En = 0 every LED was off, whatever the inputs were.
- The encoder is the reverse of the decoder and works only when exactly one input is 1.
:::

:::note Theory
See [[cse223/decoders|Decoders]] in Digital Logic Design for 3-to-8 and 4-to-16 decoders.
:::
