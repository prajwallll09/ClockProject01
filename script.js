// Format control
let is24Hour = true;

// Load saved mode
let savedMode = localStorage.getItem("mode") || "light";
document.body.classList.add(savedMode);

// Clock Function
function updateClock() {
    let now = new Date();

    let h = now.getHours();
    let m = String(now.getMinutes()).padStart(2, '0');
    let s = String(now.getSeconds()).padStart(2, '0');

    let session = "";

    if (!is24Hour) {
        session = h >= 12 ? " PM" : " AM";
        h = h % 12 || 12;
    }

    h = String(h).padStart(2, '0');

    document.getElementById("clock").innerText = h + ":" + m + ":" + s + session;

    // Date
    let options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
    let today = now.toLocaleDateString(undefined, options);
    document.getElementById("date").innerText = today;
}

setInterval(updateClock, 1000);
updateClock();

// Mode Toggle
document.getElementById("toggleMode").onclick = () => {
    let body = document.body;

    if (body.classList.contains("light")) {
        body.classList.replace("light", "dark");
        localStorage.setItem("mode", "dark");
    } else {
        body.classList.replace("dark", "light");
        localStorage.setItem("mode", "light");
    }
};

// Format Toggle
document.getElementById("formatBtn").onclick = () => {
    is24Hour = !is24Hour;
};