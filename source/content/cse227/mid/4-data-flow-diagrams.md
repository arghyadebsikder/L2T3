---
title: Data flow diagrams
short: DFD
desc: Symbols, rules, levels 0, 1 and 2, and fourteen solved systems from class, slides and the practice sheet
lead: One picture that shows where data comes from, what happens to it, where it is kept, and who gets the result.
keys: dfd context diagram level 0 level 1 external entity process data store data flow logical physical hotel hospital railway food ordering college pizza furniture
---
## What a DFD shows {#what} | 3–5
A **data flow diagram** shows how data moves through a system and how it is changed on the way. It tells you:

- which information goes in and who gives it
- which information comes out and who gets it
- what has to be stored

It does **not** show the order of events, timing or decisions. That is the job of a [[process-specification|process specification]].

## Four symbols {#symbols} | 6–10
```dfd
size 640 190
static
e a "External/entity" @ 80 70 w=104 h=56
p b "Process" @ 240 70 r=40
s c "Data store" @ 400 70 w=112 h=40
p z1 " " @ 505 70 r=1
p z2 " " @ 620 70 r=1
z1 -> z2 : data flow
alt The four DFD symbols: rectangle, circle, two parallel lines and arrow
```

| Symbol | Drawn as | Meaning | Examples |
|---|---|---|---|
| **External entity** | Rectangle | A person, device or other system that gives or takes data. It is outside the system. | Customer, sensor, bank |
| **Process** | Circle | Changes input into output. Name it with a **verb**. | Compute tax, format report |
| **Data store** | Two parallel lines | Data kept for later | Order file, patient records |
| **Data flow** | Arrow | Data that moves. Name it with a **noun**. | Order, receipt, report |

A tiny example: the process takes the base and the height and gives the area.

```dfd
size 520 130
e u "User" @ 60 65
p c "Compute/triangle/area" @ 260 65 r=46
e d "Display" @ 460 65
u -> c : base
u -> c : height
c -> d : area
```

## Rules and tips {#rules} | 11
1. Every process has **at least one input and one output**.
2. Every data store has at least one flow in and one flow out.
3. Data must go **through a process** to reach a store.
4. Every process leads to another process, a store or an entity.

| Wrong | Why | Fix |
|---|---|---|
| Entity → entity | Outside the system, so it is not our business | Leave it out |
| Entity → store | Nobody checks the data | Put a process in between |
| Store → store | Data cannot move by itself | Put a process in between |
| Process with only inputs | Data disappears | Add an output |
| Process with only outputs | Data appears from nothing | Add an input |

## Levels {#levels} | 12–19
| Level | Shows |
|---|---|
| **0** (context diagram) | The whole system as **one** process, with all external entities. No data stores. |
| **1** | The main sub-processes, the data stores and the flows between them |
| **2** | One process of level 1 in more detail |
| 3 and more | Possible but rare. Too complex to read. |

**Balancing:** every flow between the system and an entity in level 0 must appear again in level 1.

### Hotel reservation, level 0
```dfd
size 660 220
e g "Guest" @ 60 110 w=84 h=150
p h "Hotel/reservation" @ 330 110 r=64
e a "Admin" @ 600 110 w=84 h=150
g -> h : Cancellation form ;; gap=44
g -> h : Reservation form ;; gap=44
h -> g : Room information ;; gap=44
a -> h : Hotel information ;; gap=44
h -> a : Reservation and/cancellation info ;; gap=44
h -> a : Guest and waiting info ;; gap=44
```

### Hotel reservation, level 1
```dfd
size 860 460
e g "Guest" @ 60 210
p r "Reservation/process" @ 300 210 r=52
p q "Enquiry" @ 300 370 r=42
s f "Reservation file" @ 300 80
p s "Room/selection" @ 560 120 r=44
p t "Report to/admin" @ 560 260 r=44
s h "Hotel info file" @ 560 400
p u "Update/hotel info" @ 780 400 r=46
e a "Admin" @ 790 240
g -> r : Reservation or/cancellation form
g -> q : Question ;; side=1
q -> r : Room is free ;; side=1
r -> f : New booking ;; gap=36
f -> r : Old bookings ;; gap=36
r -> s : Confirmed guest ;; lx=10
s -> g : Room information ;; via=560,24 via=60,24 ly=-2
r -> t : Booking list ;; side=-1 lx=-6 ly=2
t -> a : Reservation, guest/and waiting info ;; ly=-2
a -> u : Hotel information ;; side=-1
u -> h : Changes
q -> h : Search ;; gap=26
h -> q : Room list ;; gap=26
```

