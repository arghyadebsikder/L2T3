---
title: PCM and transmission modes
short: PCM
desc: Sampling, quantization, encoding, delta modulation, and parallel and serial transmission
lead: How a smooth voice becomes a stream of bits, and how those bits leave the computer.
keys: pulse code modulation delta modulation nyquist sampling quantization asynchronous synchronous isochronous start bit stop bit
---
## Analog to digital {#adc} | 2
Line coding needs bits. If the data is analog, such as sound, it has to be **digitized** first. There are two techniques: **pulse code modulation (PCM)** and **delta modulation (DM)**.

## Pulse code modulation {#pcm} | 3–4
A PCM encoder has three steps.

```fig boxes cap="Sampling, then quantizing, then encoding"
alt PCM encoder: analog signal, sampling, quantizing, encoding, digital data
a "Analog|signal" 0 6 82 46
b "Sampling" 116 6 92 46 soft
c "Quantizing" 250 6 100 46 soft
d "Encoding" 392 6 92 46 soft
e "11…1100|digital data" 518 6 106 46
a -> b
b -> c
c -> d
d -> e
text 229 78 "PAM signal"
text 371 78 "quantized signal"
```

1. **Sampling:** measure the signal at regular intervals.
2. **Quantizing:** round each sample to the nearest allowed level.
3. **Encoding:** write each level as a group of bits.

:::fix Slide correction
The picture on slide 4 puts *Encoding* before *Quantizing*. The order in the text is right: sample, **quantize**, then encode.
:::

```sim pcm
```

## Sampling {#sampling} | 5–6
| Method | How it works |
|---|---|
| **Ideal** | Takes an instant pulse of the signal. Easy to draw, hard to build. |
| **Natural** | A fast switch stays on for a short time. The samples keep the shape of the signal. |
| **Flat-top** (sample and hold) | A circuit holds one value, so the top is flat. The most common method. |

Sampling is also called **pulse amplitude modulation (PAM)**. Its result is *still analog*, because the sample values can be any number.

**How often?** At least twice the highest frequency: $f_s\ge2f_{max}$. This is the Nyquist sampling rate used in the [[data-and-signals#bit-rate|voice example]].

## Quantization and encoding {#quantization} | 7
Take a signal between −20 V and +20 V and use **8 levels**. The height of one zone is

$$ \Delta=\frac{V_{max}-V_{min}}L=\frac{20-(-20)}8=5\text{ V} $$

```fig quant
```

```flow
**Normalize:** divide each sample by Δ
**Quantize:** take the middle of the zone (±0.5, ±1.5, ±2.5, ±3.5)
**Code:** number the zones 0 to 7 from bottom to top
**Encode:** write the code in $\log_28=3$ bits
```

| Sample (V) | Normalized | Quantized | Error | Code | Bits |
|---|---|---|---|---|---|
| −6.1 | −1.22 | −1.50 | −0.28 | 2 | 010 |
| 7.5 | 1.50 | 1.50 | 0 | 5 | 101 |
| 16.2 | 3.24 | 3.50 | +0.26 | 7 | 111 |
| 19.7 | 3.94 | 3.50 | −0.44 | 7 | 111 |
| 11.0 | 2.20 | 2.50 | +0.30 | 6 | 110 |
| −5.5 | −1.10 | −1.50 | −0.40 | 2 | 010 |
| −11.3 | −2.26 | −2.50 | −0.24 | 1 | 001 |
| −9.4 | −1.88 | −1.50 | +0.38 | 2 | 010 |
| −6.0 | −1.20 | −1.50 | −0.30 | 2 | 010 |

:::fix Slide correction
The first error on the slide is −0.38. It should be $-1.50-(-1.22)=\mathbf{-0.28}$.
:::

The **quantization error** is never more than half a zone. More levels make it smaller but need more bits.

## PCM bit rate {#bit-rate} | 7
$$ \text{bit rate}=f_s\times n_b $$

$f_s$ is the sampling rate and $n_b=\log_2L$ is the number of bits per sample. Voice: $8000\times8=64$ kbps.

## PCM decoder {#decoder} | 8
```fig boxes
alt PCM decoder: digital data, make and connect samples, low-pass filter, analog signal
a "Digital|data" 0 0 90 46
b "Make and|connect samples" 130 0 134 46 soft
c "Low-pass|filter" 304 0 100 46 soft
d "Analog|signal" 444 0 90 46
a -> b
b -> c
c -> d
```

The decoder turns the codes back into pulses, holds each one until the next (a *staircase*), and smooths the steps with a **low-pass filter**.

## Delta modulation {#delta} | 9–11
PCM is complex. **Delta modulation** is simpler. It does not send the value of the sample. It sends only the **change** from the last one.

- Signal above the staircase → send **1** and go up by δ
- Signal below the staircase → send **0** and go down by δ

There are no code words. The bits are sent one after another.

```sim dm
```

```fig boxes cap="Delta modulator: compare, build the staircase, delay, compare again"
alt Delta modulator with comparator, staircase maker and delay unit
a "Analog|signal" 0 0 90 46
b "Comparator" 140 0 110 46 soft
c "11…1100|digital data" 330 0 110 46
d "Delay unit" 140 96 110 40 soft
e "Staircase maker" 324 96 122 40 soft
a -> b
b -> c
c -> e
e -> d
d -> b
```

| | PCM | Delta modulation |
|---|---|---|
| Sends | The value of every sample | Only up or down |
| Bits per sample | $n_b$ | 1 |
| Circuit | Complex | Simple |

## Transmission modes {#modes} | 12–16
```fig boxes
alt Transmission modes: parallel and serial; serial splits into asynchronous, synchronous and isochronous
t "Data transmission" 150 0 170 36 acc
p "Parallel" 20 76 130 36 soft
s "Serial" 300 76 130 36 soft
a "Asynchronous" 150 152 124 36
b "Synchronous" 303 152 124 36
c "Isochronous" 456 152 124 36
t -- p : | elbow
t -- s : | elbow
s -- a : | elbow
s -- b
s -- c : | elbow
```

| | Parallel | Serial |
|---|---|---|
| How | $n$ bits at a time, on $n$ wires | One bit after another, on one channel |
| Speed | Fast | Slower for the same clock |
| Cost | Expensive | Cheaper by about a factor of $n$ |
| Distance | Short | Long |

## Serial: three kinds {#serial} | 17–19
```sim serial
```

- **Asynchronous:** each byte is framed by 1 **start bit (0)** and 1 or more **stop bits (1)**. There may be a gap between bytes. “Asynchronous” is about bytes; inside a byte the bits still have equal length. Cheap, good for slow devices.
- **Synchronous:** bits follow each other with no start bits, stop bits or gaps. Faster. The receiver has to group the bits itself.
- **Isochronous:** the *whole stream* is synchronized, so data arrives at a **fixed rate**. Needed for real-time audio and video. TV sends 30 images per second and they must be shown at the same rate.

| | Asynchronous | Synchronous | Isochronous |
|---|---|---|---|
| Start and stop bits | Yes | No | No |
| Gaps | Between bytes | Between frames | None allowed |
| Best for | Keyboard, slow links | Fast links between computers | Live audio and video |

Asked in [[solved-spring-26#5b|Spring 26 Q5(b)]].
