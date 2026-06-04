// Computer choice logic
function getComputerChoice(){
    switch (Math.floor(Math.random()*3)){
        case 0:
            return "rock";
            break;
        case 1:
            return "paper";
            break;
        case 2:
            return "scissors";
            break;
    }
}

// Player input
function getPlayerChoice(){
    let player = prompt("Your move. Rock, Paper or Scissors?");
    return player;
}

// Play game
playGame();
function playGame(){
    let playerScore = 0;
    let computerScore = 0;

    // Individual round logic
    function playRound(){
        let playerSelection = getPlayerChoice().toLowerCase();
        let computerSelection = getComputerChoice().toLowerCase();  

        switch (playerSelection){
            case "rock":
                if (computerSelection == "paper"){
                    playerLoss()
                } else if (computerSelection == "scissors"){
                    playerWin()
                } else{
                    playerDraw()
                }
                break;
            case "paper":
                if (computerSelection == "scissors"){
                    playerLoss()
                } else if (computerSelection == "rock"){
                    playerWin()
                } else{
                    playerDraw()
                }
                break;
            default:
                if (computerSelection == "rock"){
                    playerLoss()
                } else if (computerSelection == "paper"){
                    playerWin()
                } else{
                    playerDraw()
                }
                break;
        }
        console.log(`Player: ${playerScore}  |  Computer: ${computerScore}`);

        // Round result functions
        function playerLoss(){ // Loss
            console.log(`You lose! ${computerSelection} beats ${playerSelection}`);
            computerScore++;
        }
        function playerWin(){ // Win
            console.log(`You win! ${playerSelection} beats ${computerSelection}`);
            playerScore++;
        }
        function playerDraw(){ // Draw
            console.log(`Draw! ${playerSelection} matches ${computerSelection}`)
            return;
        }
    }
    
    // Game loop
    while (playerScore<5 && computerScore<5){
        playRound() // Play rounds until one player scores 5 points
    }

    // Final result
    if (playerScore > computerScore){
        console.log("You win!");
    } else{
        console.log("You lose!");
    }
}

