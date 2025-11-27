let users = JSON.parse(localStorage.getItem("user")) || [];

let form = document.getElementById("register-form");

let errorEmail = document.querySelector(".error-email");
let errorPassword = document.querySelector(".error-password");
let errorConfirmPassword = document.querySelector(".error-confirm-password");

form.onsubmit = function (e) {
  e.preventDefault();
  if (validateData(form)) {
    const newUser = {
      id: Math.floor(Math.random() * 10000),
      email: form.email.value,
      password: form.password.value,
    };
    users.push(newUser);
    localStorage.setItem("users", JSON.stringify(users));
  }
};

function validateData(form) {
  check = true;
  //validate email
  if (form.email.value === '') {
    errorEmail.innerText = "Email khong duoc de trong";
    check = false;
  } else if (!validEmail(form.email.value)) {
    //Kiem tra validate email hop le bang patterm (regex)
    errorEmail.innerText = 'Email khong hop le';
    check = false;
  } else {
    errorEmail.innerText = '';
    // Validate password
    errorPassword.innerText = 'Mat khau khong duoc de trong';
    check = false;
  } else if (!validpassword(form.password.value)) {
    errorPassword.innerText = 'Password khong hop le';
    check = false;

  } else {
    errorPassword.innerText = '';
  }
  //validate confirm password
  if (form.errorConfirmPassword.value === '') {
    errorConfirmPassword.innerText = 'Xac nhan mat khau khong dc de trong';
    check = false;

  } else if (form.password.value !== form.errorConfirmPassword.value) {
    //Kiem tra pass va confirm pass
    errorConfirmPassword.innerText  = 'Xac nhan mat khau khong trung khop';
    check = false;
  } else {
    errorConfirmPassword.innerText = '';
  }
  return check;
}

function validEmail(email) {
    // su dung regex -> regular expresssion
    return /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/.test(email);
}
function validpassword(password) {
    return /^(?=.*[A-Z])(?=.*[a-z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/.test(password);
}
