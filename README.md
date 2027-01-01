<div align="center">

# Level 2 Term 3 CSE 69 Batch

**The whole semester in one place.**<br>
Lessons, simulations and solved past papers for CSE at Daffodil International University.

### [Open the website → l2t3.arghya.online](https://l2t3.arghya.online)

⭐ If it saves you one stressful night, please give it a star.

</div>

![Home page](.github/images/home.png)

## Why

It is 11 PM and you finally feel like studying. One PDF is in the classroom, one is in Drive, and the old questions are lost in a group chat. By the time you find everything, the mood is gone.

So here is everything in one place, and you can see and play with the ideas, not only read them.

## What is inside

- **74 lessons** for Mid and Final, made from the class slides
- **24 solved papers**, step by step: Fall 26, Spring 26 and Fall 25
- **63 simulations**, sorted by subject and searchable, at [l2t3.arghya.online/simulations](https://l2t3.arghya.online/simulations/): counters, flip-flops, CRC, ALOHA, critical path, automata, Turing machines and more
- **Bangla explanations** for the tricky parts
- **Opens where you left off** in every lesson, with a button to go back to the top
- **Full screen** button where the browser allows it (not on iPhone)
- **Highlighter, bookmarks and pins**, saved in your browser
- **Copy anything**, with formulas and tables as clean text, also on a phone
- **Search**, dark mode, phone and PC. No login

| Course | Mid | Final |
|---|---|---|
| CSE223 Digital Logic Design | [Open](https://l2t3.arghya.online/cse223/mid/) | [Open](https://l2t3.arghya.online/cse223/final/) |
| CSE224 Digital Logic Design Lab | [Open](https://l2t3.arghya.online/cse224/mid/) | [Open](https://l2t3.arghya.online/cse224/final/) |
| CSE225 Data Communication | [Open](https://l2t3.arghya.online/cse225/mid/) | [Open](https://l2t3.arghya.online/cse225/final/) |
| CSE227 Systems Analysis and Design | [Open](https://l2t3.arghya.online/cse227/mid/) | [Open](https://l2t3.arghya.online/cse227/final/) |
| CSE228 Theory of Computation | [Open](https://l2t3.arghya.online/cse228/mid/) | [Open](https://l2t3.arghya.online/cse228/final/) |

The lab has lessons only, no solved papers.

| Design any counter | Test your own Turing machine |
|---|---|
| ![Counter designer](.github/images/lesson.png) | ![Turing machine in dark mode](.github/images/dark.png) |

| Solved papers | On a phone |
|---|---|
| ![A solved question](.github/images/solved.png) | ![Three pages on a phone](.github/images/phone.png) |

## Found a mistake?

**The easy way:** [open an issue](https://github.com/arghyadebsikder/L2T3/issues/new). Send the page link and say what is wrong.

**Fix it yourself:**

1. Find the lesson in [`source/content`](source/content). For example, the counters lesson is `source/content/cse223/final/6-counters.md`.
2. Click the pencil icon, make the change and propose it as a pull request.

Lessons are simple Markdown files. Please do not edit the HTML pages in the root, because they are replaced at every build.

**Try your change on your computer** (needs [Node.js](https://nodejs.org)):

```
cd source
npm install
npm run build
```

Then open `source/site/index.html`. The build checks links, formulas, circuits and many of the answers, and tells you what is wrong. [`source/README.md`](source/README.md) explains how to write lessons and diagrams.

## Folders

| Folder | What it is |
|---|---|
| [`source/`](source) | What you edit: lessons, design, simulations |
| Everything else | The finished website |

## Note

The solutions are model answers, not official ones. The lessons are based on the slides of our course teachers, and the questions come from [ourdiu.com](https://ourdiu.com/questions). Always check with your teacher when in doubt.

Made by [Arghya Deb Sikder](https://github.com/arghyadebsikder) for CSE 69 Batch.