:::fix What the slide leaves out
On the slide, *Room selection* and *Report to admin* have no output, and the admin is missing. That breaks rule 1 and the balancing rule, so the missing flows are added here.
:::

### Level 2
Take one process, for example *Reservation process*, and open it: search rooms → confirm or put on the waiting list → cancel → update the reservation table. The slide does this with separate circles for *Searching*, *Confirmation*, *Waiting* and *Cancellation*.

```dfd
size 760 330
p s "Search/rooms" @ 90 130 r=42
p c "Confirm" @ 300 60 r=40
p w "Waiting/list" @ 300 220 r=40
p x "Cancel" @ 680 240 r=38
s r "Reservation table" @ 670 60
s t "Waiting table" @ 100 290
p m "Select/room" @ 500 160 r=40
s -> c : Room found
s -> w : No room ;; side=-1
c -> r : Booking
w -> t : Guest name ;; side=-1 lx=10
c -> m : Booked guest ;; side=1 lx=22
x -> r : Remove booking ;; side=-1
x -> m : Free room ;; side=-1 lx=-4 ly=2
w -> m : Next in line ;; ly=-2
cap Level 2 of the reservation process
```

## How to draw one in the exam {#method} | 11–17
```flow
**Underline nouns** in the story: people and organizations outside are entities, things that are kept are stores
**Underline verbs:** these are the processes
Draw level 0: one circle, all entities around it, name every arrow
Split the circle into 4 to 7 processes for level 1. Number them 1.0, 2.0, 3.0 …
Add the stores and connect them only to processes
Check the rules: input and output for every process, and the same outside flows as level 0
```

## Logical and physical DFD {#logical} | 20–21
| | Logical DFD | Physical DFD |
|---|---|---|
| Shows | *What* the business does | *How* the system does it |
| Processes are | Business activities | Programs and manual procedures |
| Flows are | Information in business terms | Real documents and forms |
| Example | “sales order” → Validate sales order → “valid sales order” | “AZ104 form” → Bill checks form → “checked AZ104 form” |

## Class example: food ordering {#food} | Class DFDs
### Level 0
```dfd
size 660 250
e c "Customer" @ 70 125
p s "Food/ordering/system" @ 310 125 r=60
e k "Kitchen" @ 570 50
e m "Restaurant/manager" @ 570 200
c -> s : Food order ;; gap=36
s -> c : Receipt ;; gap=36
s -> k : Order to cook
s -> m : Report and bill ;; side=-1
```

### Level 1
```dfd
size 740 520
e c "Customer" @ 70 80
p a "1.0/Process/order" @ 330 80 r=48
e k "Kitchen" @ 620 80
p b "2.0/Update sold/items" @ 160 250 r=50
p d "3.0/Update/inventory" @ 500 250 r=50
s f "Sold item file" @ 160 400
s g "Inventory file" @ 500 400
p r "4.0/Generate/report" @ 330 400 r=48
e m "Restaurant/manager" @ 330 495
c -> a : Food order ;; gap=36
a -> c : Receipt ;; gap=36
a -> k : Order to cook
a -> b : Sold items ;; side=1 lx=-26
a -> d : Ingredients used ;; side=1 lx=34 ly=6
b -> f : Daily sales
d -> g : Stock change
f -> r : Sales ;; ly=-2
g -> r : Stock ;; ly=-2
r -> m : Report, bill
```

## Class example: hospital {#hospital} | Class DFDs
### Level 0
```dfd
size 640 290
e p "Patient" @ 70 90
p s "Hospital/management/system" @ 320 90 r=64
e d "Doctor" @ 570 90
e a "Admin" @ 320 260
p -> s : Symptoms ;; gap=40
s -> p : Medicine and/suggestion ;; gap=40
s -> d : Registered case ;; gap=40
d -> s : Prescription, fees ;; gap=40
s -> a : Payment info ;; gap=36
a -> s : Invoice,/changes ;; gap=36
```

The class diagram has no admin in level 0, although the admin appears in level 1. It is added here so that both levels match.

