console.log("  =====>>> javascript is running")

let leaderBoardArr = JSON.parse(localStorage.getItem('leaderBoard')) || [];

var player1name = prompt("What is Player1 Name?") 
// var player1name = "abcd" 
var player2name = prompt("What is P2ayer1 Name?") 
// var player2name = "abcd" 

document.querySelector("#player1Name").textContent = player1name;
document.querySelector("#player2Name").textContent = player2name;

var winnerScore = 50;
var player1Turn = true
var player2Turn = false
var player1Area = document.querySelector('#player1')
var player2Area = document.querySelector('#player2')

player1Area.classList.add('active');

const diceImage = document.querySelector("img")
const player1CurrentScoreUI = document.querySelector("#player1CurrentScoreUI")
const player2CurrentScoreUI = document.querySelector("#player2CurrentScoreUI")

const player1TotalScoreUI = document.querySelector("#player1TotalScoreUI")
const player2TotalScoreUI = document.querySelector("#player2TotalScoreUI")

let currentScore = 0;

let totalScoreplayer1 = 0;
let totalScoreplayer2 = 0;

function roleDiceHandler() {
    console.log("chal raha ha");
    let rendomNumber = Math.ceil(Math.random()*6);
    console.log(rendomNumber, " =====>>> rendomNumber");
    diceImage.src = `/assets/${rendomNumber}.png`
    
    if(rendomNumber === 1) {
        currentScore = 0;
        
        if(player1Turn) {
            player1CurrentScoreUI.textContent = currentScore;   
            player1Turn = false;
        } else {
            player2CurrentScoreUI.textContent = currentScore;   
            player1Turn = true;
        }
        
        player1Area.classList.toggle("active");
        player2Area.classList.toggle("active");
        return;
    }
    
    currentScore += rendomNumber;
    
    if (player1Turn) {
        player1CurrentScoreUI.textContent = currentScore;
    } else {
        player2CurrentScoreUI.textContent = currentScore;
    }
}


function holdDiceHandler () {
    console.log(" =====>>> Chall Raha Ha")
    if (player1Turn) {
        totalScoreplayer1 += currentScore;
        player1TotalScoreUI.textContent = totalScoreplayer1;
        currentScore = 0;
        player1CurrentScoreUI.textContent = 0;
        if (totalScoreplayer1 >= winnerScore) {
            alert(`${player1name} is the winner`);
            leaderBoardArr.push(`${player1name} won from ${player2name}`)
            localStorage.setItem("leaderBoard", JSON.stringify(leaderBoardArr));


            currentScore = 0;
            player1CurrentScoreUI.textContent = 0;
            totalScoreplayer1 = 0;
            player1TotalScoreUI.textContent = 0;
            player2CurrentScoreUI.textContent = 0;
            totalScoreplayer2 = 0;
            player2TotalScoreUI.textContent = 0;
            return;
        }
        player1Turn = false
    } else {
        totalScoreplayer2 += currentScore;
        player2TotalScoreUI.textContent = totalScoreplayer2;
        currentScore = 0;
        player2CurrentScoreUI.textContent = 0;
        if (totalScoreplayer2 >= winnerScore) {
            alert(`${player2name} is the winner`);
            leaderBoardArr.push(`${player2name} won from ${player1name}`)
            localStorage.setItem("leaderboard", JSON.stringify(leaderBoardArr));

            currentScore = 0;
            player2CurrentScoreUI.textContent = 0;
            totalScoreplayer2 = 0;
            player2TotalScoreUI.textContent = 0;
            player1CurrentScoreUI.textContent = 0;
            totalScoreplayer1 = 0;
            player1TotalScoreUI.textContent = 0;
            return;
        }
        
        player1Turn = true
    }
    
    player1Area.classList.toggle("active");
    player2Area.classList.toggle("active");
}

function newGamHandler() {
    
    var player1name = prompt("What is Player1 Name?") 
    var player2name = prompt("What is Player2 Name?") 
    document.querySelector("#player1Name").textContent = player1name;
    document.querySelector("#player2Name").textContent = player2name;
    currentScore = 0;
    totalScoreplayer1 = 0;
    player1CurrentScoreUI.textContent = 0;
    player1TotalScoreUI.textContent = 0;
    totalScoreplayer2 = 0;
    player2CurrentScoreUI.textContent = 0;
    player2TotalScoreUI.textContent = 0;
    player1Turn = true
}

document.querySelector("#leaderBoardBtn").addEventListener('click', function() {
    document.querySelector("#leaderBoardModle").classList.toggle('modleOff'); 
    const leaderBoardStates = JSON.parse(localStorage.getItem("leaderboard"))

    document.querySelector('ul').innerHTML = ''

    leaderBoardStates.forEach(function(record) {
        const li = document.createElement('li');
        li.innerText = record
        document.querySelector('ul').appendChild(li);
    })
})

document.querySelector("#leaderBoardModle").addEventListener('click', function(event) {
   
       if(event.target.getAttribute('id') != "modle") {
        event.currentTarget.classList.toggle('modleOff');   
    }
})





