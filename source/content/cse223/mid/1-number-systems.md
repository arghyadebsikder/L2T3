---
title: Number systems and conversions
short: Number systems
desc: Bases, binary arithmetic, conversions, complements, BCD and parity
lead: How computers write numbers, how to move a number from one base to another, and how to subtract by adding.
---
## Digital systems | 3–6
A **digital system** handles information in separate steps (discrete elements) such as {1, 2, 3, …} or {A, B, C, …}. Computers, digital cameras, calculators, digital TV and telephone exchanges all work this way.

An **analog** quantity changes smoothly and can take any value in a range. A **digital** signal can only take fixed values, which makes it easier to store and copy accurately.

```fig signals
```

Almost all digital hardware uses **two** values. A range of voltages counts as 1 and another range counts as 0. The gap between them is never used as a value, so a little noise cannot turn a 0 into a 1.

:::cols
```fig levels
```
:::div
| | Binary 0 | Binary 1 |
|---|---|---|
| Digit | 0 | 1 |
| Logic | False | True |
| Level | Low (L) | High (H) |
| Switch | Off | On |
:::
:::

A **digital waveform** is a train of pulses. The first edge of a pulse is its *leading* edge, the second is its *trailing* edge.

```fig pulse
```

## Positional number systems | 7–8
In every system we use, the value of a digit depends on its place.

- The **base** (radix) $B$ is how many different digits exist. The largest digit is $B-1$.
- The place just left of the point is position 0. Places to the right are −1, −2, …
- **Weight** of a place = $B^{\text{position}}$.

$$ (d_2d_1d_0.d_{-1}d_{-2})_B = d_2B^2+d_1B^1+d_0B^0+d_{-1}B^{-1}+d_{-2}B^{-2} $$

For $(512.74)_{10}$: $5\times100+1\times10+2\times1+7\times0.1+4\times0.01 = 512.74$.

| System | Base | Digits | Bits per digit | Example |
|---|---|---|---|---|
| Decimal | 10 | 0–9 | – | (512.74)₁₀ |
| Binary | 2 | 0, 1 | 1 | (101.01)₂ |
| Octal | 8 | 0–7 | 3 | (512.74)₈ |
| Hexadecimal | 16 | 0–9, A–F | 4 | (1E5.7A)₁₆ |

In hex, A = 10, B = 11, C = 12, D = 13, E = 14, F = 15. Four bits make a **nibble**, eight bits make a **byte**.

## Reading a number in any base {#to-decimal} | 9–13, 18
To get the decimal value, multiply each digit by its weight and add.

:::ex Binary, octal and hex to decimal
$$ 10101_2 = 16+0+4+0+1 = 21 $$
$$ 110.101_2 = 4+2+0+0.5+0+0.125 = 6.625 $$
$$ 2057_8 = 2\times8^3+0\times8^2+5\times8^1+7\times8^0 = 1024+40+7 = 1071 $$
$$ 127.54_8 = 64+16+7+\tfrac58+\tfrac4{64} = 87.6875 $$
$$ \text{1AF}_{16} = 1\times256+10\times16+15\times1 = 431 $$
$$ \text{1E5.7A}_{16} = 256+224+5+\tfrac7{16}+\tfrac{10}{256} = 485.4765625 $$
:::

Keep the powers of two and the first sixteen numbers at your fingertips.

| n | 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 2ⁿ | 1 | 2 | 4 | 8 | 16 | 32 | 64 | 128 | 256 | 512 | 1024 | 2048 | 4096 |

$2^{10}$ is a Kilo (1024), $2^{20}$ a Mega, $2^{30}$ a Giga and $2^{40}$ a Tera.

| Decimal | Binary | Octal | Hex | Decimal | Binary | Octal | Hex |
|---|---|---|---|---|---|---|---|
| 0 | 0000 | 0 | 0 | 8 | 1000 | 10 | 8 |
| 1 | 0001 | 1 | 1 | 9 | 1001 | 11 | 9 |
| 2 | 0010 | 2 | 2 | 10 | 1010 | 12 | A |
| 3 | 0011 | 3 | 3 | 11 | 1011 | 13 | B |
| 4 | 0100 | 4 | 4 | 12 | 1100 | 14 | C |
| 5 | 0101 | 5 | 5 | 13 | 1101 | 15 | D |
| 6 | 0110 | 6 | 6 | 14 | 1110 | 16 | E |
| 7 | 0111 | 7 | 7 | 15 | 1111 | 17 | F |

