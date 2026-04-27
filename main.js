const registerForm = document.querySelector("#register-form");
registerForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const name = document.querySelector("#firstName");
  const lastName = document.querySelector("#lastName");
  const email = document.querySelector("#email"); //value ბეჭდავს უშუალოდ შეყვანილ მონაცემს, მის გარეშე იბეჭდება მთლიანი ინფუთი
  const password = document.querySelector("#password");
  let isValid = true;

  if (!name.value) {
    name.nextElementSibling.classList.remove("hidden"); //classList კლასს ანიჭებს ან ხსნის --- (ამ შემთხვევაში name-ის შემდეგ ელემენტს (nextElementSibling))
    isValid = false;
  } else if (name.value.length < 2) {
    let message = "minimum length is 2";
    name.nextElementSibling.textContent = message;
    name.nextElementSibling.classList.remove("hidden");
    isValid = false;
  } else {
    name.nextElementSibling.classList.add("hidden");
  }

  if (!lastName.value) {
    let message = "please enter your last name";
    lastName.nextElementSibling.textContent = message;
    lastName.nextElementSibling.classList.remove("hidden");
    isValid = false;
  } else if (lastName.value.length < 2) {
    let message = "minimum length is 2";
    lastName.nextElementSibling.textContent = message;
    lastName.nextElementSibling.classList.remove("hidden");
    isValid = false;
  } else {
    lastName.nextElementSibling.classList.add("hidden");
  }

  if (!email.value) {
    let message = "Plase enter email";
    email.nextElementSibling.textContent = message;
    email.nextElementSibling.classList.remove("hidden");
    isValid = false;
  } else if (email.value.match(/^[^\s@]+@[^\s@]+\.[^\s@]+$/) === null) {
    email.nextElementSibling.textContent = message;
    email.nextElementSibling.classList.remove("hidden");
    isValid = false;
  } else {
    email.nextElementSibling.classList.add("hidden");
  }

  if (!password.value) {
    let message = "Please enter password";
    password.nextElementSibling.textContent = message;
    password.nextElementSibling.classList.remove("hidden");
  } else if (password.value.length < 8) {
    let message = "enter 8 characters minimum";
    password.nextElementSibling.textContent = message;
    password.nextElementSibling.classList.remove("hidden");
  } else if (password.value.match(/(?=.*[!@#$%^&*])/) === null) {
    let message = "should contain at least one special character";
    password.nextElementSibling.textContent = message;
    password.nextElementSibling.classList.remove("hidden");
  } else if (password.value.match(/(?=.*[A-Z])/) === null) {
    let message = "enter at least one capital letter";
    password.nextElementSibling.textContent = message;
    password.nextElementSibling.classList.remove("hidden");
  } else if (password.value.match(/[0-9]/) === null) {
    let message = "enter at least one number";
    password.nextElementSibling.textContent = message;
    password.nextElementSibling.classList.remove("hidden");
  } else {
    password.nextElementSibling.classList.add("hidden");
  }

  if (isValid) {
    console.log(lastName.value);
    console.log(name.value);
    console.log(email.value);
    console.log(password.value); //isValid -- სანამ ველი არ შეივსება, კონსოლში არ დაიბეჭდება
    name.value = "";
    lastName.value = "";
    email.value = "";
    password.value = ""; ///გრაფაში ჩაწერილი მონაცემების გასუფთავება ისე, რომ კონსოლში ინფორმაცია შენახული რჩება
  }
});
