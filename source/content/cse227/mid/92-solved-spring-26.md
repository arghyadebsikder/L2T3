---
title: Solved Mid: Spring 26
short: Spring 26
key: S26
meta: Batch 67 · 25 marks · 1 hour 30 minutes
paper: https://ourdiu.com/questions/833
desc: Smart Hospital: information types, analyst skills, sources with a sample form, DFD level 0 and 1, appointment tree and table
---
## 1(a) | 4 marks · CO1 | information-and-systems#types Four types of information, information-and-systems#levels Management levels
:::more The scenario (Smart Hospital Management System)
Most of the current Bangladeshi public hospitals deal with patient records, appointments, prescriptions, laboratory reports and billing in paper-based files and disconnected computer systems. Patients have to visit hospitals physically to make appointments, which causes long queues and overcrowding. Paper records cause losses in locating records, records being duplicated, lab reports taking long to appear, billing mistakes, and slow emergency response due to lack of real-time patient data access.

The Ministry of Health has decided to use a Smart Hospital Management System to enhance the quality of healthcare services. The system will digitize and integrate hospital operations into a unified platform. Patients will be able to book appointments online, and centralized Electronic Health Records will allow authorized medical staff to access accurate patient data instantly.

The system will combine laboratory and pharmacy services, allowing digital prescriptions, tracking bed availability in real-time, and prioritizing the emergency cases automatically. It will also produce analytical reports to keep track of hospital performance and disease patterns. To ensure data security, the system will implement role-based access control for doctors, nurses, lab technicians, pharmacists, billing officers, and administrators. Overall, Smart Hospital Management System is designed to improve efficiency, transparency, and quality in healthcare services of the state hospitals.
:::

:::ask
Identify and explain the operational, tactical and strategic information required for the Smart Hospital Management System (SHMS). Clearly describe how each type of information relates to different levels of hospital management structure.
:::

```fig pyramid
```

| Type | Management level | Information in the SHMS | Why this level needs it |
|---|---|---|---|
| **Operational** | Line level: doctors, nurses, lab technicians, pharmacists, billing officers | Today’s appointments, patient records, prescriptions, lab results, free beds, bills, emergency alerts | To treat patients today. Large in volume, detailed and highly structured. |
| **Tactical** | Middle level: department heads, hospital administrators | Weekly patient load per department, average waiting time, bed occupancy, medicine use, unpaid bills | To improve the service in the short term: add a doctor to a busy unit, reorder medicine. Summarized. |
| **Strategic** | Top level: hospital director, Ministry of Health | Disease patterns by season and region, yearly performance of hospitals, cost trends, need for new units | To plan for years: open a dengue unit, buy equipment, set the budget. Condensed and less structured. |

**How they connect:** the same data moves up and becomes smaller. A bill entered by a billing officer (operational) becomes part of a weekly income summary (tactical) and later a yearly budget trend (strategic).

:::bn
একটা পিরামিড ভাবো। নিচে কাজের মানুষ (doctor, nurse), তাদের দরকার **আজকের খুঁটিনাটি**। মাঝে department head, তার দরকার **সপ্তাহ বা মাসের সারাংশ**। উপরে ministry, তার দরকার **কয়েক বছরের ধারা**।

প্রশ্নে “management structure-এর সাথে সম্পর্ক” চেয়েছে, তাই প্রতিটা type-এর পাশে level-এর নাম লিখতেই হবে। Statutory চায়নি, তাই না লিখলেও চলবে।
:::

## 1(b) | 3 marks · CO1 | life-cycle#attributes Attributes of a systems analyst
:::ask
Explain how good interpersonal relations, effective communication skills, and analytical thinking ability of a System Analyst contribute to the successful development and implementation of the Smart Hospital Management System. Provide brief examples from the hospital context.
:::

| Attribute | How it helps | Hospital example |
|---|---|---|
| **Good interpersonal relations** | Works with very different people, builds trust, motivates staff who fear change, connects users and programmers | Senior nurses are used to paper files. The analyst listens to them, involves them in the trial run, and they later help to train others. |
| **Effective communication** | Asks the right questions, explains technical ideas in simple words, writes clear reports, answers queries | A doctor says “I need the record quickly”. The analyst turns it into a clear requirement: “the patient record opens within 3 seconds”. |
| **Analytical thinking** | Finds the real cause of a problem, compares alternatives, weighs cost and benefit | Lab reports are late. The analyst finds that the test is fast, but the paper waits hours for a messenger. The solution is to send results online, not to buy a new machine. |

