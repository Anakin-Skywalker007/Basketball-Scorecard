let add1pointHomeTeam = document.getElementById("add1point-hometeam")
let add2pointHomeTeam = document.getElementById("add2point-hometeam")
let add3pointHomeTeam = document.getElementById("add3point-hometeam")
let add1pointGuestTeam = document.getElementById("add1point-guestteam")
let add2pointGuestTeam = document.getElementById("add2point-guestteam")
let add3pointGuestTeam = document.getElementById("add3point-guestteam")
let resetHomeScore = document.getElementById("reset-homescore")
let resetGuestScore = document.getElementById("reset-guestscore")
let newGame = document.getElementById("newgame")

let homeTeamScore = document.getElementById("hometeam-score")
let guestTeamScore = document.getElementById("guestteam-score")

let currentHomeScore = 0
let currentGuestScore = 0

add1pointHomeTeam.addEventListener('click', function() {

    currentHomeScore += 1
    homeTeamScore.textContent = currentHomeScore

})


add2pointHomeTeam.addEventListener('click', function() {

    currentHomeScore += 2
    homeTeamScore.textContent = currentHomeScore

})


add3pointHomeTeam.addEventListener('click', function() {

    currentHomeScore += 3
    homeTeamScore.textContent = currentHomeScore

})

add1pointGuestTeam.addEventListener('click', function() {

    currentGuestScore += 1
    guestTeamScore.textContent = currentGuestScore
    
})

add2pointGuestTeam.addEventListener('click', function() {

    currentGuestScore += 2
    guestTeamScore.textContent = currentGuestScore

})

add3pointGuestTeam.addEventListener('click', function() {

    currentGuestScore += 3
    guestTeamScore.textContent = currentGuestScore

})

resetHomeScore.addEventListener('dblclick', function() {
    homeTeamScore.textContent = 0
    currentHomeScore = 0
})

resetGuestScore.addEventListener('dblclick', function() {
    guestTeamScore.textContent = 0
    currentGuestScore = 0

})

newGame.addEventListener('click', function() {
    homeTeamScore.textContent = 0
    guestTeamScore.textContent = 0
    currentHomeScore = 0
    currentGuestScore = 0

})


