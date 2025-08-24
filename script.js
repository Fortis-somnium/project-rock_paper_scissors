console.log("This is a rock paper scissors game!");

let humanScore = 0;
let computerScore = 0;
let roundsPlayed = 0;
const totalRounds = 5;

const f_results = document.querySelector("#final-result");
const results = document.querySelector("#result");

// ✅ 1. Random computer choice
function getComputerChoice() {
  const compChoice = Math.random();
  if (compChoice <= 1 / 3) {
    return "rock";
  } else if (compChoice <= 2 / 3) {
    return "paper";
  } else {
    return "scissors";
  }
}

// ✅ 2. Handle one round
function playRound(humanChoice, computerChoice) {
  results.textContent = `Human chose ${humanChoice}, computer chose ${computerChoice}`;

  if (
    (humanChoice === "rock" && computerChoice === "paper") ||
    (humanChoice === "paper" && computerChoice === "scissors") ||
    (humanChoice === "scissors" && computerChoice === "rock")
  ) {
    computerScore++;
    f_results.textContent = "Computer wins this round!";
  } else if (
    (humanChoice === "paper" && computerChoice === "rock") ||
    (humanChoice === "scissors" && computerChoice === "paper") ||
    (humanChoice === "rock" && computerChoice === "scissors")
  ) {
    humanScore++;
    f_results.textContent = "Human wins this round!";
  } else {
    f_results.textContent = "It's a tie!";
  }
}

// ✅ 3. End game summary
function endGame() {
  if (humanScore > computerScore) {
    f_results.textContent = "Human wins the game!";
  } else if (computerScore > humanScore) {
    f_results.textContent = "Computer wins the game!";
  } else {
    f_results.textContent = "The game is a tie!";
  }

  results.textContent = `Final score: Human ${humanScore} - Computer ${computerScore}`;

  // Disable buttons
  document.querySelectorAll("button").forEach((btn) => btn.disabled = true);
}

// ✅ 4. Set up button listeners
function getHumanChoice() {
  const buttons = document.querySelectorAll("button");

  buttons.forEach((button) => {
    button.addEventListener("click", () => {
      if (roundsPlayed >= totalRounds) return;

      const humanChoice = button.id;
      const computerChoice = getComputerChoice();
      playRound(humanChoice, computerChoice);

      roundsPlayed++;

      if (roundsPlayed === totalRounds) {
        endGame();
      }
    });
  });
}

// ✅ 5. Start the game
getHumanChoice();
