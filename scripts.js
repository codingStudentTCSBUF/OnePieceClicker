const btn = document.getElementById("btn")
const score = document.getElementById("score")
const ebzoros = document.getElementById("ebzoros")
const btnzoro = document.getElementById("eb zoro")
const ussbtn = document.getElementById("ussbtn")
const usopp = document.getElementById("usopp")
const zlabel = document.getElementById("zlabel")
const ulabel = document.getElementById("ulabel")
const body = document.getElementById("body")


ussbtn.addEventListener("click", buyuss)
btn.addEventListener("click", increasepoints)
btnzoro.addEventListener("click", buyzoro )

let price = 10
let clicks = 1
let Usopps = 0
let points = 0
let zoros = 0
function increasepoints() {
points+=clicks 
score.textContent = `points: ${points}`
const gumgum = document.createElement("img")
gumgum.src = "GUM-GUM-FRUIT.png"
gumgum.classList.add("gumgum")
const rannum = Math.floor(Math.random() *2); 
if (rannum == 0) {
    gumgum.style.animation = "click2 2s forwards"
    gumgum.style.left = "60vw"
}
else {
    gumgum.style.animation = "click 2s forwards"
    gumgum.style.right = "60vw"
}
body.appendChild(gumgum)
}


function buyzoro() {
if (points >= 10 * zoros + 10) {
    points -= 10 * zoros +10
    zoros += 1
    zlabel.textContent = `Adds however many zoros you have per second. Price: ${10 * zoros + 10}`
    score.textContent = `Points: ${points}`
    ebzoros.textContent = `Zoros: ${zoros}`
}
}

function zorospersec() {
    points += zoros
     ebzoros.textContent = `Zoros: ${zoros}`
     score.textContent = `points: ${points}`
}
// setInterval(zorospersec, 1000)




function buyuss() {
if (points >= 5 * Usopps + 5) {
    points -= 5 * Usopps + 5
    Usopps += 1
    clicks += 1
    ulabel.textContent = `Adds however many usopps you have to your points per click. Price: ${5 * Usopps + 5}`
    score.textContent = `points: ${points}`
    usopp.textContent = `Usopps: ${Usopps}`
}
}








