let count = 0;
let intervalID = null;

document.getElementById("startTimer").onclick = function () {

    if (intervalID === null) {
        intervalID = setInterval(function () {
            count++;
            document.getElementById("timer").innerHTML = count;
        }, 1000);
    }
};

document.getElementById("stopTimer").onclick = function () {
    clearInterval(intervalID);
    intervalID = null;
};

document.getElementById("resetTimer").onclick = function () {
    clearInterval(intervalID);
    intervalID = null;
    count = 0;
    document.getElementById("timer").innerHTML = count;
};
