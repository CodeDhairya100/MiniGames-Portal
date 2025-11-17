let boxes = document.querySelectorAll(".box");
let resetBtn = document.querySelector("#reset-btn");
let newGameBtn = document.querySelector("#new-btn");
let msgContainer = document.querySelector(".msg-container");
let msg = document.querySelector("#msg");

let turnO = true; //playerX, playerO

const winPatterns =[
    [0,1,2],
    [0,3,6],
    [0,4,8],
    [1,4,7],
    [2,5,8],
    [2,4,6],
    [3,4,5],
    [6,7,8],
];

const gameReset =() =>{
    turnO=true;
    enableboxes();
    msgContainer.classList.add("hide");
    resetBtn.classList.remove("hide");
};

boxes.forEach((box)=>{
    box.addEventListener("click",()=> {
        console.log("Box was Clicked");
        if(turnO){
            box.innerText ="O";
            box.classList.add("o-glow");
            box.classList.remove("x-glow");
            turnO = false;
        }
        else{
            box.innerText ="X";
            box.classList.add("x-glow");
            box.classList.remove("o-glow");
            turnO = true;
        }
        box.disabled = true;

        checkWinner();
    });
});

const disableboxes = () =>{
    for(let box of boxes){
        box.disabled = true;
    }
};

const enableboxes = () =>{
    for(let box of boxes){
        box.disabled = false;
        box.innerText="";
        box.classList.remove("o-glow", "x-glow");
    }
};

const shoWinner =(winner) => {
    msg.innerText = `Congratulations !! Winner is ${winner}`;
    msgContainer.classList.remove("hide");
    resetBtn.classList.add("hide");
    disableboxes();
};

const checkWinner = () =>{
    for(let x of winPatterns){
        let position1 = boxes[x[0]].innerText;    // here x is the sequence of patterns stored   
        let position2 = boxes[x[1]].innerText;    // inside the array(winPatterns)
        let position3 = boxes[x[2]].innerText;

        if(position1 !="" && position2 !="" && position3 !=""){
            if(position1 === position2 && position2 === position3){
                console.log("winner",position1);
                shoWinner(position1);
            }
        }
    }                        
};

newGameBtn.addEventListener("click", gameReset);
resetBtn.addEventListener("click", gameReset);