### Level 1
```dfd
size 880 600
e pt "Patient" @ 60 100
p a "1.0/Specify/symptoms" @ 250 100 r=48
p b "2.0/View/diseases" @ 470 100 r=46
s ds "Disease file" @ 700 60
p c "3.0/Maintain/system" @ 700 220 r=46
e ad "Admin" @ 820 390
s md "Medicine file" @ 800 130
p m "4.0/Manage/prescription" @ 470 310 r=50
s rp "Report file" @ 230 260
e dr "Doctor" @ 230 430
p bl "5.0/Process/bill" @ 470 520 r=46
s bf "Bill file" @ 230 545
pt -> a : Symptoms ;; gap=30
a -> pt : Valid or not ;; gap=30
a -> b : Disease ;; gap=30
b -> a : Available? ;; gap=30
b -> ds : Search ;; gap=24
ds -> b : Details ;; gap=24
b -> c : Not listed ;; side=1 lx=6
c -> md : Update ;; side=-1
b -> m : Disease
m -> pt : Medicine and/suggestion ;; t=.5 side=1 ly=2 lx=34 bx=-16 by=8
m -> rp : Test report ;; side=-1 lx=10
m -> dr : Registered case ;; gap=30 lx=-8
dr -> m : Prescription ;; gap=30
dr -> bl : Fees ;; side=-1 lx=-4
bl -> bf : Bill
bl -> ad : Payment info ;; gap=30
ad -> bl : Invoice ;; gap=30
ad -> c : Changes ;; side=1 lx=10
```

## More class examples {#more-class} | Class DFDs
:::more Railway reservation system
**Level 0**

```dfd
size 700 260
e p "Passenger" @ 70 130 w=100 h=170
p s "Railway/reservation/system" @ 350 130 r=66
e a "Admin" @ 630 130 w=90 h=170
p -> s : Registration ;; gap=36
p -> s : Reservation, cancellation ;; gap=36
p -> s : Payment ;; gap=36
s -> p : Train and seat info ;; gap=36
a -> s : Schedule and seats ;; gap=44
s -> a : Booking and/cancellation info ;; gap=44
s -> a : Payment info ;; gap=44
```

**Level 1**

```dfd
size 780 590
e p "Passenger" @ 70 290 w=100 h=70
p a "1.0/Check/user" @ 260 80 r=44
p b "2.0/Reserve/seat" @ 330 230 r=46
p c "3.0/Cancel/booking" @ 330 390 r=46
p d "4.0/Manage/schedule" @ 560 310 r=48
s u "User file" @ 500 80
s r "Reservation file" @ 600 180
s x "Cancellation file" @ 330 530
s t "Train and seat file" @ 570 480
e ad "Admin" @ 730 310
p -> a : Registration,/login ;; side=1 lx=-10
a -> u : New user ;; gap=24
u -> a : User data ;; gap=24
a -> b : Valid user ;; side=-1
p -> b : Reservation, payment ;; gap=34 ly=-2 lx=-4
b -> p : Train and seat info ;; gap=34 lx=8
p -> c : Cancellation ;; side=-1 lx=-4 ly=3
b -> r : Booking ;; ly=-2
c -> x : Cancelled ticket
c -> d : Free seat ;; side=-1 lx=10
b -> d : Seat taken ;; lx=12 ly=2
d -> t : Update ;; gap=30
t -> d : Seats ;; gap=30
ad -> d : Schedule ;; gap=34
d -> ad : Booking,/payment info ;; gap=34 ly=-2
```
:::

:::more College management system
**Level 0**

```dfd
size 680 310
e s "Student" @ 70 90
p c "College/management/system" @ 340 110 r=66
e f "Faculty" @ 610 90
e a "Admin" @ 340 280
s -> c : Admission form ;; gap=38
c -> s : Course and result ;; gap=38
f -> c : Marks, attendance ;; gap=38
c -> f : Class list ;; gap=38
a -> c : Course details ;; gap=30
c -> a : Reports ;; gap=30
```

**Level 1**

```dfd
size 800 520
e s "Student" @ 60 110
p a "1.0/Enroll/student" @ 250 110 r=44
s sf "Student file" @ 480 50
p b "2.0/Manage/courses" @ 480 170 r=46
s cf "Course file" @ 710 110
e ad "Admin" @ 710 230
p c "3.0/Record/grades" @ 250 300 r=44
s gf "Grade file" @ 60 300
p d "4.0/Record/attendance" @ 480 350 r=48
s af "Attendance file" @ 710 350
e f "Faculty" @ 360 480
s -> a : Admission form ;; gap=30
a -> s : Enrolled course ;; gap=30
a -> sf : Student data ;; ly=-2
a -> b : Student list ;; ly=2 side=-1
b -> cf : Course ;; ly=-2
ad -> b : Course details ;; gap=30 lx=4
b -> ad : Reports ;; gap=30 lx=-4
b -> d : Class list
c -> gf : Grade
f -> c : Marks ;; side=-1 lx=-6
f -> d : Attendance ;; gap=28 lx=24
d -> f : Class list ;; gap=28 lx=-20
d -> af : Record
c -> s : Result ;; side=1 lx=-2
```
:::

