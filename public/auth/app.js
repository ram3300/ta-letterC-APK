const sign_in_btn = document.querySelector("#sign-in-btn");
const sign_up_btn = document.querySelector("#sign-up-btn");
const container = document.querySelector(".container");
const showPassword = document.querySelector("#show__password");

showPassword.addEventListener("click", function (even) {
  even.target.classList.toggle("show");
  if (even.target.classList.contains("show")) {
    showPassword.innerHTML = `<i class="fas fa-eye-slash"></i> Hidden Password`;
    document.querySelector("#password").setAttribute("type", "text");
  } else {
    showPassword.innerHTML = `<i class="fas fa-eye"></i> Show Password`;
    document.querySelector("#password").setAttribute("type", "password");
  }
});

sign_up_btn.addEventListener("click", () => {
  container.classList.add("sign-up-mode");
});

sign_in_btn.addEventListener("click", () => {
  container.classList.remove("sign-up-mode");
});
