let userscore1 = 0;
let compscore1 = 0;

let reset = document.querySelector(".reset");
let msg = document.querySelector(".result");
let userscore = document.querySelector("#userscore");
let compscore = document.querySelector("#compscore");
const choices = document.querySelectorAll(".select");

choices.forEach((choices) => {
    choices.addEventListener("click", () => {
        const userchoice = choices.getAttribute("id");
        // console.log("choice was clicked");
        // console.log(userchoice);
        playGame(userchoice);
    })
})

const playGame = (userchoice) => {
    // console.log("user choice = ", userchoice);
    const compchoice = genCompChoice();
    if (userchoice === compchoice) {
        drawGame();
    } else {
        let userwin = true;
        if (userchoice === "rock") {
            userwin = compchoice === "scissor" ? true : false;
        } else if (userchoice === "paper") {
            userwin = compchoice === "rock" ? true : false;
        }
        else {
            userwin = compchoice === "paper" ? true : false;
        }
        showWinner(userwin);
    }
}

const genCompChoice = () => {
    const option = ["rock", "paper", "scissor"];
    const RanIdx = Math.floor(Math.random() * 3);
    return option[RanIdx];
}

const drawGame = () => {
    // console.log("Match draw");
    msg.innerText = "MATCH DRAW!";
    msg.style.backgroundColor = "#1e293b";
    msg.style.border = "5px solid #64748b"
    msg.style.color = "#cbd5e1";
}

const showWinner = (userwin) => {
    if (userwin) {
        // console.log("YOU WIN!");
        userscore1++;
        userscore.innerText = userscore1;
        msg.innerText = "YOU WIN!";
        msg.style.backgroundColor = "#132e24";
        msg.style.border = "5px solid #132e24"
        msg.style.color = "#4ade80";
    }
    else {
        // console.log("YOU LOSE!");
        compscore1++;
        compscore.innerText = compscore1;
        msg.innerText = "YOU LOSE!";
        msg.style.backgroundColor = "#381a24";
        msg.style.border = "5px solid #b9384a"
        msg.style.color = "#ff6b7a";
    }
}

reset.addEventListener(("click"), () => {
    userscore1 = 0;
    compscore1 = 0;
    userscore.innerText = userscore1;
    compscore.innerText = compscore1;
})
