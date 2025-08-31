
let scoreA = document.querySelector('#count-a');
let scoreB = document.querySelector('#count-b');
let addA = document.querySelector('#increaseA');
let addB = document.querySelector('#increaseB');
let subA = document.querySelector('#decreaseA');
let subB = document.querySelector('#decreaseB');
let reset = document.querySelector('#reset-btn');
let saveA = document.querySelector('#saveA');
let saveB = document.querySelector('#saveB');
let lastScoreA = document.querySelector('#lastScoreA')
let lastScoreB = document.querySelector('#lastScoreB')

let countA = 0;
let countB = 0;

addA.addEventListener('click', function() {
     countA += 1
    scoreA.textContent = countA
})

addB.addEventListener('click', function() {
     countB += 1
    scoreB.textContent = countB
})

subA.addEventListener('click', function(){
    countA -= 1
    scoreA.textContent = countA
})

subB.addEventListener('click', function(){
    countB -= 1
    scoreB.textContent = countB
})

reset.addEventListener('click', function(){
    scoreA.textContent = 0
    scoreB.textContent = 0
    countA = 0
    countB = 0
})

saveA.addEventListener('click', function() {
    let teamA = countA + " - "
    lastScoreA.textContent += teamA
})

saveB.addEventListener('click', function() {
    let teamB = countB + " - "
    lastScoreB.textContent += teamB
})