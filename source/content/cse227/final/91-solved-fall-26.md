---
title: Solved Final: Fall 26
short: Fall 26
key: F26
meta: Batch 68 · 40 marks · 2 hours
paper: https://ourdiu.com/questions/2616
desc: Smart School portal: fee receipt, test cases, Gantt and PERT with a change request, phishing and DDoS, marketing plan, payback and NPV
---
## 1(a) | 5 marks · CO2 | input-output-design#invoice Invoice
:::more The scenario (Smart School Management Portal)
A private school with about 2,500 students from Playgroup to Grade 12 plans to develop a Smart School Management Portal to provide academic and administrative services through a single online platform. Parents/guardians can create accounts using a valid email address and the mobile number registered with the school, view their child’s attendance, class routine, homework and report card, pay monthly tuition and other fees, apply for transport service or leave, and receive notifications. Teachers record daily attendance and enter marks, while administrative staff manage admissions, student records, fee structures, payments and reports.

The portal supports online payments through cards and mobile financial services and automatically generates a fee receipt after a successful transaction. A **sibling discount** is applied when more than one child of the same family is enrolled, and a **late fine** is added if the fee is paid **after the 10th** of the month. For security, passwords must contain at least eight characters with an uppercase letter, a lowercase letter, a digit and a special character. Sensitive actions, such as changing the registered mobile number or resetting a password, require OTP verification.

Because the system stores personal data of children, it must maintain confidentiality, prevent unauthorized access, and remain responsive during peak periods such as admission season, monthly fee due dates and result publication.
:::

:::ask
Design a **Monthly Fee Receipt/Invoice** for the portal. It may include Receipt/Invoice Number, Student Details, Class and Section, Month/Session, Tuition Fee, Other Fees (e.g. transport, exam), Sibling Discount/Scholarship (if any), Late Fine (if any), Previous Due, Total Payable Amount, Payment Status, Payment Date, Payment Method and Transaction Reference ID.
:::

**Plan:** make a checklist from the question, then place everything from top to bottom: school, receipt data, student, fees, total, payment.

```invoice
head SMART SCHOOL | Mirpur, Dhaka · 09600-000000 | MONTHLY FEE RECEIPT
info Receipt no. | SSM-2026-11-0457
info Month / session | November 2026
info Due date | 10 Nov 2026
info Payment date | 12 Nov 2026
part Student
f Name | Rafi Rahman
f Student ID | 2026-07-118
f Class and section | 7, section B
part Guardian
f Name | Mahbub Rahman
f Mobile | 01712-000000
f Sibling | Rima, class 3 A
cols Description | Amount (BDT)
row Tuition fee | 4,500
row Transport fee | 1,200
row Exam fee | 600
sum Subtotal | 6,300
sum Sibling discount (10% of tuition) | −450
sum Late fine (paid after the 10th) | 200
sum Previous due | 300
total Total payable | 6,350
stamp PAID
foot Payment method: bKash · Transaction reference ID: BKS9X41ZT7
foot This receipt was generated automatically and needs no signature. The school never asks for your PIN or OTP.
```

**The rules of the story in this example**

- Rafi has a sister in the school, so the **sibling discount** applies.
- The fee was paid on the 12th, which is after the 10th, so the **late fine** is added.
- $6300-450+200+300=\mathbf{6350}$ ✓

:::ans Answer
The receipt above has all 14 items of the question. The rates (10% and 200 BDT) are assumed, because the scenario gives the rules but no numbers.
:::

:::bn
প্রশ্নে যে যে জিনিসের নাম আছে সেগুলো একটা একটা করে টিক দাও: receipt number, student details, class, month, tuition, other fees, discount, fine, previous due, total, status, date, method, transaction ID। একটা বাদ গেলে নম্বর কাটে।

নিজের ধরা সংখ্যা দিয়ে **যোগফল মিলিয়ে** দেবে, আর late fine থাকলে payment date অবশ্যই 10 তারিখের পরে রাখবে।
:::

## 1(b) | 7 marks · CO2 | system-testing#cases Test case design
:::ask
Create test cases and test data for the **fee payment module**. Include valid, invalid and boundary cases. Present them in a table with Test ID, Description, Test Data, Expected Result, Actual Result, Status.
:::

