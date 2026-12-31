---
title: Solved Mid: Fall 25
short: Fall 25
key: F25
meta: Batch 66 · 25 marks · 1 hour 30 minutes
paper: https://ourdiu.com/questions/1005
desc: Airport immigration (DIMS): key information, analyst roles, sources, DFD, clearance tree and table, payback period and NPV
---
## 1(a) | 4 marks · CO1 | information-and-systems#types Four types of information
:::more The scenario (Digital Immigration Management System)
Currently, Hazrat Shahjalal International Airport in Dhaka struggles to cope with the high volumes of passengers, among which around 40% are migrant workers. A heavy manual immigration process leads to long queues, costly and ineffective data exchange, and high chances of fraud. To address these problems, the government plans to implement a Digital Immigration Management System (DIMS) designed to automate and integrate all processes for optimal efficiency and quality of service. DIMS will ensure secure data exchange between immigration officers, airline attendance, bank employees, and the Ministry of Expatriates’ Welfare in real time and based on accurate information. For this purpose, the system will collect and process data on passenger arrivals and claims, queue densities, log activity of officers, and requirements for remittance. Major functions of the newly proposed system include biometric identification that uses National ID and passport information, a check for authorizations and limitations to travel, online remittance verification attached to the bank system, and continual tracking of time and passengers using flights. At the same time, analytical information obtained from DIMS’ operations will allow the government to monitor officer performance, detect fraud, and track migration scales to develop effective and secure overseas employment policies.
:::

:::ask
Identify and explain the Key Information of the DIMS system that would be required from the above scenario for DIMS successful project. Explain how the identified information help in improving the efficiency of airport immigration operations.
:::

| Type | Key information in DIMS | How it improves efficiency |
|---|---|---|
| **Operational** | Passenger arrivals, passport and visa data, biometric match, flight schedule, queue length, remittance papers | The officer sees everything on one screen, so each passenger takes less time |
| **Tactical** | Average clearance time, queue density by hour, officers’ activity logs, number of manual reviews and suspected fraud cases | The shift manager opens more counters in busy hours and helps slow desks |
| **Strategic** | Number of migrant workers by country and year, remittance trends, fraud patterns | The government plans overseas employment policy and future capacity |
| **Statutory** | Watchlist and travel restrictions, immigration records kept by law, reports to the Ministry of Expatriates’ Welfare | Legal checks happen automatically and nothing is forgotten |

**Overall:** the same data is entered once and shared in real time with officers, airlines, banks and the ministry. That means shorter queues, fewer mistakes and less chance of fraud.

:::bn
“Key information” বলতে এই চার ধরনের information-ই বোঝায়। প্রতিটা type-এর জন্য গল্প থেকে ২-৩টা উদাহরণ তোলো, তারপর পাশে লেখো সেটা দিয়ে airport-এর **কোন সমস্যাটা কমে**: লম্বা লাইন, ধীর data exchange, নাকি জালিয়াতি।
:::

## 1(b) | 3 marks · CO1 | life-cycle#roles Roles of a systems analyst
:::ask
As a System Analyst, describe your roles and responsibilities in the implementation of the DIMS system.
:::

| Role | What I would do for DIMS |
|---|---|
| **Define requirements** | Interview immigration officers, airline and bank staff, and the ministry |
| **Prioritize requirements** | Get agreement on what comes first: passport and biometric checks, then remittance |
| **Gather facts** | Observe queues, collect forms and count passengers per hour |
| **Analyse and evaluate** | Find why clearance is slow, compare alternatives, estimate cost and benefit |
| **Write specifications** | Clear functional specifications that officers accept and programmers understand |
| **Design the system** | Modular design: biometric, watchlist, flight and remittance modules, database, test plan |
| **Support implementation** | Trial run at a few counters, train officers, fix problems, write documents |
| **Evaluate** | Measure clearance time after launch and modify as needed |

**Responsibility for security:** passport and biometric data are sensitive, so I must also define who may see which data and keep a log of every access.

:::bn
Slide-এর role গুলো (requirement, priority, fact gathering, analysis, specification, design, evaluation) একটার পর একটা লেখো, কিন্তু প্রতিটার সাথে **DIMS-এর একটা কাজ** জুড়ে দাও। শুধু মুখস্থ তালিকা লিখলে পুরো নম্বর আসবে না।
:::

