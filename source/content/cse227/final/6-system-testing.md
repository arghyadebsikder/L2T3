---
title: System testing
short: Testing
desc: Error, fault and failure, testing levels and process, types of system tests, test case design, white, black and grey box, quality factors
lead: Testing means trying to break your own system before the customer does.
keys: test case test data boundary value black box white box grey box regression stress load performance reliability robustness SQA quality assurance bug fault error failure manual testing
---
## Error, fault, failure {#words} | 3
| Word | Meaning | Example |
|---|---|---|
| **Error** | a mistake made by a person of the development team, in any phase | the programmer writes `>` instead of `>=` |
| **Fault / bug** | the wrong condition inside the system that can cause a failure | the wrong comparison in the program |
| **Failure** | the system cannot do what its specification says | a fee paid exactly on the 10th gets a late fine |

```fig boxes
size 480 52
a "Error|by a person" 0 2 124 48
b "Fault or bug|in the program" 178 2 124 48 warm
c "Failure|seen by the user" 356 2 124 48
a -> b : causes
b -> c : causes
```

## What is system testing? {#what} | 4–5
**Testing** checks the functionality and correctness of software against the user’s requirements, to improve its quality and reliability. It is expensive, takes time and must be planned.

**System testing** is the level where the **complete and integrated** software is tested.

```fig boxes
size 620 60
a "Unit testing|one part" 0 4 114 50
b "Integration testing|parts together" 144 4 142 50
c "System testing|the whole system" 316 4 126 50 acc
d "Acceptance testing|by the customer" 472 4 148 50
a -> b
b -> c
c -> d
```

## The process {#process} | 6–7
```fig boxes cap="If the test is not successful, it is done again (retest)"
size 620 150
a "1 Set up the|test environment" 0 0 134 50 soft
b "2 Create|test cases" 162 0 134 50 soft
c "3 Create|test data" 324 0 134 50 soft
d "4 Execute|test cases" 486 0 134 50 acc
e "5 Report|defects" 486 96 134 50 soft
f "6 Regression|testing" 324 96 134 50 soft
g "7 Log and fix|defects" 162 96 134 50 soft
h "8 Retest" 0 96 134 50 soft
a -> b
b -> c
c -> d
d -> e
e -> f
f -> g
g -> h
```

| Step | What happens |
|---|---|
| Test environment | a safe copy of the system, close to the real one |
| Test cases | what to test and what should happen |
| Test data | the values to type |
| Execute | run the cases, write down the actual result |
| Defect reporting | every difference is a defect |
| Regression testing | check that nothing else was broken |
| Log defects | record and fix them |
| Retest | run the failed cases again |

## Types of system tests {#types} | 8–10
| Test | Question |
|---|---|
| **Basic** | Can it be installed, configured and started? |
| **Functionality** | Does every required function work? |
| **Robustness** | Does it recover from wrong input and other failures? |
| **Inter-operability** | Does it work with products of other companies? |
| **Performance** | How fast is it? (response time, throughput) |
| **Scalability** | How far can users, places and resources grow? |
| **Stress** | Where is its limit, and how does it fail there? |
| **Load and stability** | Does it stay stable for a long time under **full** load? |
| **Reliability** | How long does it work without a failure? |
| **Regression** | Do old functions still work after a change? |
| **Documentation** | Are the user guides correct and usable? |
| **Regulatory** | Does it follow laws and standards? (only named on the slide) |

:::tip Performance, load or stress?
**Performance:** how fast? **Load:** normal full traffic for a long time. **Stress:** more traffic than it was built for, until it breaks.
:::

```sim testtype
```

## Rules {#rules} | 11
- Test against the **requirements of the user**. Understand the business logic first.
- Write the test plan as early as possible.
- Let a **third party** test, not the programmer.
- Freeze the software while it is tested (the slide says “static software”).
- Test **valid and invalid** input.
- Review the tests to reduce the cost.
- Use both static testing (reading) and dynamic testing (running).
- Write down test cases and results.

## Test case design {#cases} | 12–14
A test case says what to type, what should happen and what really happened.

**Slide example:** is an integer $a$ in the range [1, 100] a prime number?

| Test ID | Input $a$ | Expected output | Actual output | Status |
|---|---|---|---|---|
| 1 | 100 | not a prime number | not a prime number | Pass |
| 2 | 2 | prime number | prime number | Pass |

Better: also test 1 (not prime, lower edge), 97 (prime near the upper edge), **0** and **101** (outside the range) and “abc” (not a number).

:::fix
Slide 12 prints the range as “91,100]”. It is **[1, 100]**, because test 2 uses the input 2.
:::

**Four kinds of cases**

| Kind | Idea | Example: password of at least 8 characters |
|---|---|---|
| **Valid** (positive) | normal, correct data | Rafi@2026 |
| **Invalid** (negative) | wrong data, must be refused | rafi2026 (no capital, no symbol) |
| **Boundary** | values at the edge | exactly 7, 8 and 9 characters |
| **Exception** | something goes wrong outside | the payment gateway does not answer |

