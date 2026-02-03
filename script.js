const form = document.getElementById("loginForm");
const message = document.getElementById("message");

form.addEventListener("submit", function (e) {
  e.preventDefault();

  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;

  if (email === "admin@tdc.com" && password === "123456") {
    message.style.color = "#00ff9d";
    message.textContent = "Login successful ✅";
  } else {
    message.style.color = "#ff6b6b";
    message.textContent = "Invalid email or password ❌";
  }
});
