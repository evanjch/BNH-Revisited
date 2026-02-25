// Store the choices
const gameChoices = ["Bear", "Ninja", "Hunter"];

let playerWins = 0;
let computerWins = 0;

function playGame(playerChoice) {

    const computerChoice =
        gameChoices[Math.floor(Math.random() * gameChoices.length)];

    let resultText = "";

    if (playerChoice === computerChoice) {
        resultText = "It is a tie!";
    }
    else if (
        (playerChoice === "Bear" && computerChoice === "Hunter") ||
        (playerChoice === "Hunter" && computerChoice === "Ninja") ||
        (playerChoice === "Ninja" && computerChoice === "Bear")
    ) {
        resultText = "You win!";
        playerWins++;
    }
    else {
        resultText = "The computer wins!";
        computerWins++;
    }

    // Show results
    document.getElementById("results").innerHTML = `
        <div class="result-box">
            You chose ${playerChoice}.<br><br>
            The computer chose ${computerChoice}.<br><br>
            ${resultText}
        </div>
    `;

    // Show wins
    document.getElementById("win-counter").innerHTML = `
        Your Wins: ${playerWins}<br>
        Computer Wins: ${computerWins}
    `;

    // Show play again
    document.getElementById("play-again").style.display = "inline-block";
    document.getElementById("bottom-hr").style.display = "block";
    document.getElementById("final-hr").style.display = "block";
}

function resetDisplay() {

    document.getElementById("results").innerHTML = "";
    document.getElementById("win-counter").innerHTML = "";

    document.getElementById("play-again").style.display = "none";
    document.getElementById("bottom-hr").style.display = "none";
    document.getElementById("final-hr").style.display = "none";
}