**Plan:** three groups. *Valid:* normal payments. *Boundary:* around the 10th, because the fine starts there. *Invalid:* wrong card, wrong OTP, no money, paying twice.

**Common test data:** student 2026-07-118, fees 6,300 BDT, fine 200 BDT, month November 2026.

| Test ID | Description | Test data | Expected result | Actual result | Status |
|---|---|---|---|---|---|
| | **Valid** | | | | |
| TC-01 | Pay by card | Card 4111 1111 1111 1111, expiry 12/28, right OTP, 08 Nov | Paid 6,300, receipt created | As expected | Pass |
| TC-02 | Pay by mobile | bKash 01712-000000, right PIN and OTP | Paid, receipt shows the transaction ID | As expected | Pass |
| TC-03 | Sibling discount | Two children enrolled, tuition 4,500 | 450 discount, total 5,850 | As expected | Pass |
| | **Boundary** | | | | |
| TC-04 | Last day without fine | 10 Nov, 11:59 pm | No fine, total 6,300 | As expected | Pass |
| TC-05 | First day with fine | 11 Nov, 12:00 am | Fine 200, total 6,500 | As expected | Pass |
| TC-06 | Smallest amount | Pay 0 and 1 BDT | 0 refused, 1 accepted as part payment | As expected | Pass |
| | **Invalid** | | | | |
| TC-07 | Wrong card number | 4111 1111 1111 1112 | “Card number is not valid”, status Unpaid | As expected | Pass |
| TC-08 | Expired card | Expiry 10/26 | “Card has expired” | As expected | Pass |
| TC-09 | Wrong OTP | 000000, three times | Refused, blocked after the third try | As expected | Pass |
| TC-10 | Not enough money | Balance 5,000, fee 6,300 | “Not enough balance”, status Unpaid | As expected | Pass |
| TC-11 | Pay the same month twice | November is already paid | “Already paid”, no second charge | Charged twice | **Fail** |
| TC-12 | Connection lost after OTP | Network off for 30 seconds | One charge only, receipt appears when online again | As expected | Pass |

:::ans Answer
12 test cases: 3 valid, 3 boundary, 6 invalid or exceptional. **TC-11 failed** in this example: it is reported as a defect, fixed, and tested again (retest). Then TC-01 to TC-12 run once more (regression test).
:::

:::note Is this test data real?
4111 1111 1111 1111 is a public test number that payment companies use. Never test with a real card. One row is a Fail on purpose, to show how it is written.
:::

:::bn
এই প্রশ্নে 7 নম্বর, তাই অন্তত 8–10টা case দাও, আর তিনটা ভাগ (valid, boundary, invalid) আলাদা করে দেখাও।

Boundary খুঁজতে গল্পে সংখ্যা খোঁজো: “after the **10th**” মানে 10 আর 11 তারিখ দুইটাই পরীক্ষা করতে হবে। 10 তারিখ রাত 11:59-এ fine নেই, 11 তারিখ 12:00-এ আছে।
:::

## 2(i) | 4 marks · CO3 | project-management#gantt Gantt chart, project-management#et Expected time
:::ask
The following table shows the time and dependency of the activities required to complete the Smart Student Service Portal. [Hint: $ET=(O+4M+P)/6$. Use it for activities that have three time estimates.]

| Activity | A | B | C | D | E | F | G | H | I | J | K |
|---|---|---|---|---|---|---|---|---|---|---|---|
| Dependency | – | A | – | A, C | B | C | D, E | D, F | G | F, G | I, J |
| Weeks | 5 | 6 | (2,4,6) | 5 | 4 | 6 | (1,3,5) | (2,5,8) | 5 | 6 | 4 |

**i.** Draw the Gantt chart.
:::

```plan f26
A | - | 5
B | A | 6
C | - | (2,4,6)
D | A, C | 5
E | B | 4
F | C | 6
G | D, E | (1,3,5)
H | D, F | (2,5,8)
I | G | 5
J | F, G | 6
K | I, J | 4
```

**Step 1. Expected times**

```cpm f26 et
```

