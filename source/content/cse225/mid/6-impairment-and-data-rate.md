---
title: Impairment, data rate and performance
short: Data rate
desc: Attenuation, decibels, distortion, noise, SNR, Nyquist, Shannon, throughput and latency
lead: Why the signal that arrives is not the one that was sent, how fast a channel can go, and how long a message takes.
keys: dB dBm thermal induced crosstalk impulse noise capacity propagation transmission queuing
---
## Three causes of impairment {#impairment} | 2–3
No medium is perfect. What is received is not exactly what was sent. The three causes are **attenuation**, **distortion** and **noise**.

```fig plot
title Attenuation: weaker
x 0 1
y -1.3 1.3
f sin(2*PI*3*x) | d
f 0.4*sin(2*PI*3*x)
---
title Distortion: new shape
x 0 1
y -1.6 1.6
f sin(2*PI*2*x)+0.45*sin(2*PI*6*x) | d
f sin(2*PI*2*x)+0.45*sin(2*PI*6*x+2.2)
---
title Noise: something added
x 0 1
y -1.6 1.6
f sin(2*PI*2*x) | d
f sin(2*PI*2*x)+0.22*n(floor(x*70))
```

(dashed = sent, blue = received)

## Attenuation and the decibel {#attenuation} | 4–7
**Attenuation** is loss of energy. The signal spends energy on the resistance of the medium, which is why a wire gets warm. An **amplifier** makes the signal strong again.

The **decibel** compares the power at two points:

$$ \text{dB}=10\log_{10}\frac{P_2}{P_1} $$

Negative dB means the signal got weaker. Positive dB means it got stronger.

:::cols
:::ex Power falls to half
$$ 10\log_{10}\frac{0.5P_1}{P_1}=10(-0.3)=-3\text{ dB} $$
Remember: **−3 dB = half the power**.
:::
:::ex Power grows 10 times
$$ 10\log_{10}\frac{10P_1}{P_1}=10(1)=10\text{ dB} $$
:::
:::

## Decibel tricks {#decibel} | 8–10
**Decibels add up.** For several stages in a row, just add them. In the slide, −3, +7 and −3 give $-3+7-3=+1$ dB.

```sim db p=2 s=-3,7,-3
```

:::ex dBm: power measured against 1 mW
$$ \text{dBm}=10\log_{10}P_m \quad(P_m\text{ in mW}) $$
For −30 dBm: $\log_{10}P_m=-3$, so $P_m=10^{-3}$ mW.
:::

:::ex Cable loss: −0.3 dB/km, 5 km, 2 mW at the start
Total loss $=5\times(-0.3)=-1.5$ dB.
$$ -1.5=10\log_{10}\frac{P_2}{P_1}\;\Rightarrow\;\frac{P_2}{P_1}=10^{-0.15}=0.71 $$
$$ P_2=0.71\times2=1.4\text{ mW} $$
:::

## Distortion {#distortion} | 11
**Distortion** means the signal changes its shape. It happens to **composite** signals. Each sine wave inside travels at its own speed, so the parts arrive with different delays and no longer line up.

## Noise {#noise} | 12–13
| Type | Where it comes from |
|---|---|
| **Thermal** | Random motion of electrons in the wire |
| **Induced** | Motors and appliances. They act as the sending antenna and the wire as the receiving antenna. |
| **Crosstalk** | One wire disturbs the wire next to it |
| **Impulse** | A short, strong spike from power lines or lightning |

## Signal-to-noise ratio {#snr} | 14–16
$$ \text{SNR}=\frac{\text{average signal power}}{\text{average noise power}} \qquad \text{SNR}_{\text{dB}}=10\log_{10}\text{SNR} $$

A high SNR means the signal is much stronger than the noise.

:::ex Signal 10 mW, noise 1 µW
Use the same unit first: 10 mW = 10,000 µW.
$$ \text{SNR}=\frac{10{,}000\;\mu\text{W}}{1\;\mu\text{W}}=10{,}000 $$
$$ \text{SNR}_{\text{dB}}=10\log_{10}10{,}000=40\text{ dB} $$
:::

:::fix Slide correction
The solution on the slide writes the noise as 1 mW. It must be **1 µW**, as in the question.
:::

A **noiseless** channel has noise power 0, so SNR = ∞ and $\text{SNR}_{\text{dB}}=\infty$. That is an ideal. It never happens in real life.

## Data rate limits {#limits} | 17
The data rate of a channel depends on three things: the **bandwidth**, the number of **signal levels**, and the **noise**. There are two formulas.

