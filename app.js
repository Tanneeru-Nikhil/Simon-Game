//press any key to start the game

let buttonColours = ["red", "yellow", "green", "blue"];
let usersequence = [];
let gameSequence = [];
let maxscore = 0;

let started = false;
let level = 0;
let h3 = document.querySelector("h3");
//step 1: detect keypress to start the game
document.addEventListener("keypress", function() {
    if(!started){
        console.log("Game Started");
        started = true;
        levelUp();
    }
});

//choosing random colour
function levelUp(){
    usersequence = [];
    console.log("Level Up");
    level++;
    h3.innerText = `Level ${level}`;
    let randomNumber = Math.floor(Math.random() * 3);
    let randomColor = buttonColours[randomNumber];
    gameSequence.push(randomColor);
    console.log("gameSequence : ",gameSequence);
    flashTheColour(randomColor);
}

//flashing the colour
function flashTheColour(color){
    let button = document.querySelector(`.${color}`);
    button.classList.add("flash");
    setTimeout(function(){
        button.classList.remove("flash");
    }, 500);
}

//button press
function buttonPress(){    
    flashTheColour(this.classList[1]);
    usersequence.push(this.classList[1]);
    console.log("User : ", usersequence);
    matchingCondition(usersequence.length - 1);
}

let allbtns = document.querySelectorAll(".btn");
for(let btns of allbtns){
    btns.addEventListener("click", buttonPress);
}

function matchingCondition(idx){
    
    if(usersequence[idx] === gameSequence[idx]){
        if(usersequence.length === gameSequence.length){
            setTimeout(levelUp,1000);
        }
    }else{
        console.log("Game Over");
        h3.innerHTML = `Game Over, Your Score is <b> ${level} </b> </br> Press Any Key to Restart`;
        if(level > maxscore){
            maxscore = level;
        }
        document.querySelector("#maxscore").innerText = `Max Score : ${maxscore}`;
        document.querySelector("body").style.backgroundColor = "#ff0000";
        setTimeout(function(){
            document.querySelector("body").style.backgroundColor = "#ffffff";
        }, 200);
        reset();
    }
}

function reset(){
    started = false;
    level = 0;
    gameSequence = [];
    usersequence = [];
}