**Step 2. When does each one start?** After the last activity it waits for.

- D waits for A (week 5) and C (week 4) → starts at **5**.
- G waits for D (10) and E (15) → starts at **15**.
- H waits for D (10) and F (10) → starts at **10**.
- J waits for F (10) and G (18) → starts at **18**.
- K waits for I (23) and J (24) → starts at **24**.

**Step 3. Chart**

```gantt f26
cap Blue bars are critical (found in part ii). The project ends at week 28.
```

:::ans Answer
$ET_C=4,\ ET_G=3,\ ET_H=5$ weeks. The Gantt chart ends at **week 28**.
:::

## 2(ii) | 6 marks · CO3 | critical-path#method Five steps
:::ask
Draw the complete PERT/network diagram showing all dependencies. Label all activities, perform forward and backward calculations for all activities and determine the critical path.
:::

**Step 1. Network.** Each activity is an arrow. Dashed arrows are dummies with 0 weeks. They are needed where an activity waits for two others.

```pert f26
expect 28 : A B E G J K
cap Above the arrow: ES–time–EF. Below: LF–time–LS. Critical events {nodes}.
```

**Step 2. Forward pass** (take the largest)

```cpm f26 fwd
```

The last activity to finish is K at week 28. (H finishes at week 15 and nothing waits for it.)

**Step 3. Backward pass** (take the smallest, from the last activity back)

```cpm f26 bwd
```

**Step 4. Slack = LS − ES**

```cpm f26 all
```

:::ans Answer
Critical path: **A → B → E → G → J → K** = 5 + 6 + 4 + 3 + 6 + 4 = **28 weeks**
:::

:::bn
Network আঁকার সময় আগে ভাবো কোন কোন কাজ **দুইজনের** জন্য অপেক্ষা করে: D (A, C), G (D, E), H (D, F), J (F, G), K (I, J)। এই জায়গাগুলোতেই dummy লাগবে।

H-এর পরে আর কোনো কাজ নেই, তাই H-এর LF = project-এর শেষ = 28। এটা অনেকে 15 লিখে ভুল করে।
:::

## 2(iii) | 5 marks · CO3 | critical-path#change When the client changes the plan
:::ask
The client requests a change that adds **3 extra weeks to Activity D and Activity H**. Calculate the slack of D and H. Evaluate the impact on the critical path and the total project duration, and state whether the project delay is avoidable with reasoning. Determine how many weeks of delay can be avoided for each of Activity D and Activity H.
:::

**Step 1. Slack before the change**

$$ \text{slack}_D=LS-ES=10-5=\mathbf5 \qquad \text{slack}_H=23-10=\mathbf{13} $$

**Step 2. New times.** D takes 5 + 3 = 8 weeks, H takes 5 + 3 = 8 weeks.

```cpm f26 all add=D:3,H:3
```

```gantt f26 add=D:3,H:3 was=1
cap The thin grey line is the old plan. Only D and H move. G still starts at week 15.
```

**Step 3. What changed?**

| | Before | After |
|---|---|---|
| D | week 5 to 10, slack 5 | week 5 to **13**, slack **2** |
| H | week 10 to 15, slack 13 | week **13 to 21**, slack **7** |
| Critical path | A–B–E–G–J–K | **the same** |
| Project duration | 28 weeks | **28 weeks** |

**Step 4. Why there is no delay**

- **D:** the extra 3 weeks are less than its slack of 5. G waits for D and E. E ends at week 15, D now ends at week 13, so G does not notice.
- **H:** it starts 3 weeks later (because of D) and takes 3 weeks longer. Together 6 weeks, less than its slack of 13. The new slack is $13-3-3=7$.

:::ans Answer
Slack of D = **5 weeks**, slack of H = **13 weeks**. The critical path and the duration (**28 weeks**) do not change. The delay is **completely avoidable**: all **3 weeks of D** and all **3 weeks of H** are absorbed by their slack.
Limit: D could be up to 5 weeks late, H up to 13 weeks (if D is on time).
:::

:::bn
নিয়ম: বাড়তি সময় **≤ slack** হলে project-এর কোনো ক্ষতি নেই। D-এর slack 5, বাড়লো 3, তাই ঠিক আছে।

