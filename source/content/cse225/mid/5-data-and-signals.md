---
title: Data and signals
short: Signals
desc: Analog and digital signals, sine waves, frequency domain, composite signals, bandwidth, bit rate
lead: To travel, data must become a signal. This lesson is about the shape of signals and the numbers that describe them.
keys: amplitude frequency phase period wavelength spectrum bandwidth bit rate bit interval hertz
---
## Analog and digital {#analog-digital} | 2–5
Data must be turned into **electromagnetic signals** before it can be sent.

| | Analog | Digital |
|---|---|---|
| Data | Continuous, takes any value | Discrete, takes separate values |
| Signal | Infinite number of values in a range | Limited number of values |
| Example | Human voice, temperature | Bits in a computer |

```fig signals
```

- A **periodic** signal repeats the same pattern again and again. The time for one pattern is the **period**.
- A **nonperiodic** (aperiodic) signal never repeats.
- In data communication we mostly use **periodic analog** signals and **nonperiodic digital** signals.

## The sine wave {#sine} | 6–10, 14–15
The sine wave is the simplest periodic analog signal. It cannot be broken into simpler ones. Three numbers describe it:

- **Peak amplitude:** the height, in volts
- **Frequency:** how many cycles in one second, in hertz (Hz)
- **Phase:** where the wave is at time 0, in degrees or radians

```sim sine
```

```fig plot
title Different amplitude
x 0 1
y -1.3 1.3
f sin(2*PI*2*x)
f 0.45*sin(2*PI*2*x) | r
---
title Different frequency
x 0 1
y -1.3 1.3
f sin(2*PI*2*x)
f sin(2*PI*5*x) | r
---
title Different phase
x 0 1
y -1.3 1.3
f sin(2*PI*2*x)
f sin(2*PI*2*x+PI/2) | r
```

**More about frequency.** Frequency is the *rate of change*. Fast change means high frequency. A signal that never changes has frequency **0**. A signal that changes instantly has **infinite** frequency.

## Period, frequency, phase and wavelength {#period} | 9–17
$$ f=\frac1T \qquad T=\frac1f $$

| Period | Seconds | Frequency | Hertz |
|---|---|---|---|
| second (s) | 1 | hertz (Hz) | 1 |
| millisecond (ms) | $10^{-3}$ | kilohertz (kHz) | $10^{3}$ |
| microsecond (µs) | $10^{-6}$ | megahertz (MHz) | $10^{6}$ |
| nanosecond (ns) | $10^{-9}$ | gigahertz (GHz) | $10^{9}$ |
| picosecond (ps) | $10^{-12}$ | terahertz (THz) | $10^{12}$ |

:::cols
:::ex Mains power, 50 Hz
$$ T=\frac1{50}=0.02\text{ s} $$
$$ =20\text{ ms} $$
:::
:::ex Period 100 ms
$$ f=\frac1{0.1}=10\text{ Hz} $$
$$ =10^{-2}\text{ kHz} $$
:::
:::ex Offset of 1/6 cycle
$$ \tfrac16\times360^\circ=60^\circ $$
$$ =\tfrac\pi3\text{ rad}=1.047\text{ rad} $$
:::
:::

**Wavelength** is the distance a signal travels in one period. It depends on the frequency *and* on the medium.

$$ \lambda=\text{propagation speed}\times T=\frac cf $$

## Time domain and frequency domain {#domains} | 18–19
The **time domain** shows amplitude against time. The **frequency domain** shows the peak amplitude against frequency. A whole sine wave becomes **one spike**.

```fig plot
title Three sine waves in time
x 0 0.5
y -13 21
f 15 | b
f 10*sin(2*PI*8*x)
f 5*sin(2*PI*16*x) | r
t 0.42 17 15 V, 0 Hz
---
title The same three in frequency
x 0 20
y 0 18
xl Hz
bar 0 15 15 V
bar 8 10 10 V
bar 16 5 5 V
v 0 0
v 8 8
v 16 16
```