Most bugs sit at the edges. Try your own range:

```sim bva
```

**Table for the exam**

| Column | Write |
|---|---|
| Test ID | TC-01, TC-02 … |
| Description | what is tested, in a few words |
| Test data | the exact values |
| Expected result | what the system should do |
| Actual result | what it did |
| Status | Pass or Fail |

The slide’s template also has priority, module name, tester, date, pre-condition (“user has a valid account”) and post-condition (“the login is saved”).

## Manual testing {#manual} | 13
```fig boxes cap="The six steps of manual testing"
size 620 140
a "1 Requirement|analysis" 0 0 150 46
b "2 Test plan|creation" 235 0 150 46
c "3 Test case|creation" 470 0 150 46
d "4 Test case|execution" 470 90 150 46 acc
e "5 Defect|logging" 235 90 150 46
f "6 Defect fix and|re-verification" 0 90 150 46
a -> b
b -> c
c -> d
d -> e
e -> f
f -> a
```

## White, black and grey box {#boxes} | 15–18
| | White box | Black box | Grey box |
|---|---|---|---|
| Also called | clear box, glass box, structural | behavioural | – |
| Looks at | the inside: code and structure | only input and output | input and output, with **partial** knowledge of the inside |
| Who | programmers | testers, users | testers who know the design |
| Example | run every branch of an `if` | log in with a wrong password | check the page and also the row in the database |

$$ \text{black box}+\text{white box}=\text{grey box} $$

## Quality assurance {#sqa} | 19–20
**Objectives of SQA**

1. Watch the development process and the final software.
2. Make sure the standards and procedures of the management are followed.
3. Tell groups and people about SQA activities and results.
4. Bring problems that the team cannot solve to the upper management.
5. Find and fix deficiencies in the product, the process or the standards.

**Seven factors of system quality**

| Factor | Means | How it helps a banking app |
|---|---|---|
| **Correctness** | does what was specified | the balance is always right |
| **Reliability** | works for a long time without failure | no transaction is lost |
| **Efficiency** | uses little time and memory | fast even on payday |
| **Usability** | easy to learn and use | fewer mistakes by customers |
| **Maintainability** | easy to repair and change | security holes are closed quickly |
| **Testability** | easy to test | login and payment can be checked again after every change |
| **Portability** | runs on other systems | Android and iPhone |

## Quiz questions {#quiz} | Quiz 2 and 3
:::more Quiz 2(a): five test cases for a course registration system
| Test ID | Scenario and test data | Expected output |
|---|---|---|
| TC-01 | Log in with ID 261-15-101 and the correct password | The dashboard opens |
| TC-02 | Log in with the correct ID and a wrong password | “ID or password is wrong”, no login |
| TC-03 | Open “Available courses” | List of courses with section, time and free seats |
| TC-04 | Register for CSE227, section A (3 seats free) | “Registered”, free seats become 2 |
| TC-05 | Register for a section with 0 free seats | “Section is full”, nothing is saved |

Two more good ones: register for two courses at the same time of day (“time clash”), and check the status page after registration (“CSE227: registered”).
:::

:::more Quiz 3 Question 2: five problems of an online exam system
**a) Which test finds which problem?**

| Problem | Test type | Why |
|---|---|---|
| 1. Crash with 5,000 logins at once | **Stress test** (and load) | it pushes the system to its limit |
| 2. Works on Chrome, fails on Firefox and Safari | **Inter-operability test** | it checks the work with other companies’ products |
| 3. Unauthorized users can see results | **Functionality test** (security) | access control is a required function and does not work |
| 4. Results take over 15 seconds | **Performance test** | it measures the response time |
| 5. Answers lost during submission | **Reliability** and **robustness test** | the system must not lose data when something fails |

**b) Priority**

| Rank | Problem | Reason |
|---|---|---|
| 1 | 5. Answers lost | the exam becomes worthless, cannot be repaired later |
| 2 | 3. Unauthorized access | private data leaks, legal trouble |
| 3 | 1. Crash at login | nobody can start the exam |
| 4 | 4. Slow results | annoying, but the data is safe |
| 5 | 2. Other browsers | students can use Chrome for now |

**Process before release:** set up a test environment → write test cases → prepare test data (5,000 test users) → execute → report defects → fix → regression test → retest. Release only when all cases with rank 1 to 3 pass.
:::

:::bn
Test case লেখার সহজ নিয়ম: প্রথমে একটা **ঠিক** data দাও, তারপর একটা একটা করে **ভুল** করো। একসাথে দুইটা ভুল দিও না, তাহলে বোঝা যাবে না কোনটার জন্য error এলো।

**Boundary** মানে ঠিক কিনারার মান। নিয়ম যদি হয় “10 তারিখের পরে late fine”, তাহলে পরীক্ষা করো 9, **10** আর **11** তারিখ। বেশিরভাগ bug এখানেই লুকিয়ে থাকে।

পরীক্ষায় table-এর column গুলো প্রশ্নে যেভাবে চেয়েছে ঠিক সেভাবে দেবে।
:::