| | Nyquist | Shannon |
|---|---|---|
| Channel | Noiseless | Noisy |
| Formula | $C=2B\log_2L$ | $C=B\log_2(1+\text{SNR})$ |
| Tells you | How many levels you need | The highest rate possible |

$C$ is in bps, $B$ in Hz, $L$ is the number of levels, and SNR is the plain **ratio**, not dB.

```sim rate
```

## Nyquist: noiseless channel {#nyquist} | 18–20
:::ex 3000 Hz channel
2 levels: $C=2\times3000\times\log_22=6000$ bps
4 levels: $C=2\times3000\times\log_24=12{,}000$ bps
:::

:::ex 265 kbps over 20 kHz: how many levels?
$$ 265{,}000=2\times20{,}000\times\log_2L $$
$$ \log_2L=6.625\;\Rightarrow\;L=2^{6.625}=98.7\text{ levels} $$
This is not a power of 2. Use **128** levels (280 kbps) or reduce the rate and use **64** levels (240 kbps).
:::

## Shannon: noisy channel {#shannon} | 21–25
:::ex Extremely noisy channel, SNR ≈ 0
$$ C=B\log_2(1+0)=B\times0=0 $$
No data can get through, whatever the bandwidth is.
:::

:::ex Telephone line: B = 3000 Hz, SNR = 3162
$$ C=3000\log_2(3163)=3000\times11.63\approx34{,}880\text{ bps} $$
To go faster, increase the bandwidth or improve the SNR.
:::

:::note Small rounding difference
The slide rounds $\log_23163$ to 11.62 and gets 34,860 bps. The exact value is about 34,881 bps. Either is fine in an exam if you show the steps.
:::

:::ex SNR = 36 dB, B = 2 MHz
Change dB to a ratio first.
$$ 36=10\log_{10}\text{SNR}\;\Rightarrow\;\text{SNR}=10^{3.6}=3981 $$
$$ C=2\times10^6\times\log_2(3982)\approx24\text{ Mbps} $$
:::

:::ex B = 1 MHz, SNR = 63: which bit rate and how many levels?
**Shannon gives the limit:** $C=10^6\log_2(64)=6$ Mbps.
Choose something lower for better quality, for example **4 Mbps**.
**Nyquist gives the levels:** $4\times10^6=2\times10^6\times\log_2L$, so $L=4$.
:::

## Bandwidth and throughput {#throughput} | 26–30
**Bandwidth** has two meanings: a range of frequencies in **hertz**, or the speed of a link in **bits per second**. They grow together. A 4 kHz line that carries 56,000 bps can carry 112,000 bps if it is improved to 8 kHz.

**Throughput** is what the network *really* delivers in one second.

:::ex 10 Mbps network, 12,000 frames per minute, 10,000 bits per frame
$$ \text{Throughput}=\frac{12{,}000\times10{,}000}{60}=2\text{ Mbps} $$
That is one fifth of the bandwidth.
:::

## Latency {#latency} | 31–36
**Latency** is the time from the first bit leaving the source to the whole message arriving.

$$ \text{Latency}=\text{propagation}+\text{transmission}+\text{queuing}+\text{processing} $$
$$ \text{Propagation time}=\frac{\text{distance}}{\text{propagation speed}} \qquad \text{Transmission time}=\frac{\text{message size (bits)}}{\text{bandwidth (bps)}} $$

- **Propagation:** time for one bit to travel. It depends on the distance.
- **Transmission:** time to push all the bits out. It depends on the size.

:::cols
:::ex Distance 12,000 km, speed $2.4\times10^8$ m/s
$$ \frac{12\times10^6\text{ m}}{2.4\times10^8}=0.05\text{ s} $$
That is **50 ms**.
:::
:::ex 2.5 kbytes at 1 Gbps
Propagation: 50 ms
$$ \frac{2500\times8}{10^9}=0.020\text{ ms} $$
Propagation is what matters.
:::
:::ex 5 Mbytes at 1 Mbps
Propagation: 50 ms
$$ \frac{5{,}000{,}000\times8}{10^6}=40\text{ s} $$
Transmission is what matters.
:::
:::

```sim delay
```

:::tip In the exam
Watch the units. **Bytes × 8 = bits**, km → m, and dB → ratio before using Shannon. Numerical questions: [[solved-fall-26#4a|Fall 26 Q4(a)]], [[solved-spring-26#3a|Spring 26 Q3(a)]], [[solved-fall-25#4a|Fall 25 Q4(a)]].
:::
