---
title: Data and its representation
short: Data
desc: Data and information, bits and bytes, integers, negative numbers, floating point, ASCII and Unicode
lead: Before anything can be sent, it has to become bits. This is how numbers, letters, pictures and sound do that.
keys: ascii ebcdic unicode two's complement signed magnitude floating point boolean
---
## Data and information {#information} | Session 1, slides 2–3
```fig boxes cap="Typing A: the letter becomes 65 = 01000001, is processed, and becomes a letter again"
alt Information goes through an encoder to become data, is processed, and a decoder turns it back into information
i "Information|A" 0 0 104 48
e "Input device|encoder" 150 0 116 48 soft
d "Data|01000001" 312 0 104 48 acc
o "Output device|decoder" 150 92 116 48 soft
j "Information|A" 0 92 104 48
i -> e
e -> d
d -> o : | elbow
o -> j
```

- **Data** is the *encoded* form of information. It is personal for the computer and impersonal for the user.
- **Information** is the *decoded* form of data. It is personal for the user and impersonal for the computer.

## Bits, bytes and words {#bits} | 2–4
- A **bit** is 0 (off) or 1 (on). A **byte** is 8 bits.
- A **word** is the computer’s basic unit for storing, processing and moving data.
- $n$ bits give $2^n$ different codes: 1 bit → 2, 3 bits → 8, 7 bits → 128, 8 bits → 256.

| Type of data | How it is stored |
|---|---|
| Integer | Plain binary, or 2’s complement if it can be negative |
| Floating point | Sign, exponent and mantissa |
| Character | ASCII, EBCDIC or Unicode |
| Boolean | 1 bit: true or false |

## Number conversions {#conversion} | 6–11
Divide by the new base and read the remainders from bottom to top. For the class examples:

$$ 13_{10}=1101_2 \qquad 125_{10}=175_8=\text{7D}_{16} \qquad 175_8=001\,111\,101_2=\text{07D}_{16} $$

```sim num v=150 from=10 to=2
```

The full method, with fractions, is in [[cse223/number-systems#conversion|Digital Logic Design, lesson 1]].

## Adding binary numbers {#addition} | 12–18
| x | y | Carry | Sum |
|---|---|---|---|
| 0 | 0 | 0 | 0 |
| 0 | 1 | 0 | 1 |
| 1 | 0 | 0 | 1 |
| 1 | 1 | 1 | 0 |

This table is a **half adder**. A **full adder** also takes the carry from the column on the right: $s_i=x_i\oplus y_i\oplus c_i$ and $c_{i+1}=x_iy_i+x_ic_i+y_ic_i$.

Join $n$ full adders in a chain and you get a **ripple-carry adder**. If one stage takes $\Delta t$, the last carry $c_{n-1}$ is ready after $(n-1)\Delta t$ and the complete sum after $n\Delta t$. Circuits are in [[cse223/adders-subtractors|Adders and subtractors]].

## Negative numbers {#negative} | 19–21, 27–28
The leftmost bit is the sign: 0 for positive, 1 for negative. There are three ways to write the rest.

| 4 bits | Sign and magnitude | 1’s complement | 2’s complement |
|---|---|---|---|
| 0111 | +7 | +7 | +7 |
| 0110 | +6 | +6 | +6 |
| 0001 | +1 | +1 | +1 |
| 0000 | +0 | +0 | +0 |
| 1000 | −0 | −7 | **−8** |
| 1111 | −7 | −0 | **−1** |

Only 2’s complement has a single zero, which is why computers use it.

```flow
Write the positive number in binary with all its bits
Flip every bit
Add 1
```

:::ex −9 in 8 bits
9 = 00001001 → flip: 11110110 → add 1: **11110111**
:::

:::more Practice from the slides (8-bit words)
1. 11001011 in 1’s complement → flip: 00110100 = 52, so **−52**
2. 11001011 in 2’s complement → flip and add 1: 00110101 = 53, so **−53**
3. 67 in 2’s complement → **01000011**
4. −128 in 2’s complement → **10000000**
5. 67 + (−128) → 01000011 + 10000000 = 11000011 = **−61**, correct
6. 67 − (−128) should be 195. In 8 bits, −(−128) is again 10000000, so the result is 11000011 = **−61**. That is wrong because 195 is larger than +127, the biggest 8-bit value. This is **overflow**.
:::

## Floating point {#floating} | 22
Numbers with fractions, or very large numbers, are stored in three parts:

$$ \langle\text{sign}\rangle\;0.\text{mantissa}\times2^{\text{exponent}} $$

```fig boxes
alt Floating point layout: sign, exponent, mantissa
s "Sign" 0 0 70 40 acc
e "Exponent" 70 0 140 40 soft
m "Mantissa" 210 0 260 40
```

## Characters {#characters} | 23–25, Week 1 slide 7
| Code | Bits | Symbols |
|---|---|---|
| ASCII | 7 | 128 |
| Extended ASCII | 8 | 256 |
| EBCDIC | 8 | 256 (used by IBM mainframes) |
| Unicode | 16 | 65,536 |
| ISO | 32 | 4,294,967,296 |

| Character | ASCII | Character | ASCII |
|---|---|---|---|
| 0 | 00110000 | A | 01000001 |
| 1 | 00110001 | B | 01000010 |
| 8 | 00111000 | Z | 01011010 |
| 9 | 00111001 | a | 01100001 |

Useful patterns: the last four bits of a digit are the digit itself, and a small letter is the capital letter + 32.

## Images, audio and video {#media} | Week 1, slide 7
- **Images** are divided into a grid of pixels. Each pixel gets a bit pattern for its colour.
- **Audio** is continuous. It is sent as an analog signal, or turned into a digital one ([[pcm-and-transmission#pcm|PCM]]).
- **Video** is a moving picture, sent as an analog or a digital signal.

## Other codes {#codes} | 28
- **BCD:** 0011 1001 0101 = **395**
- **Excess-k:** store the value plus k. Excess-3 stores 5 as 1000.
- **Gray code:** neighbours differ in one bit: 00, 01, 11, 10.
- **Parity:** 101001010100 has five 1s, so its **even** parity bit is **1**. 010100010111 has six 1s, so its **odd** parity bit is **1**.
