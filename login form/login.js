document.getElementById("loginForm").addEventListener("submit", function(e) {
  e.preventDefault();

  let username = document.getElementById("name").value.trim();
  let password = document.getElementById("password").value;
  let message = document.getElementById("message");

  if (username === "sabarik" && password === "Sabarik@2005") {
    message.textContent = "Login Successful!";
    message.style.color = "white";
  } else {
    message.textContent = "Invalid Username or Password!";
    message.style.color = "White";
  }
});