The frequency domain is much easier to read when there is more than one wave. A spike at 0 Hz is a constant voltage.

## Composite signals {#composite} | 20–22
A single sine wave carries no useful data. It is always the same. Real communication uses **composite signals**: many sine waves with different frequencies, amplitudes and phases added together.

```sim compose
```

- A **periodic** composite signal breaks into waves with **discrete** frequencies: $f, 3f, 9f\dots$
- A **nonperiodic** composite signal, such as a voice, breaks into waves with **continuous** frequencies: every value in a range.

## Bandwidth {#bandwidth} | 23–26
:::def Bandwidth
The difference between the highest and the lowest frequency in a composite signal: $B=f_h-f_l$
:::

:::ex Five sine waves: 100, 300, 500, 700 and 900 Hz, each 10 V
$$ B=900-100=800\text{ Hz} $$

```spectrum
{x0:0,x1:1000,ymax:12,xl:'frequency (Hz)',yl:'amplitude',xt:[100,300,500,700,900],yt:[10],yu:' V',spikes:[[100,10],[300,10],[500,10],[700,10],[900,10]],band:[100,900,'bandwidth 800 Hz'],w:470,h:210}
```
:::

:::ex Bandwidth 20 Hz, highest frequency 60 Hz
$$ 20=60-f_l \;\Rightarrow\; f_l=40\text{ Hz} $$
The signal contains every whole frequency from 40 to 60 Hz, so the spectrum is a row of 21 spikes.
:::

:::ex Nonperiodic signal: bandwidth 200 kHz, middle 140 kHz, peak 20 V, ends at 0 V
Lowest $=140-100=40$ kHz, highest $=140+100=240$ kHz.

```spectrum
{x0:0,x1:280,ymax:24,xl:'frequency (kHz)',yl:'amplitude',xt:[40,140,240],yt:[20],yu:' V',area:[[40,0],[140,20],[240,0]],band:[40,240,'200 kHz'],w:470,h:210}
```

A nonperiodic signal has continuous frequencies, so draw a **curve**, not spikes.
:::

A drawing question of this kind: [[solved-fall-26#3a|Fall 26 Q3(a)]].

## Digital signals {#digital} | 27–31
A digital signal can have more than two levels. With $L$ levels, each level carries

$$ \text{bits per level}=\log_2L $$

:::cols
:::ex 8 levels
$\log_28=3$ bits per level
:::
:::ex 9 levels
$\log_29=3.17$, which is not possible. The number of bits must be a whole number, so use **4 bits** per level.
:::
:::

Digital signals are usually nonperiodic, so period and frequency do not fit. We use these instead:

- **Bit interval:** the time needed to send one bit
- **Bit rate:** the number of bits sent in one second (**bps**)

## Bit rate examples {#bit-rate} | 32–34
:::ex Text: 100 pages per minute
One page is 24 lines × 80 characters, and one character is 8 bits.
$$ 100\times24\times80\times8=1{,}536{,}000\text{ bits per minute} $$
$$ \frac{1{,}536{,}000}{60}=25{,}600\text{ bps}=25.6\text{ kbps} $$
:::

:::fix Slide correction
The slide shows 1,636,000 bps = 1.636 Mbps. The product is 1,536,000, and it is per **minute**. Divide by 60 to get bits per second. (In the book the question says 100 pages per *second*, which gives 1.536 Mbps.)
:::

:::ex Voice: 4 kHz bandwidth, 8 bits per sample
Sample at twice the highest frequency.
$$ 2\times4000\times8=64{,}000\text{ bps}=64\text{ kbps} $$
:::

:::ex HDTV: 1920 × 1080 pixels, 30 screens per second, 24 bits per pixel
$$ 1920\times1080\times30\times24=1{,}492{,}992{,}000\approx1.5\text{ Gbps} $$
TV stations compress this to 20–40 Mbps.
:::
