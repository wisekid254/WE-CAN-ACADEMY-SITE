// =========================================================================
// 1. SELECTING ALL BASIC LAYOUT VIEW PAGES FROM THE HTML ELEMENT DOM TREE
// =========================================================================
const signupPage = document.getElementById('signup-page');
const loginPage = document.getElementById('login-page');
const dashboardPage = document.getElementById('dashboard-page');

// Selecting the core interactive action registration and login form wrappers
const signupForm = document.getElementById('signup-form');
const loginForm = document.getElementById('login-form');

// Selecting specific error banner tracking areas 
const signupError = document.getElementById('signup-error');
const loginError = document.getElementById('login-error');


// =========================================================================
// 2. ROUTER SWITCH INTERFACE NAVIGATION TOGGLE CONTROLLERS
// =========================================================================

// Click listener to toggle away from Create Account view card to Sign In form view
document.getElementById('go-to-login').addEventListener('click', function() {
    signupPage.classList.add('hidden');
    loginPage.classList.remove('hidden');
});

// Click listener to toggle away from Sign In form view card to Create Account view
document.getElementById('go-to-signup').addEventListener('click', function() {
    loginPage.classList.add('hidden');
    signupPage.classList.remove('hidden');
});


// =========================================================================
// 3. ACCOUNT CREATION VALIDATION & LOCAL STORAGE STORAGE LOGIC
// =========================================================================
signupForm.addEventListener('submit', function(event) {
    // Stop the browser from automatically refreshing the window page layout
    event.preventDefault();
    signupError.classList.add('hidden');

    // Pull string input text value states from the registration boxes
    const nameValue = document.getElementById('user-name').value.trim();
    const genderValue = document.getElementById('user-gender').value;
    const emailValue = document.getElementById('user-email').value.trim();
    const ageValue = document.getElementById('user-age').value.trim();
    const passValue = document.getElementById('user-pass').value.trim();
    const courseValue = document.getElementById('user-course').value;

    // Check if any block item value is empty
    if (!nameValue || !genderValue || !emailValue || !ageValue || !passValue || !courseValue) {
        signupError.innerText = "Please fill in all the registration boxes!";
        signupError.classList.remove('hidden');
        return;
    }

    // Wrap student form values together inside an Object bundle structure
    const studentProfile = {
        name: nameValue,
        gender: genderValue,
        email: emailValue,
        age: ageValue,
        password: passValue,
        course: courseValue
    };

    // Save student string text array translation securely into LocalStorage database memory keys
    localStorage.setItem('savedStudent', JSON.stringify(studentProfile));

    // Clear form layout input spaces and direct user forward to Sign In card layout
    signupForm.reset();
    alert("Account created successfully! Welcome to Season 7. Now please log in.");
    signupPage.classList.add('hidden');
    loginPage.classList.remove('hidden');
});


// =========================================================================
// 4. SIGN IN LOGIC & CONDITIONAL MATCH VERIFICATION CAPABILITIES
// =========================================================================
loginForm.addEventListener('submit', function(event) {
    // Prevent standard webpage processing action default refreshes
    event.preventDefault();
    loginError.classList.add('hidden');

    const inputName = document.getElementById('login-name').value.trim();
    const inputPass = document.getElementById('login-pass').value.trim();

    // Check if input forms were submitted empty
    if (!inputName || !inputPass) {
        loginError.innerText = "Please fill in your name and password details!";
        loginError.classList.remove('hidden');
        return;
    }

    // Pull down data values stored inside browser storage
    const databaseRecord = localStorage.getItem('savedStudent');

    if (!databaseRecord) {
        loginError.innerText = "No account found! Please register a profile first.";
        loginError.classList.remove('hidden');
        return;
    }

    // Translate string plain data back into accessible JavaScript operational formats
    const savedUser = JSON.parse(databaseRecord);

    // Verify if inputs match what was registered in LocalStorage
    if (inputName === savedUser.name && inputPass === savedUser.password) {
        
        // Print personalized text to welcome banner element
        document.getElementById('welcome-banner').innerText = 
            "Hello " + savedUser.name + ", welcome back to your " + savedUser.course + " class section!";
        
        // Hide access page components and open up Dashboard view panel layout
        loginForm.reset();
        loginPage.classList.add('hidden');
        dashboardPage.classList.remove('hidden');
    } else {
        loginError.innerText = "Wrong name or password details. Try again!";
        loginError.classList.remove('hidden');
    }
});


// =========================================================================
// 5. DASHBOARD MESH LAYER TAB ROUTER LINKS ACTION CONTROLLERS
// =========================================================================
const linkHome = document.getElementById('link-home');
const linkAbout = document.getElementById('link-about');
const linkServices = document.getElementById('link-services');

const paneHome = document.getElementById('pane-home');
const paneAbout = document.getElementById('pane-about');
const paneServices = document.getElementById('pane-services');

// Navigation Link Click Event: HOME
linkHome.addEventListener('click', function(event) {
    event.preventDefault(); // Stop standard link hashtag jumps
    clearActiveTab();
    linkHome.classList.add('active');
    paneHome.classList.remove('hidden');
});

// Navigation Link Click Event: ABOUT US
linkAbout.addEventListener('click', function(event) {
    event.preventDefault();
    clearActiveTab();
    linkAbout.classList.add('active');
    paneAbout.classList.remove('hidden');
});

// Navigation Link Click Event: SERVICES
linkServices.addEventListener('click', function(event) {
    event.preventDefault();
    clearActiveTab();
    linkServices.classList.add('active');
    paneServices.classList.remove('hidden');
});

// Helper utility function to clean active text classes and conceal workspace screens
function clearActiveTab() {
    linkHome.classList.remove('active');
    linkAbout.classList.remove('active');
    linkServices.classList.remove('active');

    paneHome.classList.add('hidden');
    paneAbout.classList.add('hidden');
    paneServices.classList.add('hidden');
}


// =========================================================================
// 6. UTILITY STARTUP: DYNAMIC FOOTER DATE CALENDAR INSERTER TOOL
// =========================================================================
const currentYearElement = document.getElementById('current-year');
const systemDate = new Date();
currentYearElement.innerText = systemDate.getFullYear();
