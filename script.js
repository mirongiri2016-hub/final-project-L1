var colors = ["lightcoral", "lightgreen", "lightblue", "lightyellow"];
var index = 0;

// NAVIGATION
function goToGK() {
    window.location.href = "gk.html";
}
function goToMath() {
    window.location.href = "math.html";
}
function goToScience() {
    window.location.href = "science.html";
}

// LOGIN
function login() {
    var u = document.getElementById("username").value;
    var p = document.getElementById("password").value;

    if (u === localStorage.getItem("username") && p === localStorage.getItem("password")) {
        alert("Login Success");
        window.location.href = "index.html";
    } else {
        alert("Invalid");
    }
}

// REGISTER
function register() {
    var u = document.getElementById("regUser").value;
    var p = document.getElementById("regPass").value;

    localStorage.setItem("username", u);
    localStorage.setItem("password", p);

    alert("Registered!");
    window.location.href = "login.html";
}

// LOGOUT
function logout() {
    localStorage.clear();
    alert("Logged out");
    window.location.href = "login.html";
}

// QUIZ
var colors = ["#d4edda", "#f8d7da"];

function checkAnswer(isCorrect) {

    if (isCorrect) {
        document.body.style.backgroundColor = colors[0];
        alert("Correct Answer ✔");
    } else {
        document.body.style.backgroundColor = colors[1];
        alert("Wrong Answer ❌");
    }
}