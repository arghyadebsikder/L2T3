---
title: Cost, benefit, payback and NPV
short: Payback NPV
desc: Direct and indirect costs, tangible and intangible benefits, payback period, present value and NPV with a calculator and past questions
lead: Economic feasibility in numbers. When does the money come back, and what is the project really worth today?
keys: payback period PBP net present value NPV return on investment ROI discount rate tangible intangible direct indirect economic feasibility
---
## Costs and benefits {#kinds} | 24–25
**Cost–benefit analysis** finds out whether the returns of a system justify its cost.

| Costs | Examples |
|---|---|
| **Direct** | computer, software, space, people, material, travel, training |
| **Indirect** | time spent by people, data gathering |

| Benefits | Examples |
|---|---|
| **Direct** (tangible, can be measured) | less stock, earlier payment, less waste, faster and higher production |
| **Indirect** | more work done with the same people |
| **Intangible** (hard to measure) | better service, better quality, accurate and up-to-date information for the management |

Costs also come at two different times:

- **One-time** (capital): paid at the start, for example the PC.
- **Recurring** (running): paid every month or year, for example maintenance.

## Three techniques {#techniques} | 26
| Technique | Question it answers | Formula |
|---|---|---|
| **Payback analysis** | When will the investment pay for itself? | $\dfrac{\text{one-time cost}}{\text{net benefit per year}}$ |
| **Net present value** | What is the total profit worth in today’s money? | $\sum\dfrac{\text{net benefit}}{(1+r)^n}-\text{one-time cost}$ |
| **Return on investment** | How many percent do we earn? | $\dfrac{\text{total benefit}-\text{total cost}}{\text{total cost}}\times100\%$ |

In all of them use the **net** benefit:

$$ \text{net benefit}=\text{benefit}-\text{recurring cost} $$

## Payback period {#payback} | 27–30
The **payback period (PBP)** is the time that passes until the benefits have covered the costs.

**The hostel example**

| | Calculation | Rs |
|---|---|---|
| PC, printer, UPS + analyst and programmer | 70,000 + 60,000 | **130,000** (one time) |
| Stationery, maintenance | | 2,000 per month |
| Less stock (5% of the mess bill) | 45 × 0.05 × 30 × 400 | 27,000 |
| Transport saved | | 800 |
| Early payment to vendors | 37.5 × 400 × 30 × 0.012 | 5,400 |
| Early collection from students | 40 × 1350 × 0.01 | 540 |
| **Direct saving per month** | | **33,740** |
| **Net saving per month** | 33,740 − 2,000 | **31,740** |

$$ \text{PBP}=\frac{130\,000}{31\,740}=\mathbf{4.1}\text{ months} $$

**With interest on the capital** (1.5% per month):

$$ 0.015\times130\,000=1950 \qquad \text{PBP}=\frac{130\,000}{31\,740-1950}=\mathbf{4.4}\text{ months} $$

## Present value and NPV {#npv} | 31–32
Money that comes later is worth **less** today, because money in hand could already earn interest.

$$ \text{present value}=\frac{x}{(1+r)^n} $$

$x$ = benefit, $r$ = interest (discount) rate for one period, $n$ = number of periods.

**The hostel example** with $r=1.5\%$ per month:

| Month | Net benefit | Present value | Added up |
|---|---|---|---|
| 0 | −130,000 | | |
| 1 | 31,740 | 31,271 | 31,271 |
| 2 | 31,740 | 30,809 | 62,080 |
| 3 | 31,740 | 30,354 | 92,434 |
| 4 | 31,740 | 29,905 | 122,339 |
| 5 | 31,740 | 29,463 | **151,802** |

The sum passes 130,000 during month 5. So the payback is still less than 5 months.

$$ \text{NPV}=\sum_{n}\frac{\text{net benefit}}{(1+r)^n}-\text{one-time cost} $$

| NPV | Meaning |
|---|---|
| **> 0** | the project earns more than the discount rate: **feasible** |
| **= 0** | no gain, no loss |
| **< 0** | the money would earn more elsewhere: **not feasible** |

## Calculator {#calculator} | Practice
It starts with the numbers of [[solved-spring-26#4a|Spring 26 Q4]]. Type your own.

```sim npv
```

:::tip Four steps for the exam
1. **One-time cost:** add everything paid once.
2. **Net benefit:** yearly benefits − yearly costs.
3. **PBP** = one-time cost ÷ net benefit.
4. **NPV:** a table with one row for each year, then subtract the one-time cost. Finish with a sentence: feasible or not, and why.
:::

:::note Shortcut to check your sum
When the net benefit is the same every year, the present values add up to
$$ \text{net benefit}\times\frac{1-(1+r)^{-n}}{r} $$
Use it only to check. The examiner wants to see the table.
:::

## Past questions {#past} | From the Drive
:::more Summer 25: telemedicine system for RAY
> Development BDT 1,500,000 and servers BDT 300,000 (one-time). Maintenance BDT 100,000 per year. Benefits BDT 500,000 + 100,000 per year. 5 years, 10%.

One-time cost $=1\,500\,000+300\,000=1\,800\,000$. Net benefit $=600\,000-100\,000=500\,000$.

**a)** $\text{PBP}=1\,800\,000\div500\,000=\mathbf{3.6}$ years

**b)**