## Slide exercises {#slide-ex} | 22–25
Four stories from the slides with one possible solution each.

:::more 1. University admission
Mark sheets and fees are checked in the Registrar’s office. Valid applications go to the department, which admits, puts on a waiting list, or rejects. The Registrar’s office informs the applicant.

```dfd
size 760 360
e a "Applicant" @ 70 90
p c "1.0/Check mark/sheet, fee" @ 280 90 r=50
p d "2.0/Check/in detail" @ 520 90 r=46
s l "Admission list" @ 690 200
p e "3.0/Send/letter" @ 420 270 r=44
a -> c : Application ;; gap=34
c -> a : Rejected at once ;; gap=34
c -> d : Valid application
d -> l : Admit, wait,/reject ;; side=1 lx=22 ly=8
l -> e : Decision ;; side=-1
e -> a : Letter ;; side=1
```
:::

:::more 2. Magazine subscription
First reminder two months before the end, second one after a month, and the name is removed if nothing arrives up to two weeks before the end.

```dfd
size 760 440
s f "Subscriber file" @ 380 40
p a "1.0/Check:/2 months left" @ 140 170 r=54
p b "2.0/Check:/1 month left" @ 380 210 r=54
p c "3.0/Check:/2 weeks left" @ 620 170 r=54
e s "Subscriber" @ 380 400
f -> a : Expiry dates ;; side=1 lx=-14
f -> b : Expiry dates
f -> c : Expiry dates ;; side=-1 lx=-20 ly=10
c -> f : Remove name ;; off=26 lx=30 ly=8
a -> s : First reminder ;; side=-1 lx=-44 ly=4
b -> s : Second/reminder ;; t=.35
c -> s : Notice of removal ;; side=-1 lx=54 ly=4
```
:::

:::more 3. Payroll
The first clerk adds allowances to the basic pay, the second subtracts deductions, the third writes cheques and the total.

```dfd
size 820 330
e o "Office" @ 60 90
p g "1.0/Calculate/gross pay" @ 250 90 r=48
p n "2.0/Calculate/net pay" @ 500 90 r=48
p w "3.0/Write pay/cheque" @ 710 230 r=48
s a "Allowance file" @ 250 260
s d "Total pay file" @ 480 290
e e "Employee" @ 750 40
o -> g : Employee list,/basic pay
a -> g : Allowance/for the slab
g -> n : Gross pay slip
o -> n : Deductions ;; via=60,20 via=500,20 t=.55 ly=-2
n -> w : Net pay slip ;; side=1 lx=30 ly=6
w -> e : Cheque ;; side=1
w -> d : Total paid ;; side=-1
```
:::

:::more 4. Teacher load
The teacher’s class load and the supervised projects are added to a total weekly load. The VC justifies it and it goes back to the teacher.

```dfd
size 800 330
e t "Teacher" @ 70 100
p a "1.0/Calculate/class load" @ 270 100 r=48
p b "2.0/Calculate/total load" @ 510 100 r=48
s s "Routine file" @ 270 270
p c "3.0/Justify/load" @ 700 230 r=44
e v "VC" @ 740 60
t -> a : Class schedule
a -> b : Class load
t -> b : Projects ;; via=70,24 via=510,24 t=.55 ly=-2
a -> s : Routine
b -> c : Total load ;; side=-1 lx=-12 ly=0
v -> c : Approval ;; side=1
c -> t : Approved load ;; via=700,310 via=70,310 t=.42 ly=-2
```
:::

## Practice sheet {#practice} | Practice sheet
:::more 1. Tamim Furniture
**Level 0**

```dfd
size 680 250
e c "Customer" @ 70 125 w=94 h=120
p s "Furniture/order/system" @ 340 125 r=62
e w "Warehouse" @ 610 60
e m "Management" @ 610 200
c -> s : Order details ;; gap=36
c -> s : Payment ;; gap=36
s -> c : Status message, bill ;; gap=36
s -> w : Shipping order ;; ly=-2
s -> m : Reports ;; side=-1
```

**Level 1**

