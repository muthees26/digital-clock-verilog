
// DIGITAL CLOCK

function updateClock() {
    let now = new Date();

    let hours = String(now.getHours()).padStart(2, "0");
    let minutes = String(now.getMinutes()).padStart(2, "0");
    let seconds = String(now.getSeconds()).padStart(2, "0");

    document.getElementById("clock").textContent =
        hours + ":" + minutes + ":" + seconds;
}

setInterval(updateClock, 1000);
updateClock();


// ALARM SETTINGS

let alarmTime = "";
let alarmEnabled = false;
let alarmPlayed = false;

document.getElementById("setAlarm").onclick = function() {
    alarmTime = document.getElementById("alarmTime").value;

    if (alarmTime === "") {
        alert("Please select alarm time!");
    } else {
        stopSound();

        alarmEnabled = true;
        alarmPlayed = false;

        document.getElementById("toggleAlarm").textContent = "Alarm ON";

        alert("Alarm set successfully!");
    }
};

document.getElementById("toggleAlarm").onclick = function() {
    alarmEnabled = !alarmEnabled;

    document.getElementById("toggleAlarm").textContent =
        alarmEnabled ? "Alarm ON" : "Alarm OFF";

    if (!alarmEnabled) {
        stopSound();
    }
};


// ALARM SOUND

let audioContext;
let soundTimer;
let isPlaying = false;

function playTone(frequency, duration) {
    if (!audioContext) {
        audioContext = new AudioContext();
    }

    if (audioContext.state === "suspended") {
        audioContext.resume();
    }

    let oscillator = audioContext.createOscillator();
    let gain = audioContext.createGain();

    oscillator.frequency.value = frequency;
    oscillator.connect(gain);
    gain.connect(audioContext.destination);

    gain.gain.setValueAtTime(0.2, audioContext.currentTime);

    gain.gain.exponentialRampToValueAtTime(
        0.001,
        audioContext.currentTime + duration
    );

    oscillator.start();
    oscillator.stop(audioContext.currentTime + duration);
}

function playSelectedSound() {
    stopSound();

    let sound = document.getElementById("alarmSound").value;

    let tones = {
        classic: [800],
        chime: [523, 659, 784],
        digital: [1000, 600],
        soft: [440, 523, 659, 523],
        repeat: [900, 900, 900]
    };

    let selectedTones = tones[sound];
    let index = 0;

    isPlaying = true;

    function nextTone() {
        if (!isPlaying) return;

        playTone(selectedTones[index], 0.25);

        index = (index + 1) % selectedTones.length;

        soundTimer = setTimeout(nextTone, 400);
    }

    nextTone();
}

function stopSound() {
    isPlaying = false;
    clearTimeout(soundTimer);
    soundTimer = null;
}

document.getElementById("previewSound").onclick = function() {
    playSelectedSound();
};

document.getElementById("stopSound").onclick = function() {
    stopSound();
};


// CHECK ALARM TIME

setInterval(function() {
    let now = new Date();

    let currentTime =
        String(now.getHours()).padStart(2, "0") + ":" +
        String(now.getMinutes()).padStart(2, "0");

    if (alarmEnabled && !alarmPlayed && currentTime === alarmTime) {

        alarmPlayed = true;
        alarmEnabled = false;

        document.getElementById("toggleAlarm").textContent = "Alarm OFF";

        playSelectedSound();
    }
}, 1000);


// DARK AND LIGHT MODE

const themeToggle = document.getElementById("themeToggle");

document.body.classList.add("dark-mode");
themeToggle.textContent = "Switch to Light Mode";

themeToggle.onclick = function() {

    document.body.classList.toggle("light-mode");
    document.body.classList.toggle("dark-mode");

    themeToggle.textContent =
        document.body.classList.contains("light-mode")
        ? "Switch to Dark Mode"
        : "Switch to Light Mode";
};
