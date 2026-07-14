const cells = document.querySelectorAll(".cell");
const statusText = document.getElementById("status");
const restartBtn = document.getElementById("restart");

const gamesText = document.getElementById("games");
const xWinsText = document.getElementById("xwins");
const oWinsText = document.getElementById("owins");

let board = ["", "", "", "", "", "", "", "", ""];
let currentPlayer = "X";
let gameActive = true;

let gamesPlayed = 0;
let xWins = 0;
let oWins = 0;

const winPatterns = [
    [0,1,2],
    [3,4,5],
    [6,7,8],
    [0,3,6],
    [1,4,7],
    [2,5,8],
    [0,4,8],
    [2,4,6]
];

cells.forEach(cell=>{
    cell.addEventListener("click",cellClicked);
});

restartBtn.addEventListener("click",restartGame);

function cellClicked(){

    const index=this.dataset.index;

    if(board[index]!=="" || !gameActive){
        return;
    }

    board[index]=currentPlayer;

    this.textContent=currentPlayer;

    this.classList.add(currentPlayer.toLowerCase());

    checkWinner();
}

function checkWinner(){

    let won=false;

    for(let pattern of winPatterns){

        const a=pattern[0];
        const b=pattern[1];
        const c=pattern[2];

        if(board[a]==="" || board[b]==="" || board[c]===""){
            continue;
        }

        if(board[a]===board[b] && board[b]===board[c]){

            won=true;

            cells[a].classList.add("win");
            cells[b].classList.add("win");
            cells[c].classList.add("win");

            break;
        }

    }

    if(won){

        statusText.innerHTML="🏆 Player "+currentPlayer+" Wins!";

        gameActive=false;

        gamesPlayed++;

        if(currentPlayer==="X"){
            xWins++;
        }else{
            oWins++;
        }

        updateStats();

        return;
    }

    if(!board.includes("")){

        statusText.innerHTML="🤝 Match Draw!";

        gamesPlayed++;

        updateStats();

        gameActive=false;

        return;
    }

    currentPlayer=currentPlayer==="X"?"O":"X";

    statusText.innerHTML="Current Turn : "+currentPlayer;

}

function updateStats(){

    gamesText.innerHTML=gamesPlayed;

    xWinsText.innerHTML=xWins;

    oWinsText.innerHTML=oWins;

}

function restartGame(){

    board=["","","","","","","","",""];

    gameActive=true;

    currentPlayer="X";

    statusText.innerHTML="Current Turn : X";

    cells.forEach(cell=>{

        cell.textContent="";

        cell.classList.remove("x");
        cell.classList.remove("o");
        cell.classList.remove("win");

    });

}
