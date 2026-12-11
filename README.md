# Rock Paper Scissors

A console version of Rock Paper Scissors, built as part of [The Odin Project](https://www.theodinproject.com/lessons/foundations-rock-paper-scissors) Foundations course.

## How to play

1. Open the page in your browser.
2. Type rock, paper or scissors in each of the 5 prompts (capital letters are fine).
3. Open the browser console (F12 or Ctrl+Shift+J) to see each round's result and the final winner.
4. Refresh the page to play again.

## How it works

- `getComputerChoice()` uses `Math.random()` to pick rock, paper or scissors.
- `getHumanChoice()` uses `prompt()` to ask for the player's choice.
- `playRound()` compares the two choices (case-insensitive), logs the winner and updates the score.
- `playGame()` plays 5 rounds and announces the overall winner.

## Skills demonstrated

- Writing and calling functions
- Using parameters and return values
- Conditionals (`if`, `else if`, `else`) and logical operators
- Variables and scope
- String methods (`toLowerCase`, `trim`, `toUpperCase`, `slice`)
- Debugging with the browser console
