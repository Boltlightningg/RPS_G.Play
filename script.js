let userScore = 0;
let computerScore = 0;
let drawScore = 0;
let round = 0;

const icons = {
    rock: "✊",
    paper: "✋",
    scissors: "✌"
};

function play(user) {

    const choices = ["rock", "paper", "scissors"];
    const computer = choices[Math.floor(Math.random() * 3)];

    // Update choices display
    document.getElementById("userChoice").innerText = icons[user];
    document.getElementById("computerChoice").innerText = icons[computer];

    // animation reset
    document.getElementById("userChoice").classList.remove("animate");
    document.getElementById("computerChoice").classList.remove("animate");

    void document.getElementById("userChoice").offsetWidth;

    document.getElementById("userChoice").classList.add("animate");
    document.getElementById("computerChoice").classList.add("animate");

    let result = "";

    // logic
    if (user === computer) {
        result = "Draw 🤝";
        drawScore++;
        document.getElementById("drawScore").innerText = drawScore;
    }
    else if (
        (user === "rock" && computer === "scissors") ||
        (user === "paper" && computer === "rock") ||
        (user === "scissors" && computer === "paper")
    ) {
        result = "You Win 🎉";
        userScore++;
        document.getElementById("userScore").innerText = userScore;
    }
    else {
        result = "Computer Wins 😢";
        computerScore++;
        document.getElementById("computerScore").innerText = computerScore;
    }

    // result + round
    round++;
    document.getElementById("round").innerText = round;
    document.getElementById("result").innerText = result;

    // history
    const li = document.createElement("li");
    li.innerText = `Round ${round}: You ${icons[user]} vs Computer ${icons[computer]} → ${result}`;

    document.getElementById("historyList").prepend(li);
}

function resetGame() {

    userScore = 0;
    computerScore = 0;
    drawScore = 0;
    round = 0;

    document.getElementById("userScore").innerText = 0;
    document.getElementById("computerScore").innerText = 0;
    document.getElementById("drawScore").innerText = 0;
    document.getElementById("round").innerText = 0;

    document.getElementById("userChoice").innerText = "❔";
    document.getElementById("computerChoice").innerText = "❔";

    document.getElementById("result").innerText = "Start Playing!";

    document.getElementById("historyList").innerHTML = "";
}