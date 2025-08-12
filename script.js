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

function getHumanChoice(){
    let humChoice = prompt("enter rock , paper , or scissors.");
    return humChoice.toLowerCase();
}


let humanScore = 0;
let computerScore = 0;

function playRound(humanChoice,computerChoice){
    console.log(`human chose ${humanChoice} , computer chose ${computerChoice}`);
    if(humanChoice === "rock" && computerChoice === "paper" || humanChoice === "paper" && computerChoice === "scissors" || humanChoice === "scissors" && computerChoice === "rock"){
        console.log("computer wins !");
        computerScore++;
    }else if(humanChoice === "paper" && computerChoice === "rock" || humanChoice === "scissors" && computerChoice === "paper" || humanChoice === "rock" && computerChoice === "scissors"){
        console.log("human wins !");
        humanScore++;
    }else{
        console.log("it's a tie !");
    }
}

function playGame(){
    for(let i = 0; i < 5; i++){
        const humanSelection = getHumanChoice();
        const computerSelection = getComputerChoice();
        playRound(humanSelection, computerSelection);
    }
    if(humanScore > computerScore){
        console.log("human wins!");
        console.log(`score is ${humanScore} for human and ${computerScore} for computer.`);
    }else if(computerScore > humanScore){
        console.log("computer wins!");
        console.log(`score is ${computerScore} for computer and ${humanScore} for human.`);
    }else{
        console.log("it's a tie!");
        console.log(`score is ${humanScore} for human and ${computerScore} for computer.`);
    }
}

playGame();