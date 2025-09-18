let rock = document.querySelector(".rock");
let paper = document.querySelector(".paper");
let scissor = document.querySelector(".scissor");


let computerScore = document.getElementById("computer_Score");
let userScore = document.getElementById("user_Score");
let userChoiceBox = document.getElementById("user_chocie");
let computerChoiceBox = document.getElementById("computer_chocie");
let final_result = document.getElementById("result");


let comCnt = 0;
let usrcnt = 0;

function userChoice() {
    rock.addEventListener("click",(e)=>{
        let choice = e.currentTarget.id;
        console.log("user selected",choice);
        checking_choice(choice);
    });

    paper.addEventListener("click",(e)=>{
        let choice = e.currentTarget.id;
        console.log("user selected",choice);
        checking_choice(choice);
    });

    scissor.addEventListener("click",(e)=>{
        let choice = e.currentTarget.id;
        console.log("user selected",choice);
        checking_choice(choice);
    });
}


function getDeviceChoice() {
    let device_choice = Math.floor(Math.random() * 3) + 1;

    if (device_choice === 1) {
        return "rock" ;
    } else if (device_choice === 2) {
        return "paper";
    } else {
        return "scissor";
    }
}

function checking_choice(userChoice){
    let deviceChoice = getDeviceChoice();
    console.log("device chosses",deviceChoice);
    userChoiceBox.innerText = userChoice;
    computerChoiceBox.innerText = deviceChoice;

    if(userChoice===deviceChoice){
        console.log("It's Draw");
        final_result.innerText = "DRAW";
    }else if(
        ( userChoice === "rock" && deviceChoice === "scissor") ||
        ( userChoice === "scissor" && deviceChoice === "paper") ||
        ( userChoice === "paper" && deviceChoice === "rock")
    ){
        usrcnt++;
        userScore.innerText = usrcnt;
        final_result.innerText = "YOU WIN";
        console.log("user win");
    }else{
        comCnt++;
        computerScore.innerText = comCnt;
        final_result.innerText = "YOU LOSE";
        console.log("device win");
    }
}

userChoice();