// Set scores on loading
let playerScore = document.querySelector('#player-score');
let computerScore = document.querySelector('#computer-score');

let playerCounter = 0;
let computerCounter = 0;

playerScore.textContent = playerCounter;
computerScore.textContent = computerCounter;

// Other element queries
let roundCount = document.querySelector('#count');
let roundResult = document.querySelector('.round-info #result');
let roundDetails = document.querySelector('#details')
let finalResult = document.querySelector('h2');

let roundCounter = 0;


// Computer choice logic
function getComputerChoice(){
    switch (Math.floor(Math.random()*3)){
        case 0:
            return "Fire";
            break;
        case 1:
            return "Water";
            break;
        case 2:
            return "Grass";
            break;
    }
}


// Player input
let btnFire = document.querySelector('#fire');
let btnWater = document.querySelector('#water');
let btnGrass = document.querySelector('#grass');

btnFire.addEventListener('mouseup', () => playRound("Fire"))
btnWater.addEventListener('mouseup', () => playRound("Water"))
btnGrass.addEventListener('mouseup', () => playRound("Grass"))

// Individual round logic
function playRound(playerSelection){
    if (playerCounter==5 || computerCounter==5){
        roundCounter = 0;
        playerCounter = 0;
        playerScore.textContent = playerCounter;
        computerCounter = 0;
        computerScore.textContent = computerCounter;
        finalResult.textContent = "";
    }
    roundCounter++;
    roundCount.textContent = roundCounter;
    let computerSelection = getComputerChoice();
    switch (playerSelection){
        case "Fire":
            if (computerSelection == "Water"){
                playerLoss()
            } else if (computerSelection == "Grass"){
                playerWin()
            } else{
                playerDraw()
            }
            break;
        case "Water":
            if (computerSelection == "Grass"){
                playerLoss()
            } else if (computerSelection == "Fire"){
                playerWin()
            } else{
                playerDraw()
            }
            break;
        default:
            if (computerSelection == "Fire"){
                playerLoss()
            } else if (computerSelection == "Water"){
                playerWin()
            } else{
                playerDraw()
            }
            break;
    }

    // Round result functions
    function playerLoss(){
        roundResult.textContent = `You lose!`;
        roundDetails.textContent = `${computerSelection} beats ${playerSelection}`;
        computerCounter++;
        computerScore.textContent = computerCounter;
        endgameCheck(playerCounter, computerCounter);
    }
    function playerWin(){
        roundResult.textContent = `You win!`;
        roundDetails.textContent = `${playerSelection} beats ${computerSelection}`;
        playerCounter++;
        playerScore.textContent = playerCounter;
        endgameCheck(playerCounter, computerCounter);
    }
    function playerDraw(){
        roundResult.textContent = `Draw!`;
        roundDetails.textContent = `${playerSelection} ties with ${computerSelection}`;
        return;
    }
}


// Final result
function endgameCheck(pCount, cCount) {
    if (pCount==5 | cCount==5){
        if (pCount > cCount){
            finalResult.textContent = "WINNER";
        } else {
            finalResult.textContent = "LOSER";
        }
    }
}

