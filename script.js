console.log("This is a rock paper scissors game !");

function getComputerChoice(){
    const compChoice = Math.random();
    if(compChoice <= 1/3){
        return "rock";
    }else if(compChoice > 1/3 && compChoice <= 2/3){
        return "paper";
    }else{
        return "scissors";
    }
}
let humanChoice = null;
function getHumanChoice(){
    const buttons = document.querySelectorAll("button");
    buttons.forEach((button) => {
        button.addEventListener("click", () => {
            humanChoice = button.id;
        });
    });
}

let humanScore = 0;
let computerScore = 0;
const f_results = document.querySelector("#final-result");
const results = document.querySelector("#result");

function playRound(humanChoice,computerChoice){
    results.textContent = `human chose ${humanChoice} , computer chose ${computerChoice}`;
    if(humanChoice === "rock" && computerChoice === "paper" || humanChoice === "paper" && computerChoice === "scissors" || humanChoice === "scissors" && computerChoice === "rock"){
        f_results.textContent = "computer wins !";
        computerScore++;
    }else if(humanChoice === "paper" && computerChoice === "rock" || humanChoice === "scissors" && computerChoice === "paper" || humanChoice === "rock" && computerChoice === "scissors"){
        f_results.textContent = "human wins !";
        humanScore++;
    }else{
        f_results.textContent = "it's a tie !";
    }
}

function playGame(){
    for(let i = 0; i < 5; i++){
        const humanSelection = getHumanChoice();
        const computerSelection = getComputerChoice();
        playRound(humanSelection, computerSelection);
    }
    if(humanScore > computerScore){
        f_results.textContent ="human wins!";
        results.textContent = `score is ${humanScore} for human and ${computerScore} for computer.`;
    }else if(computerScore > humanScore){
        f_results.textContent ="computer wins!";
        results.textContent = `score is ${computerScore} for computer and ${humanScore} for human.`;
    }else{
        f_results.textContent ="it's a tie!";
        results.textContent = `score is ${humanScore} for human and ${computerScore} for computer.`;
    }
}

playGame();