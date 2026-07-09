var usernameInput = document.getElementById("usernameInput");
var passwordInput = document.getElementById("passwordInput");
var loginBtn = document.getElementById("loginBtn");
var errorMsg = document.getElementById("errorMsg");

function handlelogin() {
    var username = usernameInput.value;
    var password = passwordInput.value;

    if (username === "" || password === "") {
        errorMsg.textContent = "Please fill in all fields";
        errorMsg.style.color = "red";
    } else {
        window.location.href = "profile.html";
    }
}

loginBtn.addEventListener("click", handlelogin);