H-এর হিসাবে একটু খেয়াল করো: H শুধু নিজে 3 সপ্তাহ লম্বা হয়নি, D দেরিতে শেষ হওয়ায় **শুরুও** হয়েছে 3 সপ্তাহ পরে। তাই slack 13 থেকে কমে 10 না, **7** হয়েছে।
:::

## 3(a) | 5 marks · CO2 | information-security#answers Attack and defence
:::ask
During the fee-payment week, the IT team of the school recorded two incidents on the portal. In the first, parents received an email that looked like it came from the school, asking them to click a link and enter their card details to “avoid a late fine”. In the second, on the fee due date, thousands of requests flooded the portal from many different computers, and the portal stopped responding to genuine parents.

For each incident, identify the type of attack, explain its impact on the school, its parents and the portal, considering confidentiality, integrity and availability. Propose suitable preventive measures and explain how each works.
:::

**Step 1. Name the attacks**

| | Incident 1 | Incident 2 |
|---|---|---|
| Attack | **Phishing** | **DDoS** (distributed denial of service) |
| Sign in the story | fake email, link, asks for card details, creates fear (“avoid a late fine”) | thousands of requests, **many different** computers, the portal stops |

**Step 2. Impact**

| | Phishing | DDoS |
|---|---|---|
| **Confidentiality** | Broken. Card numbers and passwords are stolen, and with a login also the child’s data | Not directly. No data is stolen |
| **Integrity** | At risk. With a stolen login someone can change data or pay with false details | At risk. Payments may stop halfway, so a fee is paid but not recorded |
| **Availability** | The portal still works | Broken. Nobody can log in or pay |
| **Parents** | lose money and trust | cannot pay on the last day and get a fine |
| **School** | complaints, bad name, legal trouble | late income, full phone lines, bad name |

**Step 3. Prevention**

| Against | Measure | How it works |
|---|---|---|
| Phishing | **Email filter** (SPF, DKIM, DMARC) | mail servers check whether an email really comes from the school’s domain and stop fakes |
| Phishing | **OTP / multi-factor login** | a stolen password alone does not open the account |
| Phishing | **Awareness** | tell parents: “We never ask for card details by email. Pay only inside the portal” |
| Phishing | **Digital certificate (HTTPS)** | the browser proves that the site belongs to the school |
| DDoS | **Cloud protection (CDN, scrubbing)** | the traffic first passes a large network that throws away false requests |
| DDoS | **Load balancing, automatic extra servers** | the work is shared between several servers |
| DDoS | **Rate limiting, firewall and IPS** | too many requests from one source are blocked |
| DDoS | **Plan for the due date** | no fine if the portal was down, pay at the bank instead |

:::ans Answer
Incident 1 is **phishing**. It breaks mainly **confidentiality**. Incident 2 is a **DDoS** attack. It breaks **availability**. Filters, OTP, certificates and training stop the first. Cloud protection, load balancing and rate limiting stop the second.
:::

:::bn
“Many different computers” লেখা দেখলেই **DDoS**, শুধু DoS না। একটা computer থেকে হলে DoS।

Impact-এর জন্য CIA table বানালে উত্তর গোছানো হয় আর কোনো অংশ বাদ পড়ে না।
:::

## 3(b) | 3 marks · CO2 | e-commerce#channels Channels
:::ask
Analyze these problems and suggest some digital marketing plan to restore trust, retain current parents and attract new students. Select at least three techniques, and explain when and how each should be used for current parents and for prospective parents.
:::

**The problem in one line:** parents are afraid to pay online, and new parents read bad comments. So first **honesty**, then **proof**, then **invitation**.

| Technique | Current parents | Prospective parents |
|---|---|---|
| **1. Email and SMS** | *Within 24 hours:* what happened, what is safe now, how to recognise a fake email. *Every month:* reminder on the 5th with the official address | *After a school visit or an online question:* a welcome mail with fees, transport and admission dates |
| **2. Social media** (Facebook page) | *Every week:* class activities, answers to questions within a day, a pinned post about safe payment | *Two months before admission:* paid posts for parents who live within 5 km, with an invitation to an open day |
| **3. Content and video** | A 1-minute video “How to pay safely in the portal” | A video tour of the school, stories of students, results of the last years |
| **4. Website and SEO** | A status page: “The portal is working” | *All year:* the site appears when someone searches “good school in Mirpur” |

