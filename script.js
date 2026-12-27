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
};


// ALARM SOUND

let audioContext;
let soundTimer;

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

    oscillator.start();

    gain.gain.setValueAtTime(0.2, audioContext.currentTime);
    gain.gain.exponentialRampToValueAtTime(
        0.001,
        audioContext.currentTime + duration
    );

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

    function nextTone() {
        if (!soundTimer) return;

        playTone(selectedTones[index], 0.25);
        index = (index + 1) % selectedTones.length;
        soundTimer = setTimeout(nextTone, 400);
    }

    soundTimer = setTimeout(nextTone, 0);
}

function stopSound() {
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
        alert("Alarm ringing! Press OK to stop.");
        stopSound();
    }
}, 1000);
