---
title: Error detection: parity and Hamming
short: Errors
desc: Single-bit and burst errors, block coding, Hamming distance, one- and two-dimensional parity, and the Hamming code
lead: A wire never promises that a 1 arrives as a 1. So the sender adds a few extra bits, and the receiver uses them to notice that something is wrong.
keys: single bit burst redundancy dataword codeword minimum hamming distance parity 2-d parity hamming code syndrome correction even odd
---
## Types of error {#types} | Week 10 · 2–5
Interference can change the shape of a signal, so a bit may be read wrongly.

**Single-bit error:** only **1** bit of the data unit changes.

```fig bits
Sent 00000010
Received 00001010
```

**Burst error:** **2 or more** bits change.

```fig bits burst=1
Sent 0100010001000011
Received 0101110101100011
```

**Length of a burst** = from the first damaged bit to the last damaged bit, counting the good bits between them. Above it is **8 bits**, although only 4 bits are wrong.

## Redundancy {#redundancy} | Week 10 · 6–7
To detect or correct errors we send **extra (redundant) bits**. The sender adds them, the receiver checks and removes them.

| Detection | Correction |
|---|---|
| “Is there any error?” Yes or no | “How many bits, and **where**?” |
| Easier, needs few extra bits | Harder, needs more extra bits |
| If an error is found, ask for the data again | The receiver repairs the data itself |

Why correction is hard: to fix one error in 8 bits there are 8 possible places. For two errors there are $\binom82=28$.

:::fix
Slide 7 calls 28 “permutation 8 by 2”. It is a **combination**: the order of the two wrong bits does not matter. $\binom82=\frac{8\times7}{2}=28$. (The permutation would be 56.)
:::

## Block coding {#block} | Week 10 · 8–10
Divide the message into blocks of $k$ bits (**datawords**). Add $r$ redundant bits to get $n=k+r$ bits (**codewords**).

$$ 2^k \text{ valid codewords out of } 2^n \qquad \text{invalid}=2^n-2^k $$

```fig boxes cap="The receiver knows which codewords are valid"
size 620 140
a "Dataword|k bits" 0 40 100 50
g "Generator|adds r bits" 130 40 110 50 soft
c "Codeword|n = k + r" 330 40 120 50 acc
k "Checker" 490 40 120 50 soft
t "valid: extract the dataword|not valid: discard" 340 104 280 34 none
a -> g
g -> c : link
c -> k
```

**The receiver can detect an error if** it knows the list of valid codewords, and the damaged word is not on that list. If the damage happens to produce **another valid codeword**, the error stays undetected.

## Hamming distance {#distance} | Week 10 · 11–16
The **Hamming distance** $d(x,y)$ is the number of positions where two words of the same length differ. **XOR them and count the 1s.**

:::cols 2
:::ex d(000, 011)
000 ⊕ 011 = 011
two 1s → $d=\mathbf2$
:::
:::ex d(10101, 11110)
10101 ⊕ 11110 = 01011
three 1s → $d=\mathbf3$
:::
:::

If 00000 is sent and 01101 arrives, $d=3$: three bits were damaged.

The **minimum Hamming distance** $d_{min}$ is the smallest distance between any two codewords of the code.

$$ \text{to \textbf{detect} } s \text{ errors: } d_{min}=s+1 $$
$$ \text{to \textbf{correct} } t \text{ errors: } d_{min}=2t+1 $$

:::ex Example: $d_{min}=4$
Detects $s=4-1=\mathbf3$ errors.
Corrects $t=\lfloor(4-1)/2\rfloor=\mathbf1$ error.
Part of its power is wasted for correction. Correction codes should have an odd $d_{min}$: 3, 5, 7…
:::

```sim hd
```

The four words in the box are from **Quiz 3 Q2(c)**. Every pair differs in exactly 4 places, so $d_{min}=4$.

## Parity check {#parity} | Week 10 · 17–21
Add **one bit** so that the total number of 1s is **even** (even parity), or odd (odd parity).

**Sending “world” with even parity**

| Letter | ASCII | Number of 1s | Parity bit | Sent |
|---|---|---|---|---|
| w | 1110111 | 6 | 0 | 1110111**0** |
| o | 1101111 | 6 | 0 | 1101111**0** |
| r | 1110010 | 4 | 0 | 1110010**0** |
| l | 1101100 | 4 | 0 | 1101100**0** |
| d | 1100100 | 3 | 1 | 1100100**1** |

If the receiver gets 1111111**0** and 1110110**0** for w and r, it counts 7 and 5. Both are odd, so the data is damaged. It is discarded and sent again.

Simple parity has $d_{min}=2$: it finds **every odd number** of errors, but **misses an even number** (two flipped bits cancel).

## Two-dimensional parity {#parity2} | Week 10 · 17
Put the words in rows. Add a parity bit to every **row**, and then a parity bit for every **column**.

```sim par2
```

- One damaged bit makes one row **and** one column fail. They cross at the damaged bit, so it can be corrected.
- It detects any 1, 2 or 3 damaged bits. Four at the corners of a rectangle can hide.

Asked in [[solved-fall-26#3c|Fall 26 Q3(c)]] and [[solved-fall-25#3c|Fall 25 Q3(c)]].

## Hamming code {#hamming} | Asked in the exam
The slides stop at Hamming distance, but the papers ask for the **Hamming code**, which can find **and correct** one damaged bit.

**1. How many parity bits?** For $m$ data bits take the smallest $r$ with

$$ 2^r\ge m+r+1 $$

**2. Where do they go?** Number the positions 1, 2, 3, … The positions 1, 2, 4, 8 (powers of 2) are for parity. The data fills the rest.

**3. What does each one check?** Write the position numbers in binary.

| Parity | Checks the positions | Easy way to remember |
|---|---|---|
| P1 | 1, 3, 5, 7, 9, 11, … | take 1, skip 1 |
| P2 | 2, 3, 6, 7, 10, 11, … | take 2, skip 2 |
| P4 | 4–7, 12–15, … | take 4, skip 4 |
| P8 | 8–15, … | take 8, skip 8 |

Each parity bit makes its own group even.

**4. Finding the error.** The receiver repeats the checks. **Add up the numbers of the checks that fail.** The sum is the position of the wrong bit. For example, if P2 and P4 fail, position $2+4=6$ is wrong.

```sim hamm
```

:::note Which end is position 1?
Many books put position 1 at the **right** end, others at the **left**. Both work. Write the position numbers above the bits, so the examiner can follow you.
:::

Asked in [[solved-spring-26#3b|Spring 26 Q3(b)]] and [[solved-fall-25#3a|Fall 25 Q3(a)]].

:::bn
সব পদ্ধতির মূল কথা একটাই: কিছু **বাড়তি bit** পাঠাও, আর receiver হিসাব মিলিয়ে দেখুক।

**Parity** শুধু জোড়-বিজোড় গোনে, তাই একসাথে 2টা bit উল্টে গেলে ধরতে পারে না। **2-D parity** row আর column দুই দিক থেকে গোনে, তাই একটা ভুল হলে কোথায় ভুল সেটাও বলে দেয়।

**Hamming code** হলো চালাক parity: P1, P2, P4, P8 প্রত্যেকে আলাদা দলের হিসাব রাখে। যেসব দলের হিসাব মেলে না তাদের নম্বর যোগ করলেই ভুল bit-এর জায়গা পাওয়া যায়।
:::