**How to measure it:** share of parents who pay online again, number of open-day visitors, number of admissions.

:::ans Answer
Use **email/SMS** first for the parents we already have, **social media** and **video** to rebuild the good name, and **SEO with paid posts** before the admission season to reach new families.
:::

## 4(I) | 2 marks · CO3 | cost-benefit#payback Payback period
:::ask
The School Management Portal recently faced several security problems. They have no full-time security specialist, and the portal is hosted on a cloud server. The management is considering some security solutions.

- Firewall and intrusion detection/prevention: one-time BDT 600,000, annual BDT 80,000
- Email filtering with staff and parent awareness training: one-time BDT 100,000, annual BDT 40,000
- Role-based access control, multi-factor authentication and audit logging: one-time BDT 250,000, annual BDT 50,000
- Cloud protection and load balancing: one-time BDT 300,000, annual BDT 120,000

The management expects total benefits of **BDT 950,000 per year** from avoided fraud losses, fewer outages and fee-collection delays, and better retention of parents. The project period is five years and the discount rate is 6.5%.

**I.** Calculate the payback period (PBP).
:::

**Step 1. Add up the costs**

| Solution | One-time | Annual |
|---|---|---|
| Firewall and IDS/IPS | 600,000 | 80,000 |
| Email filter and training | 100,000 | 40,000 |
| Access control, MFA, logging | 250,000 | 50,000 |
| Cloud protection, load balancing | 300,000 | 120,000 |
| **Total (BDT)** | **1,250,000** | **290,000** |

**Step 2. Net benefit** $=950\,000-290\,000=\mathbf{660\,000}$ BDT per year

**Step 3.**
$$ \text{PBP}=\frac{1\,250\,000}{660\,000}=\mathbf{1.89}\text{ years} $$

:::ans Answer
The money comes back in **1.89 years**, about 1 year and 11 months.
:::

## 4(II) | 3 marks · CO3 | cost-benefit#npv Present value and NPV
:::ask
Calculate the Net Present Value (NPV) of the project over six years at a 6.5% discount rate. Based on your results, recommend whether the project is economically feasible and justify your decision.
:::

$$ PV_n=\frac{660\,000}{(1.065)^n} \qquad NPV=\sum_{n=1}^{6}PV_n-1\,250\,000 $$

| Year | Net benefit | $1/(1.065)^n$ | Present value | Added up |
|---|---|---|---|---|
| 1 | 660,000 | 0.9390 | 619,718 | 619,718 |
| 2 | 660,000 | 0.8817 | 581,895 | 1,201,613 |
| 3 | 660,000 | 0.8278 | 546,380 | 1,747,994 |
| 4 | 660,000 | 0.7773 | 513,033 | 2,261,027 |
| 5 | 660,000 | 0.7299 | 481,721 | 2,742,748 |
| 6 | 660,000 | 0.6853 | 452,321 | **3,195,069** |

$$ NPV=3\,195\,069-1\,250\,000=\mathbf{+1\,945\,069}\text{ BDT} $$

:::ans Answer
NPV = **+1,945,069 BDT**. It is positive and the payback time (1.89 years) is much shorter than the project, so the project is **economically feasible**. The school should buy the security package.
:::

:::note Five or six years?
The text says “the project period is five years”, but the question asks for six years, so six is used. For five years the NPV is $2\,742\,748-1\,250\,000=+1\,492\,748$ BDT. The recommendation is the same.
:::

:::bn
আগে চারটা solution-এর one-time আর annual আলাদা দুই column-এ যোগ করো। তারপর benefit থেকে annual cost বাদ দাও। এই দুই ধাপ ঠিক হলে বাকিটা calculator-এর কাজ।

প্রশ্নে 5 বছর আর 6 বছর দুইটাই লেখা আছে। এমন হলে প্রশ্নের **আসল নির্দেশ** (six years) মেনে করো আর এক লাইনে সেটা লিখে দাও।
:::
