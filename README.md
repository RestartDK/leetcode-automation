# leetcode-automation

This project automates my workflow of starting a new leetcode question.

The problem was that I would go on the website and copy and paste it to obsidian and my code editor. I realised I had a very specific pattern so I decided to automate it :)

## Setup

To install dependencies:

```bash
bun install
```

To run:

```bash
bun run index.ts
```

## Extras

If you want to use it in raycast like me add this to your `/commands` folder:

```bash
#!/bin/bash

# Required parameters:
# @raycast.schemaVersion 1
# @raycast.title Leetcode Question
# @raycast.mode fullOutput

# Optional parameters:
# @raycast.icon 🧠
# @raycast.argument1 { "type": "text", "placeholder": "Question Number" }
# @raycast.packageName Dev Utils

# Documentation:
# @raycast.description Automatically creates Obsidian note and code file for a LeetCode question
# @raycast.author Bob

# Change to the leetcode-automation directory and run the script
cd /project-where-your-script-is
bun index.ts "$1"
```

This project was created using `bun init` in bun v1.2.23. [Bun](https://bun.com) is a fast all-in-one JavaScript runtime.
