// 🌟 SWITCHING TABS
function switchTab(tab) {
  const signInTab = document.querySelector('.tab:nth-child(1)');
  const signUpTab = document.querySelector('.tab:nth-child(2)');
  const signInForm = document.getElementById('signin-form');
  const signUpForm = document.getElementById('signup-form');

  if (tab === 'signin') {
    signInTab.classList.add('active');
    signUpTab.classList.remove('active');
    signInForm.classList.add('active-form');
    signUpForm.classList.remove('active-form');
  } else {
    signInTab.classList.remove('active');
    signUpTab.classList.add('active');
    signInForm.classList.remove('active-form');
    signUpForm.classList.add('active-form');
  }
}

// 🧙‍♀️ HANDLE SIGN UP & AUTO-LOGIN
document.getElementById("signup-form").addEventListener("submit", function (e) {
  e.preventDefault();

  const name = this.querySelector("input[placeholder='Full name']").value.trim();
  const email = this.querySelector("input[placeholder='Email address']").value.trim();
  const password = this.querySelector("input[placeholder='Create password']").value.trim();

  let users = JSON.parse(localStorage.getItem("tarotUsers")) || [];

  const userExists = users.find(u => u.email === email);
  if (userExists) {
    alert("User already exists with this email. Please Sign In.");
    switchTab("signin");
    return;
  }

  const newUser = { name, email, password };
  users.push(newUser);
  localStorage.setItem("tarotUsers", JSON.stringify(users));
  localStorage.setItem("tarotUserName", name); // save name for reading page

  alert(`Account created! Welcome, ${name}  You're now logged in.`);
  window.location.href = "main.html";
});

// 🔐 HANDLE SIGN IN
document.getElementById("signin-form").addEventListener("submit", function (e) {
  e.preventDefault();

  const email = this.querySelector("input[placeholder='Email address']").value.trim();
  const password = this.querySelector("input[placeholder='Password']").value.trim();

  const users = JSON.parse(localStorage.getItem("tarotUsers")) || [];

  const matchedUser = users.find(u => u.email === email && u.password === password);
  if (matchedUser) {
    localStorage.setItem("tarotUserName", matchedUser.name);
    alert(`Welcome back, ${matchedUser.name} `);
    window.location.href = "main.html";
  } else {
    alert("Invalid email or password. Try again or create an account.");
  }
});