## Binary arithmetic | 14–16
**Rule for any base:** if a column adds up to the base or more, subtract the base, write what is left and carry 1.

:::cols
:::ex Add
0+0 = 0, 0+1 = 1, 1+1 = 0 carry 1
```text
carry 1 1 1 1 1 1
        1 1 1 1 0 1   = 61
      +   1 0 1 1 1   = 23
      -------------
      1 0 1 0 1 0 0   = 84
```
:::
:::ex Subtract
0−1 = 1 borrow 1. A borrow adds the base (2).
```text
  1 0 0 1 1 0 1   = 77
−     1 0 1 1 1   = 23
  -------------
  0 1 1 0 1 1 0   = 54
```
:::
:::ex Multiply
Each multiplier bit gives 0 or a copy, shifted one place.
```text
        1 0 1 1 1   = 23
      ×   1 0 1 0   = 10
      -----------
        0 0 0 0 0
      1 0 1 1 1
    0 0 0 0 0
  1 0 1 1 1
  ---------------
  1 1 1 0 0 1 1 0   = 230
```
:::
:::

## Converting between bases {#conversion} | 17–23
| You want | Do this |
|---|---|
| Any base → decimal | Add digit × weight |
| Decimal whole part → base B | Divide by B again and again, collect the **remainders**, read them bottom to top |
| Decimal fraction → base B | Multiply by B again and again, collect the **whole parts**, read them top to bottom |
| Base A → base B | Go through decimal: A → 10 → B |
| Binary ↔ octal, binary ↔ hex | Group bits in 3s or 4s |

:::cols
:::ex 13₁₀ to binary
13 ÷ 2 = 6 remainder **1**
6 ÷ 2 = 3 remainder **0**
3 ÷ 2 = 1 remainder **1**
1 ÷ 2 = 0 remainder **1**

Bottom to top: **1101₂**
:::
:::ex 0.6875₁₀ to binary
0.6875 × 2 = **1**.375
0.375 × 2 = **0**.75
0.75 × 2 = **1**.5
0.5 × 2 = **1**.0

Top to bottom: **0.1011₂**
:::
:::ex 545₆ to base 4
5×36 + 4×6 + 5 = **209**
209 ÷ 4 = 52 r **1**
52 ÷ 4 = 13 r **0**
13 ÷ 4 = 3 r **1**
3 ÷ 4 = 0 r **3**

So 545₆ = **3101₄**
:::
:::

More from the slides: 175₁₀ = 257₈, 952₁₀ = 1670₈, 7562₁₀ = 1D8A₁₆, 35631₁₀ = 8B2F₁₆, 0.625₁₀ = 0.101₂ and 0.3125₁₀ = 0.24₈. Type any of them below to see every step.

```sim num v=545 from=6 to=4
```

:::more Practice: convert 39₁₀ to binary
39 = 32 + 4 + 2 + 1, so 39₁₀ = **100111₂**.
:::

## Shortcuts between binary, octal and hex {#shortcuts} | 24–25
Because $8=2^3$ and $16=2^4$, one octal digit is exactly 3 bits and one hex digit is exactly 4 bits. Start grouping **at the binary point** and move outwards. Fill the outer groups with zeros.

:::cols
:::ex Binary → octal
`1101010₂`
001 | 101 | 010
= **152₈**

`10110.01₂`
010 | 110 . 010
= **26.2₈**
:::
:::ex Binary → hex
`111101₂`
0011 | 1101
= **3D₁₆**

`10110.01₂`
0001 | 0110 . 0100
= **16.4₁₆**
:::
:::ex Back to binary
562₈ = 101 110 010
= **101110010₂**

2AB₁₆ = 0010 1010 1011
= **1010101011₂**
:::
:::

For octal ↔ hex, go through binary: 26.2₈ = 010 110 . 010₂ = 0001 0110 . 0100₂ = 16.4₁₆.

## Complements | 26–27
A complement is another way to write a number so that subtraction becomes addition. For an $n$-digit number $N$ in base $r$:

:::def Two kinds
**(r−1)’s complement** (diminished radix): $(r^n-1)-N$. Subtract every digit from the largest digit.

**r’s complement** (radix): $r^n-N$, which is the (r−1)’s complement **+ 1**. For $N=0$ it is 0.
:::

