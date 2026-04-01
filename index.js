
let sum1 = document.getElementById("sum-el1")

let sum2 = document.getElementById("sum-el2")

let timeEl = document.getElementById("time")
let leadEl = document.getElementById("lead")

let remTime = 48 * 60 // 1200sec
let hScore = 0
let gScore = 0

let intervalId = null
let isShort = false

function renderTime() {
    let min = Math.floor(remTime / 60) // 20min
    let sec = remTime % 60 //

    if (min < 10 ) {
        min = "0" + min
    }

    if ( sec < 10){
        sec = "0" + sec
    }
    timeEl.innerText = min + " : " + sec
}


function timer() {
    if (remTime === 0){
        clearInterval(intervalId)
        intervalId = null
    }

    remTime -= 1
    renderTime()
}

 function startTimer () {
    if (remTime === 0 || intervalId!== null) {
        return 
    }
   intervalId = setInterval(timer, 1000)

 }

function chTimer() {
    clearInterval(intervalId)
    intervalId = null
    if (isShort === false) {
        remTime = 5 * 60
        isShort = true
    } else {
        remTime = 48 * 60
        isShort = false
    }
    renderTime()
} 


function pauseTimer() {
    clearInterval(intervalId)
    intervalId = null
    
}


function leadTeam() {
    let leading 
    if ( hScore > gScore) {
       leadEl.innerText = "Lead Is HOME"
      
    } else if ( hScore < gScore){
        leadEl.innerText = "Lead Is GUEST"
    } else if (hScore === 0 && gScore === 0) {
        leadEl.innerText = " "
    } else {
        leadEl.innerText = "Its A TIE"
    }
   
}


function homeadd1() {
  hScore += 1
  sum1.innerText = hScore
  leadTeam()

}

function homeadd2() {
  hScore += 2
  sum1.innerText = hScore
  leadTeam()

}

function homeadd3() {
  hScore += 3
  sum1.innerText = hScore
  leadTeam()

}
function reset1(){
    hScore = 0
    sum1.innerText = hScore
    leadTeam()
}
function newGame (){
    
    remTime = 48 * 60
    clearInterval(intervalId)
    renderTime()

    hScore = 0
    gScore = 0
    leadEl.innerText = " "
    sum1.innerText = hScore
    sum2.innerText = gScore
}

////////////////

function guestadd1() {
  gScore += 1
  sum2.innerText = gScore
  leadTeam()

}

function guestadd2() {
  gScore += 2
  sum2.innerText = gScore
  leadTeam()

}

function guestadd3() {
  gScore += 3
  sum2.innerText = gScore
  leadTeam()

}
function reset2(){
    gScore = 0
    sum2.innerText = gScore
    leadTeam()
}
leadTeam()
renderTime()