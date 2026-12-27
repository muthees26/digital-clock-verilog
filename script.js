function updateClock() {
    let now = new Date();

    let hours = String(now.getHours()).padStart(2, '0');
    let minutes = String(now.getMinutes()).padStart(2, '0');
    let seconds = String(now.getSeconds()).padStart(2, '0');

    document.getElementById("clock").textContent =
        hours + ":" + minutes + ":" + seconds;
}

setInterval(updateClock, 1000);

updateClock(); 
let alarmTime = "";
let alarmEnabled = false;

document.getElementById("setAlarm").onclick = function() {
    alarmTime = document.getElementById("alarmTime").value;

    if (alarmTime === "") {
        alert("Please select alarm time!");
    } else {
        alarmEnabled = true;
        alert("Alarm set successfully!");
    }
};

document.getElementById("toggleAlarm").onclick = function() {
    alarmEnabled = !alarmEnabled;

    document.getElementById("toggleAlarm").textContent =
        alarmEnabled ? "Alarm ON" : "Alarm OFF";
};

setInterval(function() {
    let now = new Date();

    let currentTime =
        String(now.getHours()).padStart(2, '0') + ":" +
        String(now.getMinutes()).padStart(2, '0');

    if (alarmEnabled && currentTime === alarmTime) {
        alert("Alarm ringing!");
        alarmEnabled = false;
        document.getElementById("toggleAlarm").textContent = "Alarm OFF";
    }
}, 1000);
