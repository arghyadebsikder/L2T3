---
title: Latches
short: Latches
desc: Combinational against sequential circuits, SR latches with NOR and NAND, the gated latch and the D latch
lead: Until now, outputs depended only on the inputs at this moment. Connect an output back to an input and the circuit starts to remember.
keys: sequential memory feedback set reset hold invalid enable level triggered nor nand
---
## Combinational or sequential {#sequential} | Combinational and sequential note
```fig boxes cap="A sequential circuit is a combinational circuit plus memory. The stored state comes back as an extra input."
size 520 172
i "inputs" 0 30 70 30 none
a "Combinational|logic" 140 12 180 66
o "outputs" 420 30 80 30 none
m "Memory|flip-flops or latches" 140 116 180 50 acc
i -> a
a -> o
a -> m : next state | off=60
m -> a : stored state | off=-60
```

| | Combinational | Sequential |
|---|---|---|
| Output depends on | the inputs now | the inputs now **and** the stored state |
| Memory | no | yes |
| Feedback path | no | yes |
| Clock | not needed | usually needed |
| Examples | adder, decoder, MUX, encoder | latch, flip-flop, counter, register |

**Three classes of combinational circuit**

- **Arithmetic and logical:** adders, subtractors, comparators, PLDs.
- **Data transmission:** multiplexers, demultiplexers, encoders, decoders.
- **Code converters:** binary, BCD, 7-segment.

**Two classes of sequential circuit**

| | Asynchronous | Synchronous |
|---|---|---|
| Clock | no common clock | one clock for all memory parts |
| When it changes | as soon as an input changes | only at the clock edge |
| Speed | can be faster | limited by the clock |
| Behaviour | uncertain, depends on gate delays | predictable |
| Design | hard | easier |

## SR latch with NOR gates {#nor} | SR latch note · Flip-flops 2
Two NOR gates, each fed by the other’s output. **S** means set (make $Q=1$). **R** means reset (make $Q=0$). Tap S on and off, then R on and off. Q keeps its value after you let go.

```circuit
in R S
Q = NOR R Qn @ 1 2
Qn = NOR Q S @ 1 14
start Q=0 Qn=1
out Q Qn
say RS : Not allowed: both outputs are 0
say S : Set: Q becomes 1
say R : Reset: Q becomes 0
say 1 : Hold: Q keeps its last value
trace Q Qn : S=1 10 | S=0 10 | R=1 01 | R=0 01 | S=1 R=1 00
gap 6 2
```

| S | R | Q | Q′ | State |
|---|---|---|---|---|
| 0 | 0 | Q | Q′ | hold (no change) |
| 0 | 1 | 0 | 1 | reset |
| 1 | 0 | 1 | 0 | set |
| 1 | 1 | 0 | 0 | **not allowed** |

**Why it remembers.** A NOR gate gives 0 if any input is 1. After a set, $Q=1$ forces the lower gate to 0, and that 0 keeps $Q=1$. The loop holds itself.

**Why 11 is not allowed.** Both outputs become 0, so $Q$ and $Q'$ are no longer opposites. If S and R then drop to 0 together, nobody can say which gate wins.

## SR latch with NAND gates {#nand} | SR latch note · Flip-flops 3
Same idea, but the inputs are **active-LOW**: a 0 does the work. So they are written $S'$ and $R'$, and both rest at 1.

```circuit
in Sn=1 Rn=1
Q = NAND Sn Qn @ 1 2
Qn = NAND Q Rn @ 1 14
name Sn "S′"
name Rn "R′"
start Q=0 Qn=1
out Q Qn
say Sn'Rn' : Not allowed: both outputs are 1
say Sn' : Set: Q becomes 1
say Rn' : Reset: Q becomes 0
say 1 : Hold: Q keeps its last value
trace Q Qn : Sn=0 10 | Sn=1 10 | Rn=0 01 | Rn=1 01 | Sn=0 Rn=0 11
gap 6 2
```

