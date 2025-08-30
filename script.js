// Selectors
const loginForm = document.getElementById('login-form');
const signupForm = document.getElementById('signup-form');
const dashboard = document.getElementById('dashboard');

const loginUsername = document.getElementById('login-username');
const loginPassword = document.getElementById('login-password');
const loginBtn = document.getElementById('login-btn');
const loginMsg = document.getElementById('login-msg');

const signupUsername = document.getElementById('signup-username');
const signupPassword = document.getElementById('signup-password');
const signupPasswordConfirm = document.getElementById('signup-password-confirm');
const signupBtn = document.getElementById('signup-btn');
const signupMsg = document.getElementById('signup-msg');

const showSignupLink = document.getElementById('show-signup');
const showLoginLink = document.getElementById('show-login');

const logoutBtn = document.getElementById('logout-btn');
const userNameDisplay = document.getElementById('user-name');

const primaryColorInput = document.getElementById('primary-color');
const rootStyles = document.documentElement.style;
const brandingTitle = document.getElementById('branding-title');

// --- Branding color changer ---
function setPrimaryColor(color) {
  rootStyles.setProperty('--primary-color', color);
  localStorage.setItem('primaryColor', color);
}

primaryColorInput.addEventListener('input', e => {
  setPrimaryColor(e.target.value);
});

// Load saved color on start
window.addEventListener('load', () => {
  const savedColor = localStorage.getItem('primaryColor');
  if (savedColor) {
    setPrimaryColor(savedColor);
    primaryColorInput.value = savedColor;
  }
  checkLoggedIn();
});

// --- Auth logic ---

// Show login or signup
showSignupLink.addEventListener('click', e => {
  e.preventDefault();
  signupForm.classList.remove('hidden');
  loginForm.classList.add('hidden');
  clearMessages();
});

showLoginLink.addEventListener('click', e => {
  e.preventDefault();
  loginForm.classList.remove('hidden');
  signupForm.classList.add('hidden');
  clearMessages();
});

// Clear messages helper
function clearMessages() {
  loginMsg.textContent = '';
  loginMsg.className = 'message';
  signupMsg.textContent = '';
  signupMsg.className = 'message';
}

// Validate password strength (simple)
function validatePassword(pw) {
  return pw.length >= 6;
}

// Signup
signupBtn.addEventListener('click', () => {
  const username = signupUsername.value.trim();
  const pw = signupPassword.value;
  const pwConfirm = signupPasswordConfirm.value;

  clearMessages();

  if (!username || !pw || !pwConfirm) {
    signupMsg.textContent = 'Please fill all fields.';
    signupMsg.classList.add('error');
    return;
  }
  if (!validatePassword(pw)) {
    signupMsg.textContent = 'Password must be at least 6 characters.';
    signupMsg.classList.add('error');
    return;
  }
  if (pw !== pwConfirm) {
    signupMsg.textContent = 'Passwords do not match.';
    signupMsg.classList.add('error');
    return;
  }

  // Check if user exists
  const users = JSON.parse(localStorage.getItem('users') || '{}');
  if (users[username]) {
    signupMsg.textContent = 'Username already taken.';
    signupMsg.classList.add('error');
    return;
  }

  // Save new user
  users[username] = { password: pw };
  localStorage.setItem('users', JSON.stringify(users));

  signupMsg.textContent = 'Account created! You can login now.';
  signupMsg.classList.add('success');

  // Clear fields
  signupUsername.value = '';
  signupPassword.value = '';
  signupPasswordConfirm.value = '';
});

// Login
loginBtn.addEventListener('click', () => {
  const username = loginUsername.value.trim();
  const pw = loginPassword.value;

  clearMessages();

  if (!username || !pw) {
    loginMsg.textContent = 'Please fill all fields.';
    loginMsg.classList.add('error');
    return;
  }

  const users = JSON.parse(localStorage.getItem('users') || '{}');
  if (!users[username] || users[username].password !== pw) {
    loginMsg.textContent = 'Invalid username or password.';
    loginMsg.classList.add('error');
    return;
  }

  // Save logged in user
  localStorage.setItem('loggedInUser', username);
  showDashboard(username);
});

// Logout
logoutBtn.addEventListener('click', () => {
  localStorage.removeItem('loggedInUser');
  dashboard.classList.add('hidden');
  loginForm.classList.remove('hidden');
  clearMessages();
  loginUsername.value = '';
  loginPassword.value = '';
});

// Check if user is already logged in on page load
function checkLoggedIn() {
  const username = localStorage.getItem('loggedInUser');
  if (username) {
    showDashboard(username);
  } else {
    loginForm.classList.remove('hidden');
    signupForm.classList.add('hidden');
    dashboard.classList.add('hidden');
  }
}

// Show dashboard
function showDashboard(username) {
  loginForm.classList.add('hidden');
  signupForm.classList.add('hidden');
  dashboard.classList.remove('hidden');
  userNameDisplay.textContent = username;
}
