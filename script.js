const timeDisplay = document.getElementById('time');
const workIntervalDisplay = document.getElementById('work-interval');
const breakIntervalDisplay = document.getElementById('break-interval');
const startButton = document.getElementById('start-button');
const pauseButton = document.getElementById('pause-button');
const resetButton = document.getElementById('reset-button');
const increaseTimeButton = document.getElementById('increase-time');
const decreaseTimeButton = document.getElementById('decrease-time');
const app = document.getElementById('app');
const timerBox = document.getElementById('timer-box');
const timeButtons = document.querySelectorAll('.time-button');
const ctrlButtons = document.querySelectorAll('.ctrl-button');

let isRunning = false;
let timeMin = 25;
let timeSec = 0;
let onBreak = false;
let workInterval = 0;
let breakInterval = 0;
let timer;

const clockLoop = new Howl({
    src: ['media/clock.mp3'],
    loop: true
});

const bellSfx = new Howl({
    src: ['media/bell.mp3'],
});

const workBackgroundColor = "#194885";
const workButtonColor = "#215FB0";
const breakBackgroundColor = "#4A0000";
const breakButtonColor = "#800000";

function updateTimerDisplay() {
    timeDisplay.textContent = `${timeMin}:${timeSec < 10 ? '0' + timeSec : timeSec}`;
}

function updateIntervalDisplay() {
    workIntervalDisplay.textContent = workInterval;
    breakIntervalDisplay.textContent = breakInterval;
}

function updateButtonColors() {
    const backgroundColor = onBreak ? breakBackgroundColor : workBackgroundColor;
    const buttonColor = onBreak ? breakButtonColor : workButtonColor;

    app.style.backgroundColor = backgroundColor;
    timerBox.style.backgroundColor = buttonColor;

    timeButtons.forEach(button => {
        button.style.backgroundColor = backgroundColor;
    });

    ctrlButtons.forEach(button => {
        button.style.backgroundColor = buttonColor;
    });
}

function startTimer() {
    if (!isRunning) {
        isRunning = true;
        clockLoop.play();
        timer = setInterval(() => {
            if (timeSec > 0) {
                timeSec--;
            } else if (timeMin > 0) {
                timeMin--;
                timeSec = 59;
            } else {
                bellSfx.play();
                clockLoop.stop();
                if (onBreak) {
                    onBreak = false;
                    breakInterval++;
                    timeMin = 25;
                } else {
                    onBreak = true;
                    workInterval++;
                    timeMin = 5;
                }
                updateButtonColors();
                updateIntervalDisplay();
            }
            updateTimerDisplay();
        }, 1000);
    }
}

function pauseTimer() {
    isRunning = false;
    clockLoop.pause();
    clearInterval(timer);
}

function resetTimer() {
    pauseTimer();
    timeMin = 25;
    timeSec = 0;
    workInterval = 0;
    breakInterval = 0;
    onBreak = false;
    updateButtonColors();
    updateTimerDisplay();
    updateIntervalDisplay();
}

function increaseTime() {
    if (timeMin < 100) {
        timeMin++;
        updateTimerDisplay();
    }
}

function decreaseTime() {
    if (timeMin > 0) {
        timeMin--;
        updateTimerDisplay();
    }
}

startButton.addEventListener('click', startTimer);
pauseButton.addEventListener('click', pauseTimer);
resetButton.addEventListener('click', resetTimer);
increaseTimeButton.addEventListener('click', increaseTime);
decreaseTimeButton.addEventListener('click', decreaseTime);

// Initial setup
updateButtonColors();
updateTimerDisplay();
updateIntervalDisplay();
