const input = document.querySelector(".email-input");
const inputWrapper = document.querySelector(".input-wrapper");
const popup = document.querySelector(".success-message");
const btn = document.querySelector(".notify-btn");
btn.addEventListener("click", () => {
  event.preventDefault();
  inputWrapper.classList.remove("error", "error2");
  if (input.value === "") {
    inputWrapper.classList.add("error2");
    input.value = "";
  } else if (!/^[a-zA-Z0-9._%+-]+@gmail\.com$/.test(input.value)) {
    inputWrapper.classList.add("error");
    input.value = "";
  } else {
    popup.classList.add("active");
    input.value = "";
    setTimeout(() => {
      popup.classList.remove("active");
    }, 3000);
  }
});
input.addEventListener("keydown", (event) => {
  if (event.key === "Enter") {
    event.preventDefault();
    btn.click();
  }
});
input.addEventListener("input", () => {
  inputWrapper.classList.remove("error", "error2");
});