```dfd
size 800 520
e c "Customer" @ 70 110
p a "1.0/Take/order" @ 280 110 r=44
s o "Order file" @ 280 260
p b "2.0/Check/stock" @ 500 110 r=44
s k "Stock file" @ 700 60
p d "3.0/Create/shipping order" @ 500 280 r=54
e w "Warehouse" @ 720 280
p f "4.0/Process/payment" @ 280 420 r=46
s y "Payment file" @ 90 480
p r "5.0/Generate/reports" @ 510 430 r=46
e m "Management" @ 720 430
c -> a : Furniture ID,/customer ID,/phone, e-mail ;; ly=-3
a -> b : Order
a -> o : New order
k -> b : Stock level ;; ly=-2
b -> c : Status message ;; via=500,22 via=70,22 t=.5 ly=-2
b -> d : Items in stock
d -> w : Shipping order
c -> f : Payment ;; gap=30 lx=20 t=.26
f -> c : Bill ;; gap=30 lx=-14
f -> y : Payment data ;; side=-1 lx=22
o -> r : Orders ;; side=-1 lx=-20 ly=6
r -> m : Reports
```
:::

:::more 2. Perfect Pizza
**Level 0**

```dfd
size 700 280
e c "Customer" @ 70 140 w=94 h=130
p s "Pizza/order/system" @ 350 140 r=60
e k "Cook" @ 630 50
e d "Driver" @ 630 140
e m "Manager" @ 630 235
c -> s : Phone number ;; gap=44
c -> s : Order ;; gap=44
s -> k : Order to cook ;; ly=-2 lx=-6
s -> d : Receipt, coupon
s -> m : Weekly totals ;; side=-1 lx=-8
```

**Level 1**

```dfd
size 820 540
e c "Customer" @ 70 160
p a "1.0/Find/customer" @ 280 70 r=44
s f "Customer file" @ 520 40
p b "2.0/Take/order" @ 280 230 r=44
e k "Cook" @ 280 380
p t "3.0/Calculate/total" @ 500 230 r=46
s o "Sales file" @ 500 390
p r "4.0/Print receipt,/coupon" @ 720 160 r=50
e d "Driver" @ 740 300
p w "5.0/Make weekly/report" @ 720 430 r=50
e m "Manager" @ 720 520 h=30
c -> a : Phone number ;; ly=-2 lx=-10
f -> a : Name, address,/last order ;; ly=2 side=-1
a -> b : Customer details
c -> b : Pizza, wings ;; side=-1 ly=4
b -> k : Order to cook
b -> t : Items
t -> o : Sale
t -> r : Total with tax/and delivery ;; ly=-4 lx=-8
r -> d : Receipt,/coupon ;; side=1
o -> w : This and last/year’s sales ;; side=-1 ly=4
w -> m : Totals
```
:::

:::more 3. Mail order catalogue
**Level 0**

```dfd
size 660 220
e c "Customer" @ 80 110 w=100 h=160
p s "Mail order/system" @ 420 110 r=64
c -> s : Order (phone, fax, e-mail) ;; gap=40
c -> s : Payment ;; gap=40
s -> c : Catalogue ;; gap=40
s -> c : Goods, invoice, receipt ;; gap=40
```

**Level 1**

```dfd
size 780 440
e c "Customer" @ 80 210 w=100 h=90
p a "1.0/Send/catalogue" @ 330 60 r=44
s p "Product file" @ 600 60
p b "2.0/Take/order" @ 330 190 r=42
s o "Order file" @ 600 190
p d "3.0/Send goods/and invoice" @ 520 320 r=54
p e "4.0/Receive/payment" @ 240 380 r=46
s y "Payment file" @ 470 415
p -> a : Products
a -> c : Catalogue ;; side=1 lx=-8
c -> b : Order
b -> o : Order data
o -> d : Order to send ;; side=-1 lx=14
d -> c : Goods, invoice,/delivery note ;; side=-1 t=.36 ly=-7 lx=-14
c -> e : Payment ;; gap=34 lx=22
e -> c : Receipt ;; gap=34 lx=-18
e -> y : Payment data ;; side=-1
```
:::

:::tip In the exam
Level 0 and level 1 together carry 6 to 7 marks: [[solved-fall-26#3|Fall 26 Q3]], [[solved-spring-26#3|Spring 26 Q3]], [[solved-fall-25#2b|Fall 25 Q2(b)]]. There is no single right diagram. Marks come from complete entities, named arrows, numbered processes and stores that connect only to processes.
:::
