# Digital Pet Game

A small browser-based pet game built with React and TypeScript. Name your pet, keep an eye on its stats, and choose actions to help it stay happy and healthy.

## Features

- Give your pet a name.
- Watch its mood change based on its stats.
- Track hunger, happiness, and energy with visual stat bars.
- Feed, play with, or put your pet to sleep.
- See an emoji sprite and message for each mood.

## How to Play

1. Enter a name and select **Submit**.
2. Check the pet’s stats and mood.
3. Choose an action:
   - **Eat** reduces hunger and restores energy.
   - **Play** increases happiness and uses energy.
   - **Sleep** restores energy and increases hunger.
4. Keep checking in: while the game is active, hunger rises and happiness falls over time.

## Pet Moods

Your pet’s mood is determined by its current stats. Hunger, low energy, and low happiness can affect how it feels; keeping its stats up can lead to a happier or excited mood.

## Getting Started

This app expects a React and TypeScript development setup. If your project uses Vite:

```bash
npm install
npm run dev


Open the local URL printed by Vite in your terminal.

To create a production build:

npm run build


The available commands depend on the scripts configured in your package.json.

Built With
React
TypeScript
CSS
Emoji sprites

Current Scope
This is a simple in-browser game. Pet stats are not saved between visits, and the game does not currently include accounts, inventory, or additional pets.