**Together:** good relations bring honest information, communication makes it clear, and analysis turns it into the right design. If one is missing, the hospital may get a system that works but nobody uses.

:::bn
প্রতিটা গুণের জন্য তিনটা জিনিস লেখো: **গুণটা কী, কী কাজে লাগে, hospital-এর একটা উদাহরণ**। উদাহরণ না দিলে নম্বর কাটা যাবে, কারণ প্রশ্নে সরাসরি “brief examples” চেয়েছে।
:::

## 2 | 6 marks · CO2 | information-gathering#sources Sources, information-gathering#closed Kinds of closed question
:::ask
Identify different sources of information for gathering system requirements of the above system. Also specify appropriate information-gathering techniques for each source and justify your answer. If any survey form is required to collect information, then design the suitable sample form.
:::

| Source | Technique | Justification |
|---|---|---|
| Ministry of Health, hospital director | **Interview** | Few people. Goals, budget and policy need a deep discussion. |
| Doctors, department heads | **Interview** (structured) | Busy experts. A short prepared interview respects their time. |
| Nurses, lab technicians, pharmacists, billing officers | **Questionnaire**, then a few interviews | Many people with similar work. Easy to compare. |
| Patients | **Questionnaire** (survey form) | Very large number. They answer without fear, at the same time. |
| Reception, queue, emergency, laboratory | **On-site observation** | Shows real waiting time and how paper moves. |
| Registers, prescriptions, lab reports, bills | **Review of forms** | Shows which data is needed and what is duplicated. |
| Rules, existing software, other hospitals | **Review of literature and similar systems** | Avoids repeating mistakes and keeps the system within the rules. |

A survey form is needed for the **patients**, because there are too many of them to interview.

```html
<div class="ex" style="padding:18px 20px"><p class="t" style="text-align:center;font-size:19px">Patient Survey Form</p><p style="text-align:center;color:var(--mute);margin-top:0">Smart Hospital Management System. Your name is not required.</p>
<p><b>1.</b> Age: ________ &nbsp; Upazila: ______________</p>
<p><b>2.</b> Have you ever booked a doctor’s appointment online?<br>☐ Yes &nbsp; ☐ No</p>
<p><b>3.</b> How long did you wait to see the doctor last time?<br>☐ Under 30 min &nbsp; ☐ 30–60 min &nbsp; ☐ 1–2 hours &nbsp; ☐ More than 2 hours</p>
<p><b>4.</b> Which device do you use most?<br>☐ Smartphone &nbsp; ☐ Button phone &nbsp; ☐ Computer &nbsp; ☐ None</p>
<p><b>5.</b> Put these in order from 1 (most important) to 4:<br>__ Online appointment &nbsp; __ Lab report online &nbsp; __ Online payment &nbsp; __ Free bed information</p>
<p><b>6.</b> How satisfied are you with the present service?<br>Very bad &nbsp; 1 &nbsp; 2 &nbsp; 3 &nbsp; 4 &nbsp; 5 &nbsp; Very good</p>
<p><b>7.</b> What is the biggest problem you face in this hospital?<br>________________________________________</p>
<p style="text-align:center;color:var(--mute);margin-bottom:0">Thank you for your time.</p></div>
```

The form uses all five kinds of closed question (fill in the blank, yes/no, multiple choice, ranking, rating) and ends with one open question.

:::bn
৬ নম্বরের প্রশ্ন, তাই তিনটা অংশই চাই: **source, technique + কারণ, আর একটা নমুনা form**।

Form বানানোর সময় ছোট রাখো (৬-৮টা প্রশ্ন), উপরে শিরোনাম দাও, আর নানা ধরনের প্রশ্ন মিশিয়ে দাও: yes/no, multiple choice, ranking, rating। শেষে একটা open-ended প্রশ্ন রাখলে নতুন সমস্যা জানা যায়।
:::