## 2(a) | 3 marks · CO2 | information-gathering#sources Sources and tools
:::ask
Identify different sources of information and information-gathering techniques to collect data from each source for the DIMS system. Provide proper justification for each in the context of Hazrat Shahjalal International Airport.
:::

| Source | Technique | Justification |
|---|---|---|
| Immigration officers and shift managers | **Interview** | They know the real problems at the desk. Follow-up questions are needed. |
| Passengers, especially migrant workers | **Questionnaire** in simple Bangla | Large number, little time before a flight |
| Immigration counters and queues | **On-site observation** | Waiting time and crowding must be seen and measured |
| Arrival cards, registers, visa and remittance forms | **Review of documents** | Shows which data is collected twice and what is missing |
| Airlines and banks | **Interview** and review of their systems | DIMS must exchange data with them, so formats must be known |
| Ministry of Expatriates’ Welfare | **Interview** and review of policy | Few senior people. Laws and reports are fixed. |
| Airports in other countries | **Study of similar systems** | Learn what works before building |

:::bn
Passenger-দের interview নেওয়া যাবে না, কারণ তারা সংখ্যায় অনেক আর তাড়াহুড়ায় থাকে। তাই **ছোট questionnaire**। Officer-রা কম আর অভিজ্ঞ, তাই **interview**। লাইনের দৈর্ঘ্য জানতে হলে **নিজে গিয়ে দেখতে হবে**। এই যুক্তিগুলোই “justification”।
:::

## 2(b) | 4 marks · CO2 | data-flow-diagrams#method How to draw a DFD
:::ask
According to the above scenario, draw a Level 1 DFD to represent the automation DIMS of Hazrat Shahjalal International Airport of Bangladesh. Indicate all necessary External entities, Processes, Data Flows, Data Stores.
:::

```dfd
size 1000 660
e p "Passenger" @ 75 150 h=190
e o "Immigration/officer" @ 75 345
e a "Airline" @ 75 480
e b "Bank" @ 75 600
p p1 "1.0/Check pass-/port, visa" @ 330 80 r=48
p p2 "2.0/Verify/biometric" @ 330 210 r=44
p p3 "3.0/Decide/clearance" @ 330 345 r=46
p p4 "4.0/Confirm/flight" @ 330 480 r=42
p p5 "5.0/Verify/remittance" @ 330 600 r=46
s d1 "Passenger file" @ 610 80
s d2 "National ID file" @ 610 185
s d3 "Watchlist file" @ 610 260
s d4 "Clearance log" @ 610 345
s d5 "Flight file" @ 610 480
s d6 "Remittance file" @ 610 600
p p6 "6.0/Generate/reports" @ 800 400 r=48
e m "Ministry of Expat./Welfare" @ 890 215
e g "Airport/authority" @ 900 600
p -> p1 : Passport, visa ;; ay=-70
p -> p2 : Fingerprint, face ;; ay=60
p3 -> p : Approved or rejected ;; by=80 lx=-16 ly=-1
p1 -> p2 : Valid papers ;; side=1
p2 -> p3 : Match result ;; side=1
o -> p3 : Manual review ;; gap=30
p3 -> o : Case details ;; gap=30
a -> p4 : Passenger list
b -> p5 : Transfer record
p1 -> d1 : Passenger data
d2 -> p2 : ID record ;; ly=-2
d3 -> p3 : Restriction ;; side=1 ly=-2
p3 -> d4 : Decision, time
p4 -> d5 : Schedule ;; t=.26
p5 -> d6 : Verified papers
d5 -> p3 : Flight status ;; side=1 lx=56 ly=8 t=.42
d6 -> p3 : Remittance/status ;; side=-1 t=.22 lx=-44 ly=-2
d1 -> p6 : Passenger data ;; via=745,80 t=.62 side=-1
d4 -> p6 : Officer log ;; ly=-2 lx=6
d6 -> p6 : Remittance/data ;; side=-1 lx=28 ly=-4
p6 -> m : Migration, re-/mittance trend ;; side=1 lx=2
p6 -> g : Queue, performance,/fraud report ;; side=1 lx=-2
```

