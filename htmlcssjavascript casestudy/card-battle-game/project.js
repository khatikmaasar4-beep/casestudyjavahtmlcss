let playerHealth = 100
let aiHealth = 100
let score = 0

let cards = []
let playerCard
let aiCard

fetch("project.json")
.then(res => res.json())
.then(data => {
cards = data
drawCard()
})

function drawCard(){

playerCard = cards[Math.floor(Math.random()*cards.length)]
aiCard = cards[Math.floor(Math.random()*cards.length)]

document.getElementById("playerCard").innerHTML = `
<img src="${playerCard.image}">
<h3>${playerCard.name}</h3>
Power: ${playerCard.power}<br>
Defense: ${playerCard.defense}
`

document.getElementById("aiCard").innerHTML = `
<img src="${aiCard.image}">
<h3>${aiCard.name}</h3>
Power: ${aiCard.power}<br>
Defense: ${aiCard.defense}
`
}

function attack(){

let damage = playerCard.power - aiCard.defense

if(damage < 0) damage = 5

aiHealth -= damage

aiTurn()

updateHealth()

checkWinner()
}

function defend(){

playerHealth += 5

aiTurn()

updateHealth()

}

function special(){

let damage = playerCard.power * 1.5

aiHealth -= damage

aiTurn()

updateHealth()

checkWinner()
}

function aiTurn(){

let damage = aiCard.power - playerCard.defense

if(damage < 0) damage = 5

playerHealth -= damage

}

function updateHealth(){

document.getElementById("playerHealth").style.width =
playerHealth+"%"

document.getElementById("aiHealth").style.width =
aiHealth+"%"

}

function checkWinner(){

if(aiHealth <= 0){

alert("You Win!")

score += 10

document.getElementById("score").innerText = score

saveScore()

resetGame()

}

if(playerHealth <= 0){

alert("You Lose!")

resetGame()

}

}

function saveScore(){

let scores = JSON.parse(localStorage.getItem("leaderboard")) || []

scores.push(score)

scores.sort((a,b)=>b-a)

localStorage.setItem("leaderboard",JSON.stringify(scores))

showLeaderboard()

}

function showLeaderboard(){

let scores = JSON.parse(localStorage.getItem("leaderboard")) || []

let list = document.getElementById("leaderboard")

list.innerHTML=""

scores.slice(0,5).forEach(s=>{

let li = document.createElement("li")

li.innerText = s

list.appendChild(li)

})

}

function resetGame(){

playerHealth = 100
aiHealth = 100

updateHealth()

drawCard()

}

showLeaderboard()