| Number | (r−1)’s complement | r’s complement |
|---|---|---|
| 546700 in base 10 | 9’s: 453299 | 10’s: 453300 |
| 1011000 in base 2 | 1’s: 0100111 | 2’s: 0101000 |
| 2453 in base 6 | 5’s: 3102 | 6’s: 3103 |
| 526 in base 8 | 7’s: 251 | 8’s: 252 |

In binary the 1’s complement simply flips every bit. There are two ways to get the 2’s complement of `10110000`:

- **Flip and add 1:** 01001111 + 1 = 01010000.
- **Copy from the right:** keep everything up to and including the first 1 from the right, then flip the rest: 1011**0000** → 0101**0000**.

:::tip Keep the number of digits
Write the number with all its digits, including leading zeros, before you take a complement. A question about base 6 needs the 5’s complement (each digit from 5) and the 6’s complement.
:::

## Subtracting with complements {#subtraction} | 28–30
To find $M-N$ for two $n$-digit numbers, add $M$ to the r’s complement of $N$.

```flow
Write both numbers with the same number of digits
Add M and the r’s complement of N
**End carry?** Throw it away. The result is positive.
**No end carry?** The result is negative: take the r’s complement of the sum and put a minus sign in front.
```

:::cols
:::ex 72532 − 3250
10’s complement of 03250 is 96750.
72532 + 96750 = **1**69282
There is an end carry, so drop it.
Answer: **69282**
:::
:::ex 3250 − 72532
10’s complement of 72532 is 27468.
03250 + 27468 = 30718
No end carry. 10’s complement of 30718 is 69282.
Answer: **−69282**
:::
:::ex 1010100 − 1000011
2’s complement of 1000011 is 0111101.
1010100 + 0111101 = **1**0010001
Drop the carry: **0010001** (84 − 67 = 17)
:::
:::

```sim comp m=72532 n=3250 base=10
```

## BCD and other codes {#bcd} | 31–34
In **BCD** (binary-coded decimal) each decimal digit gets its own 4 bits. Only 0000 to 1001 are used. The six codes 1010 to 1111 mean nothing.

$396_{10}$ = 0011 1001 0110 in BCD. Note that 185₁₀ is 0001 1000 0101 in BCD but 10111001 in plain binary: they match only for 0–9.

**BCD addition:** add each digit as ordinary binary. If the result is above 1001 or there is a carry out, **add 0110 (6)** and pass the carry on.

:::ex 184 + 576 = 760
| | Hundreds | Tens | Units |
|---|---|---|---|
| 184 | 0001 | 1000 | 0100 |
| 576 | 0101 | 0111 | 0110 |
| Sum with carry in | 0111 | 1 0000 | 1010 |
| Add 6? | no | + 0110 | + 0110 |
| Result | **0111** | **0110** | **0000** |
:::

Signed decimals use the 10’s complement in the same way: (+375) + (−240) becomes 0 375 + 9 760 = 0 135, so the answer is +135 (the final carry is dropped).

| Digit | BCD 8421 | 2421 | Excess-3 | 8, 4, −2, −1 |
|---|---|---|---|---|
| 0 | 0000 | 0000 | 0011 | 0000 |
| 1 | 0001 | 0001 | 0100 | 0111 |
| 2 | 0010 | 0010 | 0101 | 0110 |
| 3 | 0011 | 0011 | 0110 | 0101 |
| 4 | 0100 | 0100 | 0111 | 0100 |
| 5 | 0101 | 1011 | 1000 | 1011 |
| 6 | 0110 | 1100 | 1001 | 1010 |
| 7 | 0111 | 1101 | 1010 | 1001 |
| 8 | 1000 | 1110 | 1011 | 1000 |
| 9 | 1001 | 1111 | 1100 | 1111 |

## Parity bit {#parity} | 35
A **parity bit** is one extra bit added to the data so the receiver can notice a single wrong bit.

- **Even parity:** choose the bit so the total number of 1s is even. 1000001 has two 1s → parity 0.
- **Odd parity:** choose the bit so the total number of 1s is odd. 10011101 has five 1s → parity 0.

```sim parity
```

:::tip In the exam
Conversion with full steps is asked every time: [[solved-fall-26#1a|Fall 26 Q1(a)]], [[solved-spring-26#1a|Spring 26 Q1(a)]] and [[solved-fall-25#1a|Fall 25 Q1(a)]].
:::
