---
title: CRC and checksum
short: CRC checksum
desc: Modulo-2 division for the sender and the receiver, polynomials, standard generators, and the checksum with wrapping
lead: Two stronger ways to catch errors. CRC divides the bits, the checksum adds the numbers. In both, the receiver must end with zero.
keys: cyclic redundancy check divisor remainder syndrome modulo 2 xor generator polynomial crc-32 wrapped sum complement one's complement
---
## The idea of CRC {#crc} | Week 10 · 22–24
**Cyclic redundancy check:** the sender adds a few bits so that the whole codeword is **exactly divisible** by a number both sides know, the **divisor**. The receiver divides again.

```fig boxes
size 620 190
t1 "Sender" 0 0 120 24 none
a "data + zeros|n − 1 zeros" 0 30 130 48
b "÷ divisor|n bits" 0 120 130 48 soft
c "data + CRC" 240 74 130 48 acc
d "÷ divisor|the same n bits" 470 30 140 48 soft
e "remainder 0: accept|not 0: reject" 440 124 180 44 none
t2 "Receiver" 480 0 120 24 none
a -> b
b -> c : CRC | side
c -> d | side
d -> e
```

- If the divisor has $n$ bits, append $n-1$ zeros to the data.
- The **remainder** ($n-1$ bits) is the CRC. It replaces the zeros.
- At the receiver the remainder is called the **syndrome**. All 0 means accept.

## Modulo-2 division {#division} | Week 10 · 25–26
Rules: **subtract with XOR** (no carry, no borrow). If the leftmost bit is 1, use the divisor. If it is 0, use zeros.

**Sender: data 1001, divisor 1011**

```fig crc n=1001 g=1011 zeros=3 cap="CRC = 110, so the codeword is 1001110"
```

**Receiver, two cases**

:::cols 2
:::div
Nothing damaged:

```fig crc n=1001110 g=1011 cap="Syndrome 000: accept 1001"
```
:::
:::div
One bit damaged (1000110):

```fig crc n=1000110 g=1011 cap="Syndrome 011: reject"
```
:::
:::

**All 16 codewords of the C(7,4) code with divisor 1011**

| Data | Codeword | Data | Codeword | Data | Codeword | Data | Codeword |
|---|---|---|---|---|---|---|---|
| 0000 | 0000**000** | 0100 | 0100**111** | 1000 | 1000**101** | 1100 | 1100**010** |
| 0001 | 0001**011** | 0101 | 0101**100** | 1001 | 1001**110** | 1101 | 1101**001** |
| 0010 | 0010**110** | 0110 | 0110**001** | 1010 | 1010**011** | 1110 | 1110**100** |
| 0011 | 0011**101** | 0111 | 0111**010** | 1011 | 1011**000** | 1111 | 1111**111** |

## CRC calculator {#calculator} | Practice
Type your question. Press **Receiver** to check the codeword, then change a bit.

```sim crcs
```

