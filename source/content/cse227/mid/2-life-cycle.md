---
title: System life cycle and the analyst
short: Life cycle
desc: The nine steps of analysis and design, and the roles, attributes and tools of a systems analyst
lead: Nine steps from an idea to a working system, and the person who guides it.
keys: SDLC SRS feasibility requirements determination hardware study implementation evaluation modification
---
## The nine steps {#steps} | 3–12
```sim cycle
```

| Step | What is done |
|---|---|
| **1. Requirements determination** | Managers agree on what is needed. Applications get priorities. High-priority ones are picked. |
| **2. Requirements specification** | Understand the existing system. List the applications. Discuss with users and write their requirements. The result is the **SRS** (system requirements specification). |
| **3. Feasibility analysis** | Set goals with numbers. Find alternatives. For each one, work out the people, time, money and equipment. Pick the best one within the limits. |
| **4. Final specifications** | State what the system would achieve. Improve the SRS, give it to the user and **reach agreement**. |
| **5. Hardware study** | Choose hardware and software from the response time, the volume of data and the frequency of reports. |
| **6. System design** | Logical design, objects, database, program specifications, implementation plan, test plan. |
| **7. System implementation** | Write programs, create the database, document, train users, trial run, test and accept. |
| **8. System evaluation** | Ask users if the system meets the requirements. List problems and suggest improvements. |
| **9. System modification** | Fix errors, add or delete features, tune, and keep monitoring. |

## How the steps connect {#cycle} | 13
It is a **cycle**. Evaluation finds new requirements, and the work starts again from there.

```fig boxes cap="What each step passes to the next"
alt Life cycle diagram with the output of each step
a "Requirements|determination" 0 0 134 46
b "Requirements|specification" 220 0 134 46
c "Feasibility|analysis" 440 0 134 46
d "Final|specifications" 440 100 134 46
e "Hardware|study" 440 200 134 46
f "System|design" 220 200 134 46 soft
g "System|implementation" 0 200 134 46 soft
h "System|evaluation" 0 300 134 46 warm
i "System|modification" 220 300 134 46 warm
a -> b : priorities
b -> c : SRS
c -> d : study
d -> e : needs
e -> f : config.
f -> g : test plan
g -> h : system
h -> i : feedback
i -> f : improve
```

## Roles of a systems analyst {#roles} | 14–18
| Role | What it means |
|---|---|
| **Defining requirements** | Interview users and find what they need |
| **Prioritizing requirements** | Get users to agree on what comes first |
| **Fact gathering** | Collect data, facts and opinions from managers *and* from lower-level users |
| **Analysis and evaluation** | Arrive at the right system |
| **Solving problems** | Turn vague needs into clear ones, suggest alternatives, put numbers on cost and benefit |
| **Drawing up specifications** | Write functional specifications that users and programmers understand, users accept, and that allow for change |
| **System design** | Objects, normalized database, test plan. The design must be **modular** so it can change. |
| **Evaluating systems** | Check the system after some time of use, plan regular checks, modify as needed |

## Attributes of a systems analyst {#attributes} | 19–21
| Attribute | Why it matters |
|---|---|
| **Knowledge of the organization** | Understands the users’ words and practices, and how management works |
| **Knowledge of computers and software** | Knows design tools and keeps up with new ones |
| **Good interpersonal relations** | Works in a team, leads small teams, connects users and programmers, motivates |
| **Ability to communicate** | Presents, writes reports, answers questions |
| **Analytical mind** | Solves problems, weighs trade-offs, has common sense and curiosity |
| **Breadth of knowledge** | Works for very different organizations |

## Tools {#tools} | 22
- [[data-flow-diagrams|Data flow diagrams]]
- [[process-specification#table|Decision tables]]
- A modelling language such as UML
- Normalization of databases
- Testing tools
- ISO and CMM procedure manuals

:::tip In the exam
Roles were asked in [[solved-fall-25#1b|Fall 25 Q1(b)]], attributes in [[solved-spring-26#1b|Spring 26 Q1(b)]], and the feasibility and final specification steps in [[solved-fall-26#1b|Fall 26 Q1(b)]]. Always connect each point to the system in the story.
:::
