function login() {
    let username = document.getElementById("username").value;
    let password = document.getElementById("password").value;
    let error = document.getElementById("error");

    if (username === "manoj" && password === "131506") {
        localStorage.setItem("loggedIn", "true");
        window.location.href = "index.html";
    } else {
        error.innerText = "Invalid username or password";
    }
}
function togglePassword() {
    let password = document.getElementById("password");

    if (password.type === "password") {
        password.type = "text";
    } else {
        password.type = "password";
    }
}
