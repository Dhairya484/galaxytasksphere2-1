let totalSeconds = 300; // default 5 minutes
let timerInterval;
let running = false;

// Function to play a short beep using Web Audio API, repeated 3 times
function playBeep() {
    for (let i = 0; i < 3; i++) {
        setTimeout(() => {
            const ctx = new AudioContext();
            const o = ctx.createOscillator();
            const g = ctx.createGain();

            g.gain.value = 0.2; // volume
            o.connect(g);
            g.connect(ctx.destination);

            o.frequency.value = 1000; // 1000 Hz
            o.start();
            setTimeout(() => o.stop(), 300); // 300 ms beep
        }, i * 400); // 400ms apart
    }
}

function updateDisplay() {
    const hours = String(Math.floor(totalSeconds / 3600)).padStart(2, '0');
    const minutes = String(Math.floor((totalSeconds % 3600) / 60)).padStart(2, '0');
    const seconds = String(totalSeconds % 60).padStart(2, '0');
    document.getElementById('timer').textContent = `${hours}:${minutes}:${seconds}`;
}

function startTimer() {
    if (running || totalSeconds <= 0) return;
    running = true;
    document.getElementById('message').textContent = ""; // clear message
    timerInterval = setInterval(() => {
        if (totalSeconds > 0) {
            totalSeconds--;
            updateDisplay();
        } else {
            clearInterval(timerInterval);
            running = false;
            playBeep(); // beep using oscillator
            document.getElementById('message').textContent = "Time's up! ⏰";
        }
    }, 1000);
}

function pauseTimer() {
    running = false;
    clearInterval(timerInterval);
}

function resetTimer() {
    running = false;
    clearInterval(timerInterval);
    totalSeconds = 0;
    updateDisplay();
    document.getElementById('message').textContent = "";
}

function setTimer() {
    const h = parseInt(document.getElementById('hours').value) || 0;
    const m = parseInt(document.getElementById('minutes').value) || 0;
    const s = parseInt(document.getElementById('seconds').value) || 0;

    totalSeconds = h * 3600 + m * 60 + s;
    updateDisplay();
    document.getElementById('message').textContent = "";
}

// Initialize display
updateDisplay();