## 3 | 6 marks · CO2 | data-flow-diagrams#method How to draw a DFD
:::ask
Draw the Level 0 (Context Diagram) and Level 1 Data Flow Diagram (DFD) for the Smart Hospital Management System. Clearly show the External Entities, Major Processes, Data Stores and Data Flows in your diagrams. Ensure that all elements are properly labelled and logically connected.
:::

### Level 0 · 2 marks
```dfd
size 900 620
p s "Smart hospital/management/system" @ 450 310 r=80
e p "Patient" @ 90 80
e d "Doctor" @ 450 45
e n "Nurse" @ 810 80
e l "Lab/technician" @ 90 310
e h "Pharmacist" @ 810 310
e b "Billing/officer" @ 90 540
e a "Administrator" @ 810 540
e m "Ministry of/Health" @ 340 580
e g "Emergency/staff" @ 570 580
p -> s : Booking, payment ;; gap=34 lx=30
s -> p : Confirmation, report, bill ;; gap=34 lx=-40 ly=4
d -> s : Diagnosis,/prescription ;; gap=36
s -> d : Patient/record ;; gap=36
n -> s : Bed and/patient status ;; side=-1 lx=30 ly=-2
s -> l : Test request ;; gap=36
l -> s : Test result ;; gap=36
s -> h : Prescription ;; gap=36
h -> s : Medicine issued ;; gap=36
b -> s : Payment entry ;; side=1 lx=-28
a -> s : User roles ;; gap=34 lx=-22 ly=4
s -> a : Performance report ;; gap=34 lx=40 ly=-4
s -> m : Disease pattern ;; side=-1 lx=-6
s -> g : Emergency alert ;; side=-1 lx=12
```

### Level 1 · 4 marks
```dfd
size 1000 860
e p "Patient" @ 75 150 h=200
e b "Billing officer" @ 75 330
e d "Doctor" @ 75 430
e l "Lab/technician" @ 75 550
e h "Pharmacist" @ 75 670
e n "Nurse" @ 75 770
e g "Emergency staff" @ 75 830
p p1 "1.0/Register,/log in" @ 330 75 r=42
p p2 "2.0/Book/appointment" @ 330 185 r=48
p p3 "3.0/Process/bill" @ 330 305 r=40
p p4 "4.0/Treat/patient" @ 330 430 r=42
p p5 "5.0/Run lab/test" @ 330 550 r=42
p p6 "6.0/Issue/medicine" @ 330 670 r=42
p p7 "7.0/Manage beds,/emergency" @ 330 795 r=52
s d1 "User file" @ 600 75
s d2 "Appointment file" @ 600 185
s d3 "Bill file" @ 600 305
s d4 "Health record" @ 600 430
s d5 "Lab report file" @ 600 550
s d6 "Medicine file" @ 600 670
s d7 "Bed file" @ 600 795
p p8 "8.0/Generate/reports" @ 820 430 r=48
e a "Administrator" @ 920 230
e m "Ministry of/Health" @ 920 620
p -> p1 : Registration ;; ay=-75
p -> p2 : Booking ;; gap=30 ay=35
p2 -> p : Confirmation ;; gap=30 by=35
p -> p3 : Payment ;; gap=30 ay=84 lx=14
p3 -> p : Bill ;; gap=30 by=84 lx=-12
b -> p3 : Payment entry ;; side=-1 ly=4
d -> p4 : Prescription ;; gap=30
p4 -> d : Patient record ;; gap=30
l -> p5 : Test result ;; gap=30
p5 -> l : Test request ;; gap=30
h -> p6 : Medicine issued ;; gap=30
p6 -> h : Prescription ;; gap=30
n -> p7 : Bed status
p7 -> g : Emergency alert ;; side=-1 ly=4
p1 -> d1 : User, role
p2 -> d2 : Appointment
p3 -> d3 : Bill, payment
p4 -> d4 : Diagnosis ;; gap=28
d4 -> p4 : History ;; gap=28
p5 -> d5 : Report
p6 -> d6 : Stock change
p7 -> d7 : Free beds
d2 -> p8 : Patient load ;; t=.32 lx=12
d3 -> p8 : Income ;; t=.32 lx=6
d4 -> p8 : Cases ;; t=.4
d5 -> p8 : Tests ;; t=.36 side=-1 lx=4
d6 -> p8 : Medicine/use ;; t=.2 side=-1 lx=26 ly=-24
d7 -> p8 : Bed use ;; t=.32 side=1 lx=28 ly=6
p8 -> a : Performance/report ;; side=1 lx=-88
a -> p1 : User roles ;; via=920,20 via=330,20 t=.5 ly=-2
p8 -> m : Disease/pattern ;; side=1 lx=-74
```