**Check:** five external entities give data, two of them (passenger, officer) also receive an answer, and the ministry and airport authority receive reports. Every process has an input and an output.

:::bn
এখানে শুধু **Level 1** চেয়েছে। তবু আগে rough-এ Level 0 এঁকে নিলে কোন entity বাদ পড়ছে না সেটা বোঝা যায়।

মূল process হলো **3.0 Decide clearance**। Passport, biometric, watchlist, flight আর remittance, সবার ফলাফল এখানে এসে মেলে। তারপর সিদ্ধান্ত যায় passenger আর clearance log-এ।
:::

## 3(a) | 3 marks · CO2 | process-specification#tree Decision tree
:::ask
In this DIMS, when a passenger arrives at the airport immigration desk, the system must follow several decision rules to approve or reject immigration clearance. The process is as follows:

When a passenger’s data is scanned, the system first checks if the passport is valid. If not, it rejects the clearance immediately. If valid, the system checks whether the visa is valid. If the visa is invalid or expired, clearance is denied. If both are valid, the system verifies the biometric match with the national ID database. If the biometric doesn’t match, the system sends the case for manual review. Once biometric is verified, the system checks if the passenger is on a travel restriction or watchlist. If restricted, immigration is rejected. If not, it checks whether the flight schedule is confirmed and if remittance documentation (for migrant workers) is verified. If all conditions are met, immigration is approved automatically.

Draw a Decision Tree to represent the immigration clearance logic for DIMS.
:::

The question does not say what happens if the flight or the remittance papers are not in order. **Assumption:** clearance is not approved and the case is put on hold.

```tree table=f25-t
Passport/valid?
  No -> =Reject clearance
  Yes -> Visa/valid?
    No -> =Reject clearance
    Yes -> Biometric/match?
      No -> =Manual review
      Yes -> On watchlist?
        Yes -> =Reject clearance
        No -> Flight/confirmed?
          No -> =Hold
          Yes -> Migrant/worker?
            No -> =Approve
            Yes -> Remittance/verified?
              No -> =Hold
              Yes -> =Approve
```

:::bn
গল্পে “first”, “if valid”, “once verified” শব্দগুলোই ক্রম বলে দেয়: passport → visa → biometric → watchlist → flight → remittance।

Remittance-এর কাগজ শুধু **migrant worker**-দের জন্য, তাই তার আগে আলাদা একটা প্রশ্ন লাগবে। Flight বা remittance ঠিক না থাকলে কী হবে সেটা বলা নেই, তাই নিজের assumption লিখে দাও।
:::

## 3(b) | 3 marks · CO2 | process-specification#table Decision table
:::ask
Construct a Decision Table from the decision tree developed in (a).
:::

```dtable id=f25-t
c Passport is valid | N | Y | Y | Y | Y | Y | Y | Y
c Visa is valid | - | N | Y | Y | Y | Y | Y | Y
c Biometric matches | - | - | N | Y | Y | Y | Y | Y
c On watchlist or restricted | - | - | - | Y | N | N | N | N
c Flight is confirmed | - | - | - | - | N | Y | Y | Y
c Is a migrant worker | - | - | - | - | - | N | Y | Y
c Remittance papers verified | - | - | - | - | - | - | N | Y
a Reject clearance | X | X | | X | | | | 
a Send for manual review | | | X | | | | | 
a Put on hold | | | | | X | | X | 
a Approve automatically | | | | | | X | | X
```

**Check:** $64+32+16+8+4+2+1+1=128=2^7$ combinations ✓

:::bn
Tree-তে ৮টা শেষ মাথা, তাই table-এ ৮টা rule। শেষের হিসাবটা ($2^7=128$) লিখে দিলে পরীক্ষক সাথে সাথে বুঝবেন যে কোনো case বাদ যায়নি।
:::

