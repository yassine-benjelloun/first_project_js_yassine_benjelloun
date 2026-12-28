
class User {
    constructor(name, email, age, password, balance) {
        this.name = name;
        this.email = email;
        this.age = age;
        this.password = password;
        this.balance = balance;
    }
}

const users = [];


//&& Sign Up 
function signUp() {

    let name;

    while (true) {
        name = prompt("Enter your full name:");

        if (name === null) return;

        if (name.trim() !== name) {
            alert("Name cannot start or end with spaces");
            continue;
        }

        if (!/^[a-zA-Z ]+$/.test(name)) {
            alert("Name must contain only letters");
            continue;
        }

        if (name.replaceAll(" ", "").length < 5) {
            alert("Name must contain at least 5 characters");
            continue;
        }

        if (!/^[A-Z][a-z]*(?: [A-Z][a-z]*)*$/.test(name)) {
            alert("Each word must start with an uppercase letter and the rest lowercase");
            continue;
        }

        break;
    }

    let email;

    while (true) {
        email = prompt("Enter your email:");

        if (email === null) return;

        if (email.trim() !== email) {
            alert("Email cannot start or end with spaces");
            continue;
        }

        if (email !== email.toLowerCase()) {
            alert("Email must be lowercase");
            continue;
        }

        if (email.includes(" ")) {
            alert("Email cannot contain spaces");
            continue;
        }

        if (email.length < 10) {
            alert("Email must contain at least 10 characters");
            continue;
        }

        if (email.split("@").length !== 2) {
            alert("Email must contain exactly one @");
            continue;
        }

        if (users.find(user => user.email === email)) {
            alert("This email is already registered");
            continue;
        }

        break;
    }

    let age;

    while (true) {
        age = prompt("Enter your age:");

        if (age === null) return;

        if (age === "") {
            alert("Age is required");
            continue;
        }

        if (!/^[0-9]+$/.test(age)) {
            alert("Age must contain numbers only and no spaces");
            continue;
        }

        if (age.length >= 3) {
            alert("Age must contain less than 3 digits");
            continue;
        }

        break;
    }

    let password;

    while (true) {
        password = prompt("Enter your password:");

        if (password === null) return;

        if (password.includes(" ")) {
            alert("Password cannot contain spaces");
            continue;
        }

        if (password.length < 7) {
            alert("Password must contain at least 7 characters");
            continue;
        }

        if (!/[@#\-+*\/]/.test(password)) {
            alert("Password must contain at least one special character");
            continue;
        }

        break;
    }

    let confirmPassword;

    while (true) {
        confirmPassword = prompt("Confirm your password:");

        if (confirmPassword === null) return;

        if (password !== confirmPassword) {
            alert("Passwords do not match");
            continue;
        }

        break;
    }
    const newUser = new User(
        name,
        email,
        Number(age),
        password,
        5000
    );

    users.push(newUser);

    alert("Account created successfully!");

    console.log(users);
}

// && menu

function mainMenu() {
    let choice;

    while (true) {
        choice = prompt(
            "Welcome to Digital Bank!\n" +
            "1. Sign Up\n" +
            "2. Login\n" +
            "3. Change Password\n" +
            "Type exit to quit."
        );

        if (choice === null || choice.toLowerCase() === "exit") {
            alert("Goodbye!");
            return;
        }

        if (choice === "1") {
            signUp();
        }
        else if (choice === "2") {
            login();
        }
        else if (choice === "3") {
            alert("Change Password is coming soon!");
        }
        else {
            alert("Invalid choice! Please try again.");
        }
    }
}

// && Login
function login() {

    let email = prompt("Enter your email:");

    let user = users.find(user => user.email === email);

    if (!user) {
        alert("Email not found! Please Sign Up first.");
        return;
    }

    let password = prompt("Enter your password:");

    if (password !== user.password) {
        alert("Incorrect password!");
        return;
    }

    alert(`Welcome back, ${user.name}!`);
    bankMenu(user);
}

// && Bank Menu
function bankMenu(user) {
let choice;
 while (true) {
    choice = prompt(
    "Welcome to Digital Bank!\n" +
    "1. Logout\n" +
    "2. Withdraw\n" +
    "3. Deposit\n" +
    "4. Loan\n" +
    "5. Invest\n" +
    "6. History"
);
  if (choice === "1") {
    alert("You have logged out successfully!");
    return;
}
  }

}







mainMenu();



