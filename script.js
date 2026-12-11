// Randomly returns "rock", "paper" or "scissors"
function getComputerChoice() {
  const randomNumber = Math.random();

  if (randomNumber < 1 / 3) {
    return "rock";
  } else if (randomNumber < 2 / 3) {
    return "paper";
  } else {
    return "scissors";
  }
}

// Asks the player for their choice
function getHumanChoice() {
  const choice = prompt("Rock, paper or scissors?");

  // If the player clicks Cancel, prompt returns null
  if (choice === null) {
    return "";
  }

  return choice;
}

// Turns "rock" into "Rock" for nicer messages
function capitalize(word) {
  return word.charAt(0).toUpperCase() + word.slice(1);
}

function playGame() {
  let humanScore = 0;
  let computerScore = 0;

  // Plays one round, updates the score and logs the result
  function playRound(humanChoice, computerChoice) {
    humanChoice = humanChoice.toLowerCase().trim();

    if (
      humanChoice !== "rock" &&
      humanChoice !== "paper" &&
      humanChoice !== "scissors"
    ) {
      console.log(`"${humanChoice}" is not a valid choice. Nobody gets a point.`);
      return;
    }

    if (humanChoice === computerChoice) {
      console.log(`It's a tie! You both chose ${capitalize(humanChoice)}.`);
    } else if (
      (humanChoice === "rock" && computerChoice === "scissors") ||
      (humanChoice === "paper" && computerChoice === "rock") ||
      (humanChoice === "scissors" && computerChoice === "paper")
    ) {
      humanScore++;
      console.log(`You win! ${capitalize(humanChoice)} beats ${capitalize(computerChoice)}.`);
    } else {
      computerScore++;
      console.log(`You lose! ${capitalize(computerChoice)} beats ${capitalize(humanChoice)}.`);
    }

    console.log(`Score: You ${humanScore} - ${computerScore} Computer`);
  }

  // Play 5 rounds, getting new choices each time
  playRound(getHumanChoice(), getComputerChoice());
  playRound(getHumanChoice(), getComputerChoice());
  playRound(getHumanChoice(), getComputerChoice());
  playRound(getHumanChoice(), getComputerChoice());
  playRound(getHumanChoice(), getComputerChoice());

  // Announce the winner
  console.log(`Final score: You ${humanScore} - ${computerScore} Computer`);

  if (humanScore > computerScore) {
    console.log("You won the game!");
  } else if (computerScore > humanScore) {
    console.log("You lost the game. Better luck next time!");
  } else {
    console.log("The game is a tie!");
  }
}

playGame();