## 4(a) | 2 marks · CO3 | final/cost-benefit#payback Payback period
:::ask
To implement the Digital Immigration Management System (DIMS), the Government of Bangladesh has proposed a seven-year investment plan that includes both one-time and recurring expenses.
The total investment costs include a system development cost of BDT 18,00,000 and biometric hardware and infrastructure costing BDT 400,000, both as one-time expenditures. In addition, the project will require an annual maintenance cost of BDT 150,000 for seven consecutive years.
The expected annual benefits consist of a reduction in processing time and manpower costs worth BDT 400,000 per year and improved remittance monitoring and fraud detection contributing BDT 300,000 per year. The discount rate for evaluating the project is assumed to be 10%.

Calculate the Payback Period (PBP): the time required to recover the initial investment.
:::

:::note Not in the Mid slides
Payback period and NPV do not appear in the current Mid slides, so the idea is explained here from the start.
:::

**Payback period** = how many years of net benefit are needed to get the first investment back.

| Item | Calculation | BDT |
|---|---|---|
| Initial investment | 18,00,000 + 4,00,000 | **22,00,000** |
| Benefit per year | 4,00,000 + 3,00,000 | 7,00,000 |
| Maintenance per year | | 1,50,000 |
| **Net benefit per year** | 7,00,000 − 1,50,000 | **5,50,000** |

$$ \text{PBP}=\frac{\text{Initial investment}}{\text{Net benefit per year}}=\frac{22{,}00{,}000}{5{,}50{,}000}=4\text{ years} $$

:::ans Answer
The investment is recovered in **4 years**, well before the 7 years end.
:::

:::bn
প্রথমে একবারের খরচ যোগ করো (development + hardware)। তারপর প্রতি বছরের লাভ থেকে প্রতি বছরের খরচ বাদ দাও। শেষে ভাগ।

সবচেয়ে বেশি ভুল হয় maintenance cost বাদ না দেওয়ায়। তখন $22/7=3.14$ বছর আসে, যেটা ভুল।
:::

## 4(b) | 3 marks · CO3 | final/cost-benefit#npv Present value and NPV
:::ask
Using a 10% discount rate, calculate the Net Present Value (NPV) of the project over 7 years. Show the formula, step-by-step present value computation, and conclude whether the investment is financially achievable (positive or negative NPV).
:::

**The idea.** Money received later is worth less than money today. At 10%, 110 taka next year equals 100 taka now. So each year’s benefit is divided by $(1+r)^t$ before adding.

$$ \text{NPV}=\sum_{t=1}^{n}\frac{\text{Net benefit}_t}{(1+r)^t}-\text{Initial investment} $$

With $r=0.10$, $n=7$ and a net benefit of 5,50,000 every year:

| Year | Discount factor $\frac1{(1.10)^t}$ | Present value (BDT) |
|---|---|---|
| 1 | 0.9091 | 5,00,000 |
| 2 | 0.8264 | 4,54,545 |
| 3 | 0.7513 | 4,13,223 |
| 4 | 0.6830 | 3,75,657 |
| 5 | 0.6209 | 3,41,507 |
| 6 | 0.5645 | 3,10,461 |
| 7 | 0.5132 | 2,82,237 |
| **Total** | **4.8684** | **26,77,630** |

$$ \text{NPV}=26{,}77{,}630-22{,}00{,}000=+4{,}77{,}630\text{ BDT} $$

:::ans Answer
NPV ≈ **+4,77,630 BDT**. It is positive, so the project earns more than 10% and the investment is financially achievable.
:::

:::tip Faster way
The benefit is the same every year, so multiply once by the total factor: $5{,}50{,}000\times\dfrac{1-(1.10)^{-7}}{0.10}=5{,}50{,}000\times4.8684=26{,}77{,}630$. If you round the factors to 3 or 4 digits your answer may differ by a few taka. That is fine.
:::

:::bn
সহজ ধারণা: আজকের ১০০ টাকা আর ৭ বছর পরের ১০০ টাকা সমান না। তাই ভবিষ্যতের প্রতিটা লাভকে $(1.10)^t$ দিয়ে ভাগ করে **আজকের দামে** আনো, সব যোগ করো, তারপর শুরুর খরচ বাদ দাও।

NPV **positive** মানে project লাভজনক, **negative** মানে না। PBP শুধু বলে টাকা কবে ফেরত আসবে, আর NPV বলে শেষ পর্যন্ত আসলেই লাভ হবে কি না।
:::