Exam questions: [[solved-fall-26#3a|Fall 26 Q3(a)]] and [[solved-spring-26#3a|Spring 26 Q3(a)]].

:::more Quiz 3 Q5 solved: data 1010, divisor 1011
**(a)** 1010000 ÷ 1011 gives remainder **011**. Codeword = 1010**011**.

```fig crc n=1010 g=1011 zeros=3
```

**(b)** 1010011 ÷ 1011 gives **000**, so no error is detected.

**(c)** Received 1010010: the remainder is **001**, not zero. An error occurred.

```fig crc n=1010010 g=1011
```
:::

## Polynomials {#polynomial} | Week 11 · 2–4
A bit pattern can be written as a polynomial. The **power** is the position of the bit (counted from 0 at the right) and the **coefficient** is the bit.

$$ 1000011 \rightarrow x^6+x+1 \qquad 1011 \rightarrow x^3+x+1 $$

The same division, 1001 by 1011, in polynomials:

| Step | Bits | Polynomial |
|---|---|---|
| Data | 1001 | $x^3+1$ |
| Shift by 3 (append 000) | 1001000 | $x^6+x^3$ |
| Divisor | 1011 | $x^3+x+1$ |
| Remainder | 110 | $x^2+x$ |
| Codeword | 1001110 | $x^6+x^3+x^2+x$ |

**Standard divisors (generators)**

| Name | Polynomial | Used in |
|---|---|---|
| CRC-8 | $x^8+x^2+x+1$ | ATM header |
| CRC-10 | $x^{10}+x^9+x^5+x^4+x^2+1$ | ATM AAL |
| CRC-16 | $x^{16}+x^{12}+x^5+1$ | HDLC |
| CRC-32 | $x^{32}+x^{26}+x^{23}+x^{22}+x^{16}+x^{12}+x^{11}+x^{10}+x^8+x^7+x^5+x^4+x^2+x+1$ | LANs |

## Checksum {#checksum} | Week 11 · 5–11
**Used in** the Internet at the network and transport layers, not at the data link layer.

**Simple idea.** To send (7, 11, 12, 0, 6), also send the sum 36. Better: send the **negative** (complement) of the sum, so that the receiver’s total is 0.

But 36 does not fit in 4 bits. So use **one’s complement**: cut the sum into 4-bit parts and add the extra part back. This is **wrapping**.

| Sender | Receiver |
|---|---|
| 1. Divide the message into $m$-bit words | 1. Take the message and the checksum |
| 2. Set the checksum word to 0 | 2. Divide into $m$-bit words |
| 3. Add all words, wrap the extra bits | 3. Add all words, wrap the extra bits |
| 4. Complement the sum: this is the checksum | 4. Complement the sum |
| 5. Send it with the data | 5. If it is 0, accept. Otherwise reject |

:::cols 2
:::ex Sender: 7, 11, 12, 0, 6
Sum = 36 = 10 0100
Wrap: 0100 + 10 = 0110 = 6
Complement of 0110 = **1001 = 9**
Send 7, 11, 12, 0, 6, **9**
:::
:::ex Receiver
Sum = 36 + 9 = 45 = 10 1101
Wrap: 1101 + 10 = 1111 = 15
Complement = **0000**
Accepted
:::
:::

:::fix
In the yellow boxes of slide 9 the last lines are misprinted. For the sender the complement of 0110 is **1001** (= 9), not 1000. For the receiver the wrapped sum of 45 is **1111** (= 15) and its complement is **0000**. The decimal numbers beside them are right.
:::

A quick way: for 4-bit words, checksum $=15-\text{wrapped sum}$. For $m$ bits it is $(2^m-1)-\text{wrapped sum}$.

```sim cksum
```

:::more Quiz 4 Q1 solved: 6, 8, 11, 4, 7
**(a)** $6+8+11+4+7=36=100100_2$.

**(b)** Wrap: $10+0100=0110=6$. Checksum = complement of 0110 = **1001 = 9**.

**(c)** Receiver: $36+9=45=101101_2$. Wrap: $10+1101=1111$. Complement 0000 → **accept**.

**(d)** 11 becomes 10: $6+8+10+4+7+9=44=101100_2$. Wrap: $10+1100=1110$. Complement = 0001, not 0 → **the error is detected**.
:::

Exam questions: [[solved-fall-26#3b|Fall 26 Q3(b)]] and [[solved-fall-25#3b|Fall 25 Q3(b)]].

## Which one? {#compare} | Week 10–11
| | Parity | Checksum | CRC |
|---|---|---|---|
| Operation | count the 1s | add words, one’s complement | divide with XOR |
| Extra bits | 1 | one word (often 16) | $n-1$ (8, 16 or 32) |
| Burst errors | weak | medium | very strong |
| Done in | hardware | software | hardware (shift registers) |
| Layer | character level | network, transport | data link |

:::bn
CRC ভাগ করার সময় শুধু দুইটা নিয়ম: বাম পাশের bit **1** হলে divisor বসাও, **0** হলে 0000 বসাও। তারপর XOR করো: একই হলে 0, আলাদা হলে 1। কোনো হাতে রাখা বা ধার নেওয়া নেই।

কয়টা শূন্য বসাতে হবে? Divisor-এর চেয়ে **একটা কম**। Remainder-ও ঠিক ততগুলো bit-এর হবে, সামনে 0 থাকলেও লিখতে হবে (যেমন 010, শুধু 10 না)।

Checksum-এ ভুল হয় wrap করতে। যোগফল word-এর চেয়ে বড় হলে বাড়তি অংশটা কেটে নিয়ে আবার যোগ করো, তারপর সব bit উল্টে দাও।
:::
