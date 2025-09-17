
const btnEle = document.querySelectorAll("button")
const userScoreEle = document.getElementById("user-score")
const compScoreEle = document.getElementById("comp-score")
const resultEle = document.getElementById("result")

let userScore = 0
let compScore = 0



btnEle.forEach((btn)=>{
    btn.addEventListener("click", ()=>{
        // console.log("you clicked on", btn.id);
        // console.log("computer choice",compChoice());
        const result = playRound(btn.id, compChoice())
        // console.log(result);
        resultEle.textContent = result
    })
})

function compChoice(){
    const choices = ["rock","paper","scissor"]

   const randomChoice = Math.floor(Math.random()*choices.length)
   return choices[randomChoice]
}

function playRound(userSelection, comSelection){
    if(userSelection === comSelection){
        return "It's a tie!"
    }else if(
        (userSelection === "rock" && comSelection === "scissor")||
        (userSelection === "paper" && comSelection === "rock")||
        (userSelection === "scissor" && comSelection === "paper")
    ){
        userScore++
        userScoreEle.textContent = userScore
        return `You Won! ${userSelection} beats ${comSelection}`
    } else{
        compScore++
        compScoreEle.textContent = compScore
        return `You lose! ${comSelection} beats ${userSelection}`
    }
}

