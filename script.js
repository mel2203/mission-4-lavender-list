//form title
const formTitle = document.getElementById('form-title'); //dom for form title
const confirmPasswordContainer = document.getElementById('confirm-password-container'); //dom for confirm password container
const submitButton = document.getElementById('submit'); //dom for submit button (triggered when user presses login/signup)
const toggleLink = document.getElementById('toggle-link'); //dom for toggle link (triggered when they press sign up)

//toggle between login and signup
function toggleAuth() {
  const isLoginForm = formTitle.textContent === 'Login'; 
  formTitle.textContent = isLoginForm ? 'Sign Up' : 'Login';
  submitButton.textContent = isLoginForm ? 'Sign Up' : 'Login';
  toggleLink.textContent = isLoginForm ? 'Login' : 'Sign Up';
  confirmPasswordContainer.style.display = isLoginForm ? 'block' : 'none';
}