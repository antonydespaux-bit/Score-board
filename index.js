let homeEl = document.getElementById("home-score")
let guestEl = document.getElementById("guest-score")
let scoreHome = 0
let scoreGuest = 0

function add1H(){
    scoreHome+= 1
    homeEl.textContent = scoreHome
}
function add2H(){
    scoreHome+= 2
    homeEl.textContent = scoreHome
}
function add3H(){
    scoreHome+= 3
    homeEl.textContent = scoreHome
}
function add1G(){
    scoreGuest += 1
    guestEl.textContent = scoreGuest
}
function add2G(){
    scoreGuest += 2
    guestEl.textContent = scoreGuest
}
function add3G(){
    scoreGuest += 3
    guestEl.textContent = scoreGuest
}

let timerEl = document.getElementById("timer-el")
let totalSeconds = 120 // 2 minutes

function startTimer() {
    // setInterval exécute la fonction toutes les 1000ms (1 seconde)
    setInterval(function() {
        totalSeconds -= 1
        
        let minutes = Math.floor(totalSeconds / 60)
        let seconds = totalSeconds % 60
        
        // Affichage (petit bonus pour le "0" devant les secondes)
        if (seconds < 10) {
            timerEl.textContent = minutes + ":0" + seconds
        } else {
            timerEl.textContent = minutes + ":" + seconds
        }
    }, 1000)
}