:::note Why patient reports go through 4.0 and 5.0
To keep the drawing readable, the lab report reaches the patient through the health record that the doctor opens. In your answer you may add a direct arrow “Report” from 5.0 to Patient.
:::

:::bn
প্রথমে গল্প থেকে **কারা** (Patient, Doctor, Nurse, Lab technician, Pharmacist, Billing officer, Administrator, Ministry) আর **কী কী কাজ** (appointment, treatment, lab, pharmacy, bed, billing, report) আলাদা করো।

Level 0-তে সবাই একটা গোলের চারপাশে। Level 1-এ **বামে মানুষ, মাঝে process, ডানে file**। Security-র কথা এসেছে, তাই login/role এর process রাখতে ভুলো না। প্রতিটা তীরে নাম লেখো।
:::

## 4(a) | 3 marks · CO2 | process-specification#tree Decision tree
:::ask
When a patient attempts to book an appointment through the online portal, the system follows these rules:

When a patient logs in, the system first verifies whether the patient is registered. If the patient is not registered, the system prompts for registration before proceeding. If registered, the system checks the availability of the selected doctor. If the doctor is unavailable, the system suggests alternative available time slots. If the doctor is available, the system checks whether the patient has any unpaid bills. If unpaid bills exist, payment must be completed before confirming the appointment. If there are no unpaid bills, the system confirms the appointment and updates the doctor’s schedule. If the appointment is marked as an emergency case, the system bypasses normal scheduling and immediately notifies emergency medical staff.

Draw a Decision Tree representing the appointment booking logic of the system.
:::

An emergency **bypasses normal scheduling**. So it must be checked *before* the doctor’s schedule and the unpaid bills.

```tree table=s26-t
Patient/registered?
  No -> =Ask to register first
  Yes -> Emergency/case?
    Yes -> =Notify emergency/staff at once
    No -> Doctor/available?
      No -> =Suggest other/time slots
      Yes -> Unpaid/bills?
        Yes -> =Complete the/payment first
        No -> =Confirm and update/doctor’s schedule
```

:::note Another correct order
You may test “Emergency case?” first, even before registration. Then write that assumption above the tree. The rule says registration is checked *first*, so this answer keeps that order.
:::

:::bn
ফাঁদটা শেষ বাক্যে। Emergency-র কথা শেষে লেখা থাকলেও tree-তে সেটা **আগে** বসাতে হবে, কারণ emergency হলে doctor free আছে কি না বা bill বাকি আছে কি না, এসব দেখা হয় না।
:::

## 4(b) | 3 marks · CO2 | process-specification#table Decision table
:::ask
Construct a Decision Table based on the decision tree developed.
:::

```dtable id=s26-t
c Patient is registered | N | Y | Y | Y | Y
c Emergency case | - | Y | N | N | N
c Doctor is available | - | - | N | Y | Y
c Patient has unpaid bills | - | - | - | Y | N
a Ask to register | X | | | | 
a Notify emergency staff | | X | | | 
a Suggest other time slots | | | X | | 
a Ask to complete the payment | | | | X | 
a Confirm the appointment | | | | | X
a Update the doctor’s schedule | | | | | X
```

**Check:** $8+4+2+1+1=16=2^4$ combinations, so every case is covered.

:::bn
উপরের চারটা row হলো শর্ত, নিচের গুলো কাজ। Rule 5-এ একসাথে **দুইটা X** আছে, কারণ appointment confirm হলে schedule-ও update হয়। এক rule-এ একাধিক action থাকতে পারে।
:::
