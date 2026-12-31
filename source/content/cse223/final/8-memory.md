---
title: Memory: SRAM and ROM
short: Memory
desc: From flip-flop to memory, SRAM against DRAM, the 6T cell with read and write steps, ROM types and the inside of a 32×8 ROM
lead: A flip-flop stores one bit. A register stores one word. A memory is many registers, plus a decoder that opens exactly one of them.
keys: ram sram dram 6t 4t word line bit line sense amplifier precharge rom mrom prom eprom eeprom crosspoint decoder volatile
---
## From flip-flop to memory {#from-ff} | 2–5
```flow
**Flip-flop:** 1 bit
**Register:** $n$ flip-flops, so $n$ bits (one word)
**Memory unit:** a collection of registers, with circuits that move data in and out
```

**RAM** (random access memory) is the computer’s short-term memory. It holds the programs and data in use now. When you open a file, it is copied from the disk into RAM, because RAM is much faster.

$$ \text{A memory of } 2^k \text{ words needs } k \text{ address lines} $$

## SRAM and DRAM {#sram-dram} | 6, 23
| | SRAM (static) | DRAM (dynamic) |
|---|---|---|
| Stores the bit in | a loop of transistors (a latch) | the charge of a capacitor |
| Refresh | not needed | needed every few milliseconds |
| Transistors per bit | 6 (or 4) | 1, plus a capacitor |
| Speed | faster | slower |
| Capacity on a chip | smaller | larger |
| Cost per bit | higher | lower |
| Used for | cache | main memory |

Both are **volatile**: the data is lost when the power goes off.

**Advantages of SRAM:** low power, fast access, good for cache.
**Disadvantages of SRAM:** less capacity, costs more, more complex design.

## The 6T SRAM cell {#six-t} | 7–12
Six transistors store one bit. **Four** of them (M1 to M4) make two inverters in a loop. The other **two** (M5, M6) are switches called **pass transistors**.

```fig sram
```

- **Word line (WL):** turns both pass transistors on. It selects the row.
- **Bit lines (BL and BL′):** carry the bit and its opposite. Two lines make reading and writing faster.
- **The loop:** if $Q=1$, the upper inverter gives $Q'=0$, and the lower inverter turns that 0 back into 1. The bit keeps going round, so no refresh is needed.

Tap **Read** or **Write** and then **Next step**.

**4T cell.** The two p-MOS transistors are replaced by high-value resistors.

| | 6T | 4T |
|---|---|---|
| Transistors for one bit | 6 | 4 (smaller cell) |
| Power | low | current always flows through the resistors |

:::fix
Slide 12 says the 4T cell reduces “the required number of **bits**” to store 1 bit. It means the number of **transistors**.
:::

## Reading and writing {#read-write} | 13–22
| | Read | Write |
|---|---|---|
| 1 | Precharge BL and BL′ to the same voltage (1 V) | Put the new bit on BL and its opposite on BL′ |
| 2 | WL = 1: pass transistors on | WL = 1: pass transistors on |
| 3 | The cell pulls one line up (1.1 V) and the other down (0.9 V) | The bit lines force the inverters to the new state |
| 4 | The **sense amplifier** compares the lines and gives 0 or 1 | WL = 0: the loop holds the new bit |

The amplifier does not wait for a full 2 V or 0 V. A small difference is enough, so reading is fast.

## ROM and its types {#rom} | 24–26
**ROM** (read only memory) can be read but not written in normal use. It is **non-volatile**: the data stays when the power is off. It holds the start-up program (firmware).

| Type | Full name | How it is written | Can it be changed? |
|---|---|---|---|
| MROM | masked ROM | by the factory, with a mask | no |
| PROM | programmable ROM | by the user, once, by blowing fuses | no |
| EPROM | erasable PROM | electrically | yes, erased with ultraviolet light |
| EEPROM | electrically erasable PROM | electrically | yes, erased electrically |

**Features:** non-volatile, cheaper than RAM, read only, easy to test, reliable, needs no refresh.

## Inside a 32 × 8 ROM {#rom-inside} | 27–31
A ROM is a **decoder followed by OR gates**.

- 32 words need $\log_2 32=5$ address lines, so a **5-to-32 decoder**.
- 8 bits in each word need **8 OR gates**, each with 32 inputs.
- Every decoder line crosses every OR line: $32\times8=\mathbf{256}$ crosspoints.
- A connection **×** at a crosspoint stores **1**. No connection stores **0**.

```fig rom32 cap="Tap a row. The decoder switches on that one line, and every × on it sends a 1 down to its OR gate. Row 4 holds 00100011."
```

$$ \text{size of a ROM}=2^{\text{inputs}}\times\text{outputs} $$

A ROM also builds any truth table: the inputs are the address and the outputs are the stored word. That idea continues in [[programmable-logic#prom|PROM]].

## RAM or ROM {#ram-rom} | 32–34
| | RAM | ROM |
|---|---|---|
| Storage | temporary | permanent |
| Power off | data is lost (volatile) | data stays (non-volatile) |
| Access | read and write | read only |
| Speed | high | lower than RAM |
| Cost | more expensive | cheaper |
| Holds | programs and data in use | start-up program, firmware |
| Used as | main memory, cache | firmware in microcontrollers |
| Types | SRAM, DRAM | MROM, PROM, EPROM, EEPROM |

:::fix
Slide 33 gives “RAM in MBs, ROM in GBs”. In real computers it is the other way round: RAM is measured in GB, while a ROM chip holds only a few MB. (Disks and SSDs hold hundreds of GB, but they are storage, not ROM.)
:::

:::bn
SRAM-এর একটা cell হলো আসলে একটা latch: দুইটা inverter একে অন্যকে ধরে রাখে। M5 আর M6 হলো দরজা, আর **WL** সেই দরজার চাবি।

**Read** করার সময় cell নিজে bit line দুটোকে সামান্য উপরে-নিচে টানে, sense amplifier সেই ছোট পার্থক্যটা ধরে ফেলে। **Write** করার সময় উল্টো: bit line জোর করে cell-এর মান বদলে দেয়।

32 × 8 ROM মানে 32টা word, প্রতিটা 8 bit। তাই 5টা address line, 8টা OR gate, আর 256টা crosspoint। এই তিনটা সংখ্যা পরীক্ষায় প্রায়ই চায়।
:::