| S′ | R′ | Q | Q′ | State |
|---|---|---|---|---|
| 1 | 1 | Q | Q′ | hold |
| 0 | 1 | 1 | 0 | set |
| 1 | 0 | 0 | 1 | reset |
| 0 | 0 | 1 | 1 | **not allowed** |

:::fix
The flip-flop note (page 3) labels the NAND inputs S and R, and then calls $S=1,R=0$ “SET” although it gives $Q=0$. Those names are swapped. In a NAND latch a **0 on the set input** gives $Q=1$, which is why the inputs should be called $S'$ and $R'$. The truth table itself is right.
:::

| | NOR latch | NAND latch |
|---|---|---|
| Works on | 1 (active-HIGH) | 0 (active-LOW) |
| Resting inputs | 00 | 11 |
| Not allowed | 11, both outputs 0 | 00, both outputs 1 |

## Gated SR latch {#gated} | SR flip-flop note · Flip-flops 4
Add two AND gates in front. While the clock (or enable) is 0, both AND outputs are 0, so the latch holds. While it is 1, S and R pass through.

```circuit
in S@3=1 CLK@13 R@23
a = AND S CLK @ 1 2
b = AND CLK R @ 1 20
Q = NOR b Qn @ 2 4
Qn = NOR Q a @ 2 18
start Q=0 Qn=1
out Q Qn
say CLK' : CLK = 0: closed. Q holds, whatever S and R do
say SR : Not allowed
say S : Open: set
say R : Open: reset
say 1 : Open, but S = R = 0: hold
trace Q Qn : S=0 R=1 01 | CLK=1 01 | S=1 R=0 10 | CLK=0 10 | S=0 R=1 10
gap 6 2
```

| CLK | S | R | Next Q |
|---|---|---|---|
| 0 | X | X | hold |
| 1 | 0 | 0 | hold |
| 1 | 0 | 1 | 0 (reset) |
| 1 | 1 | 0 | 1 (set) |
| 1 | 1 | 1 | not allowed |

This circuit is **level triggered**: it listens the whole time CLK is 1.

## D latch {#d-latch} | Lecture 22 · 23
Drive R with the opposite of S. Now S = R = 1 can never happen, and there is only one data input, **D**.

```circuit
in D@3=1 EN@13
n = NOT D @ 1 21
a = AND D EN @ 2 2
b = AND EN n @ 2 20
Q = NOR b Qn @ 3 4
Qn = NOR Q a @ 3 18
start Q=0 Qn=1
out Q Qn
say EN' : EN = 0: closed. Q holds
say 1 : EN = 1: open. Q follows D
trace Q Qn : EN=1 10 | D=0 01 | D=1 10 | EN=0 10 | D=0 10
label n "D′"
gap 6 2
```

| EN | D | Q |
|---|---|---|
| 0 | X | hold |
| 1 | 0 | 0 |
| 1 | 1 | 1 |

Because Q follows D while EN = 1, the D latch is called **transparent**.

## Reading a latch waveform {#waveform} | Practice
Rule for a level-triggered latch: **look at the inputs the whole time EN is 1.** While EN is 0, draw a flat line.

```clock
EN 0 ^1 v3.4 ^5 v7.4
D 0 ^.5 v1.7 ^2.5 v4.1 ^5.8 v6.6 ^7.9 v8.6
Q = D D EN
end 9
cap D latch. Q copies every change of D while EN = 1, and ignores D while EN = 0.
```

:::bn
Latch-এর আসল কথা হলো **feedback**। দুইটা gate একে অন্যের output ধরে রাখে, তাই input সরিয়ে নিলেও Q আগের মানেই থাকে। এটাকেই memory বলে।

NOR latch-এ **1** দিলে কাজ হয়, NAND latch-এ **0** দিলে কাজ হয়। এই একটা কথা মনে রাখলে দুই table-ই নিজে লিখতে পারবে।

S = R = 1 (NOR) দিলে Q আর Q′ দুটোই 0 হয়ে যায়, কিন্তু এরা সবসময় উল্টো থাকার কথা। তাই এই অবস্থা **invalid**।
:::