| Year | Net benefit | $1/(1.1)^n$ | Present value |
|---|---|---|---|
| 1 | 500,000 | 0.9091 | 454,545 |
| 2 | 500,000 | 0.8264 | 413,223 |
| 3 | 500,000 | 0.7513 | 375,657 |
| 4 | 500,000 | 0.6830 | 341,507 |
| 5 | 500,000 | 0.6209 | 310,461 |
| **Sum** | | | **1,895,393** |

$\text{NPV}=1\,895\,393-1\,800\,000=\mathbf{+95\,393}$ BDT. Positive, so the project is feasible.
:::

:::more Spring 25: present value of 8 months
> Cash inflows of \$5,000 per month for 4 months, then \$6,000 per month for 4 months. Interest 3% per month. Find the total present value.

| Month | Inflow (\$) | $1/(1.03)^n$ | Present value (\$) |
|---|---|---|---|
| 1 | 5,000 | 0.9709 | 4,854.37 |
| 2 | 5,000 | 0.9426 | 4,712.98 |
| 3 | 5,000 | 0.9151 | 4,575.71 |
| 4 | 5,000 | 0.8885 | 4,442.44 |
| 5 | 6,000 | 0.8626 | 5,175.65 |
| 6 | 6,000 | 0.8375 | 5,024.91 |
| 7 | 6,000 | 0.8131 | 4,878.55 |
| 8 | 6,000 | 0.7894 | 4,736.46 |
| **Total** | 44,000 | | **38,401.05** |

The company will receive \$44,000, but it is worth only **\$38,401** today.
:::

:::more Fall 25 (Mid): DIMS, 7 years
Solved on the Mid page: [[mid/solved-fall-25#4a|payback]] and [[mid/solved-fall-25#4b|NPV]]. PBP = 4 years, NPV = +477,630 BDT.
:::

:::more Quiz 2(c): library system, Tk. 200,000, 10%, 3 years
The yearly cash inflows are missing in the copy of the question. The method, shown here with an **assumed** inflow of Tk. 90,000 each year:

| Year | Inflow (assumed) | $1/(1.1)^n$ | Present value |
|---|---|---|---|
| 1 | 90,000 | 0.9091 | 81,818 |
| 2 | 90,000 | 0.8264 | 74,380 |
| 3 | 90,000 | 0.7513 | 67,618 |
| **Sum** | | | **223,817** |

$\text{NPV}=223\,817-200\,000=+23\,817$. Positive, so with these inflows the library should build the system.
:::

:::more Theory: is a hospital system feasible? (Spring 24 and Fall 24)
> The hospital loses or duplicates patient data, appointments clash, bills have mistakes, and the pharmacy runs out of stock. Assess operational, technical and economic feasibility, with benefits and challenges.

| | Why it is feasible | Challenge | What to do |
|---|---|---|---|
| **Operational** | Appointments, records and pharmacy stock in one system end the clashes, the lost files and the double work | Doctors and clerks are used to paper | Training in small groups, start with one department, keep paper for one month |
| **Technical** | Standard web software, a central database, cloud servers and barcode scanners exist already | Old data is scattered over many departments | Clean and import the data step by step, connect the old systems, make daily backups |
| **Economic** | Fewer billing errors, faster collection, less expired medicine, fewer staff hours | Licences, hardware, training and yearly maintenance | Show PBP and NPV. Begin with billing, where the money returns fastest |

**Benefits:** shorter waiting time, one record for each patient, no medicine shortage. **Conclusion:** feasible in all three senses, if the training is planned and the system is introduced department by department.
:::

:::bn
**Payback** বলে টাকা কবে ফেরত আসবে। **NPV** বলে শেষ পর্যন্ত আসলে কত লাভ, আজকের টাকার হিসেবে।

আজকের 100 টাকা আর পাঁচ বছর পরের 100 টাকা সমান না। তাই ভবিষ্যতের প্রতিটা টাকাকে $(1+r)^n$ দিয়ে ভাগ করে আজকের দামে আনতে হয়।

সবচেয়ে সাধারণ ভুল: বছরের **maintenance cost** বাদ দিতে ভুলে যাওয়া। আগে সবসময় net benefit বের করো, তারপর বাকিটা।
:::
