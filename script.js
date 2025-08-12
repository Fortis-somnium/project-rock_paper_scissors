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
console.log(getComputerChoice());

function getHumanChoice(){
    let humChoice = prompt("enter rock , paper , or scissors.");
    return humChoice;
}
console.log(getHumanChoice());