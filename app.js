let boxes=document.querySelectorAll(".box");
let resetBtn=document.querySelector("#reset-Btn");
let newGameBtn=document.querySelector("#new");
let msgContainer=document.querySelector(".msg-container");
let msg=document.querySelector("#msg");
//player turn-> playerX,playerO
let turnO=true //true prints O ,false prints X
let count=0; //to count number of moves
const clickSound = new Audio("sounds/click.wav");
const winSound = new Audio("sounds/winner.wav");
const drawSound = new Audio("sounds/draw.wav");

const winPatterns=[
    [0,1,2],
    [0,3,6],
    [0,4,8],
    [1,4,7],
    [2,5,8],
    [2,4,6],
    [3,4,5],
    [6,7,8],
];
const resetGame=()=>{
    turnO=true; //set turn to player O
    count=0; //reset count
    enableBoxes(); //enable all boxes
    msgContainer.classList.add("hide"); //hide message container
};
        
boxes.forEach((box)=>{
    box.addEventListener("click",()=>{
        clickSound.play();
        if(turnO===true){   //playerO's turn
            box.innerText="O";  //print O on click
            turnO=false;  //then turn of player X
        }else{
            box.innerText="X"; //playerX's turn //print X on click
            turnO=true;     //then turn of player O
        }
        box.disabled=true;
        count++;
        let isWinner=checkWinner();
        if(count===9 && isWinner!==true){
            drawSound.play(); 
            gameDraw();
        }
    });
});
const gameDraw = () => {
    msg.innerText = `Game was a Draw.`;
    msgContainer.classList.remove("hide");
    disableBoxes();
};
function disableBoxes() {
    boxes.forEach((box) => {
        box.disabled = true;
    });
}
const enableBoxes = () => {
    boxes.forEach((box) => {
        box.disabled = false;
        box.innerText = "";
    });
};
    function showWinner(winner) {
        msg.innerText = `Congragulations, ${winner} is Winner`;
        msgContainer.classList.remove("hide");
        disableBoxes();
        winSound.play();
    }
const checkWinner=()=> {
    for (let pattern of winPatterns) {
        let pos1Val = boxes[pattern[0]].innerText;
        let pos2Val = boxes[pattern[1]].innerText;
        let pos3Val = boxes[pattern[2]].innerText;
        if (pos1Val != "" && pos2Val != "" && pos3Val != "") {
            if (pos1Val === pos2Val && pos2Val === pos3Val) {
                showWinner(pos1Val);
                return true;
            }
        }
    }
};
newGameBtn.addEventListener("click", resetGame);
resetBtn.addEventListener("click", resetGame);