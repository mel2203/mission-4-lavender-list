//firstly, create variables to store the DOM elements that we will be interacting 
// we need : login form, signup form, confirm password field, submit button, and toggle link (to switch between login and signup)
//get the DOM elements by their IDs


//form title
const formTitle = document.getElementById('form-title'); //dom for form title from html line 23 
const confirmPasswordContainer = document.getElementById('confirm-password-container'); //dom for confirm password container line 39
const submitButton = document.getElementById('submit'); //dom for submit button (triggered when user presses login/signup)
const toggleLink = document.getElementById('toggle-link'); //dom for toggle link (triggered when they press sign up)

//toggle between login and signup
function toggleAuth() { //function to toggle between login and signup forms
  const isLoginForm = formTitle.textContent === 'Login';  //check if the form title is 'Login', if it is, then this is a login form, else it is a signup form
  formTitle.textContent = isLoginForm ? 'Sign Up' : 'Login';//reads the current text in <h2> which is our form title, if it says login, then this is true. else it is false (meaning it is a signup form)
  submitButton.textContent = isLoginForm ? 'Sign Up' : 'Login';//if it is a login form, then the button should say sign up, else it should say login
  toggleLink.textContent = isLoginForm ? 'Login' : 'Sign Up';//same but flipped (reversed) for the toggle link
  confirmPasswordContainer.style.display = isLoginForm ? 'block' : 'none';// only true if signup (only signup requires confirm password), else it is false and we hide the confirm password field
}
//one function to handle both login and signup switching between the two forms

//create empty array to store users
let users = []; //will be pushed from the signup function later

//function to handle login submission and compare with the users array
function login(username, password) { //input parameters are the username and password that the user enters in the form
  const user = users.find( //find in the array of users, the user that matches the username and password entered in the form
    (u) => u.username === username && u.password === password
  );
  if (user) {
    alert('Successfully login!');
    // Show dashboard and hide login section
    document.getElementById('login-section').style.display = 'none'; //if user exists, swap and hide the login and enter dahsboard (swap /hide)
    document.getElementById('dashboard-section').style.display = 'block'; //display dashboard when login successful
  } else {
    alert('User not found. Please sign up first.'); //not found not swap
  }
}

//get the input fields for username, password, and confirm password
const usernameInput = document.getElementById('username');
const passwordInput = document.getElementById('password');
const confirmPasswordInput = document.getElementById('confirm-password');

//signup function to add new user to the users array
function signup(username, password, confirmPassword) { //3 parameters for signup function, username, password, and confirm password
  if (password !== confirmPassword) {
    alert("Passwords don't match");
  } else {
    users.push({
      username: username,
      password: password,
    });
    alert('Sign up successful! You can now log in.');
    toggleAuth();
  }
}

function handleSubmit() { //function to handle the submission of the form, triggered when the user presses the submit button
  const isLoginForm = formTitle.textContent === 'Login';      //check if the form is a login form or a signup form
  const username = usernameInput.value; //get the value of the username input field
  const password = passwordInput.value;//get the value of the password input field
  const confirmPassword = confirmPasswordInput.value;//get the value of the confirm password input field

  if (isLoginForm) { //checks if isLoginForm is true, then show login, else show sign up
    login(username, password);
  } else {
    signup(username, password, confirmPassword);
  }
}
//why do we need the handleSumbit function. rn we only have one button, and rn the button doesnt know if we are in login or sign up mode (toggle auth and everything else is settled),
//only the button is like "uhh what mode are we in now" even tho labels are different, we still need a function that differentiates between the two WHEN the button is pressed

//okay login passed now move on to next section
// ----------------------- hi ruben 
//INSIDE OF THE DASHBOARD SECTION

//function for getActivity to fetch activities from the API and display them in the dashboard
async function getActivity() {
    const response = await fetch(`https://random-activity-sigmo.vercel.app/api/random`); //fetch the data from the API endpoint
  if (response.ok) {//like if get 200-299 response, then it is ok, else it is not ok and we throw an error (404 and 500 is false)
    const data = await response.json(); //javascript object notation 
    currentActivity = data; //saves the fetched data into currentActivity
    document.getElementById('activity').textContent = data.activity;
    return data;
  } else {
    throw new Error('Error fetching activity data.'); //if the response is not ok, then we throw an error and display it in the console
  }
}

const savedActivities = []; //array to store saved activities
let currentActivity = null; //variable to store the current activity

//save activity function to save the current activity to the savedActivities array
function saveActivity() {
    if (currentActivity === null) { return ; } //if there is no current activity, return and do nothing
    const alreadySaved = savedActivities.find((item) => item.key === currentActivity.key); //check if the current activity is already saved in the savedActivities array
    if (alreadySaved) {
        alert('Activity already saved!'); //so inccase there is a saved activity with same key, dont save it and alert (prevents duplicates)
        return;
    }
    savedActivities.push(currentActivity); //if not already saved, push the current activity to the savedActivities array
    updateSavedActivities(); //update the saved activities list in the dashboard
}

//update the saved activities list in the dashboard
function updateSavedActivities() { //function to update saved activities list in the dashboard, triggered when the user saves an activity
  const savedActivitiesList = document.getElementById('saved-activities');
  savedActivitiesList.innerHTML = ''; //set as empty
  savedActivities.forEach((activity) => {
    const li = document.createElement('li');
    li.className = 'quest-item'; //to style in cass and bootstrap
    li.innerHTML = `
<p class="quest-title mb-1">${activity.activity}</p>
    <p class="quest-meta mb-0">${activity.type} · ${activity.participants} people · ${activity.price} lyana coins</p>
`;
    savedActivitiesList.appendChild(li);
  });
}

function logout() { //function to handle logout, triggered when the user presses the logout button
  document.getElementById('login-section').style.display = 'block'; //show the login section
  document.getElementById('dashboard-section').style.display = 'none'; //hide the dashboard section
  usernameInput.value = ''; //clear the username input field
  passwordInput.value = ''; //clear the password input field
  confirmPasswordInput.value = ''; //clear the confirm password input field
}