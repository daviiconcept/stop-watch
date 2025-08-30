
let isRunning = false;
let isPaused = false;
let timerInterval;
let elapsedTime = 0;

const controlButton = document.getElementById('controlButton');
const playIcon = document.getElementById('play-icon');
const pauseIcon = document.getElementById('pause-icon');
const resetIcon = document.getElementById('reset-icon');
const buttonText = document.getElementById('button-text');
const timerDisplay = document.getElementById('timer');

controlButton.addEventListener('click', () => {
    if (!isRunning) {
        startTimer();
    } else if (isRunning && !isPaused) {
        pauseTimer();
    } else if (isRunning && isPaused) {
        resetTimer();
    }
});

function startTimer() {
    timerInterval = setInterval(() => {
        elapsedTime++;
        timerDisplay.textContent = formatTime(elapsedTime);
    }, 100);
    isRunning = true;
    isPaused = false;
    toggleIcons(playIcon, pauseIcon);
    buttonText.textContent = 'Pause';
}

function pauseTimer() {
    clearInterval(timerInterval);
    isPaused = true;
    toggleIcons(pauseIcon, resetIcon);
    buttonText.textContent = 'Reset';
}

function resetTimer() {
    clearInterval(timerInterval);
    elapsedTime = 0;
    timerDisplay.textContent = '00:00';
    isRunning = false;
    isPaused = false;
    toggleIcons(resetIcon, playIcon);
    buttonText.textContent = 'Start';
}

function toggleIcons(hideIcon, showIcon) {
    hideIcon.style.display = 'none';
    showIcon.style.display = 'inline';
}

function formatTime(seconds) {
    const minutes = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${minutes}:${secs < 10 ? '0' + secs : secs}`;
}

