# Rock Paper Scissors Game

A small browser-based Rock Paper Scissors game made with **TypeScript**, **Node.js tooling**, and **PixiJS** for rendering the interactive game interface.

## Features
- Player can choose Rock, Paper, or Scissors.
- Computer makes a random choice.
- The game checks the winner of each round.
- Player and computer scores are displayed.
- Reset button starts the score again.

## Requirements
- Node.js 18 or later
- npm

## Run the project
1. Extract the ZIP file.
2. Open the project folder in VS Code or another code editor.
3. Open a terminal in that folder.
4. Install dependencies:

   ```bash
   npm install
   ```

5. Start the development server:

   ```bash
   npm run dev
   ```

6. Open the local URL shown in the terminal (usually `http://localhost:5173`).

## Create a production build

```bash
npm run build
```

The optimized website files will be created in the `dist` folder.

## Project structure

```text
rock-paper-scissors-project/
├── index.html
├── package.json
├── tsconfig.json
├── README.md
└── src/
    └── main.ts
```

## How it works
PixiJS creates the game canvas and draws the interface. When the player clicks a choice, TypeScript selects a random computer choice and compares both choices using the game's rules. The score and round result are then updated on screen.
