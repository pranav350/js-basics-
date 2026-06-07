//let name = "Pranav";
//let letAprvoved = true; //boolean
//let color =null; //null
//cannot be reserved keyword 
//should be meaningful
//cannot start with a number
//cannot contain space or hyphen
//are case sensitive
//almost like c language


//object
/*
let person = {
    name: "Pranav",
    age: 19
};
person.name= "Pranav Kumar";
console.log(person.name);
*/

//array
/*
let selectedColors = ["red", "blue"];
selectedColors[2] = "green";
console.log(selectedColors.length);
*/

//functions perform a task or calculate a value
/*

function greet(name) {
    console.log("Hello, " + name + "!");
}
greet("Pranav");




function square(number) {
    return number * number;
}
console.log(square(5));
*/
// 1. Grab all the UI elements from the HTML
const rockBtn = document.getElementById("rock-btn");
const paperBtn = document.getElementById("paper-btn");
const scissorsBtn = document.getElementById("scissors-btn");
const resultText = document.getElementById("result-text");

// 2. Your existing function for the computer's choice
function getComputerChoice() {
    const choices = ["Rock", "Paper", "Scissors"];
    const randomIndex = Math.floor(Math.random() * 3);
    return choices[randomIndex];
}

// 3. Your core game function that updates the UI instead of console.log
function playRound(playerSelection) {
    const computerSelection = getComputerChoice();
    
    if (playerSelection === computerSelection) {
        // Change the text directly on the screen!
        resultText.innerText = `It's a tie! Both chose ${playerSelection}`;
    } else if (
        (playerSelection === "Rock" && computerSelection === "Scissors") ||
        (playerSelection === "Paper" && computerSelection === "Rock") ||
        (playerSelection === "Scissors" && computerSelection === "Paper")
    ) {
        resultText.innerText = `You Win! ${playerSelection} beats ${computerSelection}`;
    } else {
        resultText.innerText = `You Lose! ${computerSelection} beats ${playerSelection}`;
    }
}

// 4. Connect the buttons to your playRound function
rockBtn.addEventListener("click", function() {
    playRound("Rock");
});

paperBtn.addEventListener("click", function() {
    playRound("Paper");
});

scissorsBtn.addEventListener("click", function() {
    playRound("Scissors");
});