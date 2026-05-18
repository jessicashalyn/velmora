/* ================= LOGIN IMAGE ================= */

document.getElementById("loginImage").src =
    "https://images.unsplash.com/photo-1529139574466-a303027c1d8b?q=80&w=1200&auto=format&fit=crop";

/* ================= ELEMENTS ================= */

const loginToggle =
    document.getElementById("loginToggle");

const signupToggle =
    document.getElementById("signupToggle");

const loginForm =
    document.getElementById("loginForm");

const signupForm =
    document.getElementById("signupForm");

const switchToSignup =
    document.getElementById("switchToSignup");

const switchToLogin =
    document.getElementById("switchToLogin");

const popup =
    document.getElementById("popup");

const popupTitle =
    document.getElementById("popupTitle");

const popupMessage =
    document.getElementById("popupMessage");

const closePopup =
    document.getElementById("closePopup");

/* ================= FORM SWITCH ================= */

function showLogin() {

    loginForm.classList.add("active-form");
    signupForm.classList.remove("active-form");

    loginToggle.classList.add("active");
    signupToggle.classList.remove("active");

}

function showSignup() {

    signupForm.classList.add("active-form");
    loginForm.classList.remove("active-form");

    signupToggle.classList.add("active");
    loginToggle.classList.remove("active");

}

loginToggle.addEventListener("click", showLogin);

signupToggle.addEventListener("click", showSignup);

switchToSignup.addEventListener("click", showSignup);

switchToLogin.addEventListener("click", showLogin);

/* ================= POPUP ================= */

function showPopup(title, message) {

    popupTitle.innerText = title;

    popupMessage.innerText = message;

    popup.classList.add("active");

}

closePopup.addEventListener("click", () => {

    popup.classList.remove("active");

});

/* ================= LOCAL STORAGE ================= */

function getUsers() {

    return JSON.parse(localStorage.getItem("users")) || [];

}

function saveUsers(users) {

    localStorage.setItem(
        "users",
        JSON.stringify(users)
    );

}

/* ================= SIGNUP ================= */

signupForm.addEventListener("submit", function (e) {

    e.preventDefault();

    const name =
        document.getElementById("signupName")
            .value.trim();

    const email =
        document.getElementById("signupEmail")
            .value.trim();

    const password =
        document.getElementById("signupPassword")
            .value.trim();

    const confirmPassword =
        document.getElementById("confirmPassword")
            .value.trim();

    if (
        name === "" ||
        email === "" ||
        password === "" ||
        confirmPassword === ""
    ) {

        showPopup(
            "Error",
            "Please fill all the fields."
        );

        return;
    }

    if (
        !email.includes("@") ||
        !email.includes(".")
    ) {

        showPopup(
            "Invalid Email",
            "Please enter a valid email address."
        );

        return;
    }

    if (password.length < 6) {

        showPopup(
            "Weak Password",
            "Password must contain at least 6 characters."
        );

        return;
    }

    if (password !== confirmPassword) {

        showPopup(
            "Password Error",
            "Passwords do not match."
        );

        return;
    }

    const users = getUsers();

    const existingUser = users.find(
        (user) => user.email === email
    );

    if (existingUser) {

        showPopup(
            "Account Exists",
            "User already registered. Please login."
        );

        return;
    }

    users.push({
        name,
        email,
        password
    });

    saveUsers(users);

    showPopup(
        "Account Created",
        "Your account has been created successfully!"
    );

    signupForm.reset();

    showLogin();

});

/* ================= LOGIN ================= */

loginForm.addEventListener("submit", function (e) {

    e.preventDefault();

    const email =
        document.getElementById("loginEmail")
            .value.trim();

    const password =
        document.getElementById("loginPassword")
            .value.trim();

    if (email === "" || password === "") {

        showPopup(
            "Missing Fields",
            "Please enter email and password."
        );

        return;
    }

    const users = getUsers();

    const validUser = users.find(
        (user) =>
            user.email === email &&
            user.password === password
    );

    if (!validUser) {

        showPopup(
            "Login Failed",
            "Invalid email or password."
        );

        return;
    }

    localStorage.setItem(
        "loggedInUser",
        JSON.stringify(validUser)
    );

    showPopup(
        "Welcome Back",
        "Login successful! Welcome to The Mart."
    );

    loginForm.reset();

});

/* ================= ENTER KEY SUPPORT ================= */

document.addEventListener("keydown", (event) => {

    if (
        event.key === "Escape" &&
        popup.classList.contains("active")
    ) {

        popup.classList.remove("active");

    }

});

    /* ================= REDIRECT TO INDEX ================= */

    setTimeout(() => {

        window.location.href =
        "index.html";

    }, 2500);
