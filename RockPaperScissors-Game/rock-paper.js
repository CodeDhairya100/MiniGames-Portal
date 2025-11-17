let userScore = 0;
let compScore = 0;

const choices = document.querySelectorAll(".choice");
const msg = document.querySelector("#msg");

const userScorePara = document.querySelector("#user-score");
const compScorePara = document.querySelector("#comp-score");

const genCompChoice =() =>{
    const options = ["rock","paper","scissor"];
    //use of random function
    const randIdx = Math.floor(Math.random()*3);
    //rock, paper, scissors
    return options[randIdx];
}

const drawGame = () =>{
    console.log("game was draw.");
    msg.innerText = "It was a Draw!"
    msg.style.backgroundColor = "rgb(133, 133, 133)"
}

const showWinner =(userWin, userChoice, compChoice) =>{
    if(userWin){
        console.log("you win!");
        userScore++;
        userScorePara.innerText = userScore;
        msg.innerText = `You Win! Your ${userChoice} beats ${compChoice}`
        msg.style.backgroundColor = "green"
        msg.style.color = "white"
    }else{
        console.log("you loose!");
        compScore++;
        compScorePara.innerText = compScore;
        msg.innerText = `You Loose! ${compChoice} beats Your ${userChoice}`
        msg.style.backgroundColor = "red"
        msg.style.color = "white"
    }
}

const playGame =(userChoice)=>{
    console.log("user choice =",userChoice);
    //Generate Computer Choice
    const compChoice = genCompChoice();
    console.log("comp choice =",compChoice);

    if(userChoice === compChoice){
        //DRAW Game
        drawGame();
    } else{
        let userWin = true;
        if(userChoice === "rock"){
            //comp choice =>(scissor,paper)
            userWin = compChoice ==="paper" ? false : true;//scissor
        }
        else if(userChoice === "paper"){
            //comp choice =>(rock,scissor)
            userWin = compChoice ==="scissor" ? false : true;//rock
        }
        else{ //userChoice === "scissor"
            //comp choice =>(rock,paper)
            userWin = compChoice ==="rock" ? false : true;//paper
        }
        showWinner(userWin, userChoice, compChoice);
    }
}

choices.forEach((choice) => {
    console.log(choice);
    choice.addEventListener("click",()=>{
        const userChoice = choice.getAttribute("id");
        playGame(userChoice);
    });
});