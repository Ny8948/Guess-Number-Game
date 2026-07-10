let random = Math.floor(Math.random() * 100) + 1;

let attempts = 0;
let score = 100;
let seconds = 0;

let result = document.getElementById("result");

setInterval(function () {

    seconds++;

    document.getElementById("timer").innerHTML = seconds;

}, 1000);

function checkGuess() {

    let guess = Number(document.getElementById("guess").value);

    attempts++;

    document.getElementById("attempt").innerHTML = attempts;

    if (guess == random) {

        result.innerHTML = "Congratulations! You Won.";

        result.style.color = "green";

    }

    else if (guess < random) {

        result.innerHTML = "Too Low! Try Again.";

        result.style.color = "red";

        score -= 10;

    }

    else {

        result.innerHTML = " Too High! Try Again.";

        result.style.color = "red";

        score -= 10;

    }

    if(score < 0){
        score = 0;
    }

    document.getElementById("score").innerHTML = score;

}

function playAgain(){

    random = Math.floor(Math.random() * 100) + 1;

    attempts = 0;

    score = 100;

    seconds = 0;

    document.getElementById("attempt").innerHTML = attempts;

    document.getElementById("score").innerHTML = score;

    document.getElementById("timer").innerHTML = seconds;

    document.getElementById("guess").value = "";

    result.innerHTML = "";

}