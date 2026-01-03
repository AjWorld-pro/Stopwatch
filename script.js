let seconds = 0;
let interval = null;

const display = document.getElementById("display");

/* Update display */
function updateDisplay() {
    let hrs = Math.floor(seconds / 3600);
    let mins = Math.floor((seconds % 3600) / 60);
    let secs = seconds % 60;

    display.textContent = `${String(hrs).padStart(2,'0')}:${String(mins).padStart(2,'0')}:${String(secs).padStart(2,'0')}`;
}

/* Start stopwatch */
function start() {
    if (interval) return;
    interval = setInterval(() => {
        seconds++;
        updateDisplay();
    }, 1000);
}

/* Stop stopwatch */
function stop() {
    clearInterval(interval);
    interval = null;
}

/* Reset stopwatch */
function reset() {
    stop();
    seconds = 0;
    updateDisplay();
}

/* Initialize display */
updateDisplay();
