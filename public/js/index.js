
class User {
    constructor(name, email, age, password, balance) {
        this.name = name;
        this.email = email;
        this.age = age;
        this.password = password;
        this.balance = balance;

        this.loan = 0;
        this.remainingLoan = 0;

        this.investment = 0;
        this.remainingInvestment = 0;

        this.history = [];
    }
}

const users = [];

// && Sign Up
function signUp() {
    let name = prompt("Enter your full name:");

    if (
        !name ||
        name.trim() !== name ||
        name.replaceAll(" ", "").length < 5 ||
        !/^[A-Z][a-z]+( [A-Z][a-z]+)*$/.test(name)
    ) {
        alert("Invalid name!");
        return;
    }

    let email = prompt("Enter your email:");

    if (
        !email ||
        email.trim() !== email ||
        email.length < 10 ||
        email.includes(" ") ||
        (email.match(/@/g) || []).length !== 1 ||
        email !== email.toLowerCase() ||
        users.some(user => user.email === email)
    ) {
        alert("Invalid or already used email!");
        return;
    }

    let age = prompt("Enter your age:");

    if (
        !age ||
        age.trim() !== age ||
        !/^\d+$/.test(age) ||
        age.length >= 3
    ) {
        alert("Invalid age!");
        return;
    }

    let password = prompt("Enter your password:");

    if (
        !password ||
        password.trim() !== password ||
        password.includes(" ") ||
        password.length < 7 ||
        !/[@#\-+*/]/.test(password)
    ) {
        alert("Invalid password!");
        return;
    }

    let confirmPassword = prompt("Confirm your password:");

    if (password !== confirmPassword) {
        alert("Passwords do not match!");
        return;
    }

    let newUser = new User(name, email, Number(age), password, 5000);

    users.push(newUser);

    newUser.history.push("Account created with 5000 DH");

    alert("Account created successfully!");
}

// && Main Menu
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
        } else if (choice === "2") {
            login();
        } else if (choice === "3") {
            changePassword();
        } else {
            alert("Invalid choice! Please try again.");
        }
    }
}

// && Login
function login() {
    let email = prompt("Enter your email:");

    if (email === null) return;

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

    // && Loan Repayment
    if (user.remainingLoan > 0) {
        let payment = user.loan * 0.10;

        if (payment > user.remainingLoan) {
            payment = user.remainingLoan;
        }

        if (user.balance >= payment) {
            user.balance -= payment;
            user.remainingLoan -= payment;

            user.history.push(`Loan repayment: ${payment} DH`);

            alert(
                `Loan payment: ${payment} DH\n` +
                `Remaining loan: ${user.remainingLoan} DH\n` +
                `Your balance: ${user.balance} DH`
            );

            if (user.remainingLoan === 0) {
                alert("Your loan has been fully repaid!");
            }
        } else {
            alert("Insufficient balance to repay your loan!");
        }
    }

    // && Investment Profit
    if (user.remainingInvestment > 0) {
        let profit = user.investment * 0.20;

        if (profit > user.remainingInvestment) {
            profit = user.remainingInvestment;
        }

        user.balance += profit;
        user.remainingInvestment -= profit;

        user.history.push(`Investment profit: ${profit} DH`);

        alert(`You received ${profit} DH investment profit!`);
    }

    alert(`Welcome back, ${user.name}!`);
    bankMenu(user);
}

// && Change Password
function changePassword() {
    let email = prompt("Enter your email:");

    if (email === null) return;

    let user = users.find(user => user.email === email);

    if (!user) {
        alert("Email not found!");
        return;
    }

    let newPassword = prompt("Enter your new password:");

    if (
        !newPassword ||
        newPassword.trim() !== newPassword ||
        newPassword.includes(" ") ||
        newPassword.length < 7 ||
        !/[@#\-+*/]/.test(newPassword)
    ) {
        alert("Invalid password!");
        return;
    }

    let confirmPassword = prompt("Confirm your new password:");

    if (newPassword !== confirmPassword) {
        alert("Passwords do not match!");
        return;
    }

    user.password = newPassword;
    user.history.push("Password changed");

    alert("Password changed successfully!");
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

        if (choice === null || choice === "1") {
            alert("You have logged out successfully!");
            return;
        } else if (choice === "2") {
            withdraw(user);
        } else if (choice === "3") {
            deposit(user);
        } else if (choice === "4") {
            loan(user);
        } else if (choice === "5") {
            invest(user);
        } else if (choice === "6") {
            showHistory(user);
        } else {
            alert("Invalid choice!");
        }
    }
}

// && Withdraw
function withdraw(user) {
    let amount = Number(prompt("Enter the amount you want to withdraw:"));

    if (isNaN(amount) || amount <= 0) {
        alert("Please enter a valid amount!");
        return;
    }

    if (amount > user.balance) {
        alert("Insufficient balance!");
        return;
    }

    user.balance -= amount;
    user.history.push(`Withdrawal: ${amount} DH`);

    alert(`Withdrawal successful! Your new balance is ${user.balance} DH.`);
}

// && Deposit
function deposit(user) {
    let amount = Number(prompt("Enter the amount you want to deposit:"));

    if (isNaN(amount) || amount <= 0) {
        alert("Please enter a valid amount!");
        return;
    }

    if (amount > 1000) {
        alert("The maximum deposit amount is 1000 DH!");
        return;
    }

    user.balance += amount;
    user.history.push(`Deposit: ${amount} DH`);

    alert(`Deposit successful! Your new balance is ${user.balance} DH.`);
}

// && Loan
function loan(user) {
    if (user.remainingLoan > 0) {
        alert("You must repay your current loan first!");
        return;
    }

    let amount = Number(prompt("Enter loan amount:"));

    if (isNaN(amount) || amount <= 0) {
        alert("Please enter a valid amount!");
        return;
    }

    let maxLoan = user.balance * 0.20;

    if (amount > maxLoan) {
        alert(`Maximum loan amount is ${maxLoan} DH.`);
        return;
    }

    user.loan = amount;
    user.remainingLoan = amount;
    user.balance += amount;

    user.history.push(`Loan received: ${amount} DH`);

    alert(`Loan approved! Your new balance is ${user.balance} DH.`);
}

// && Invest
function invest(user) {
    let amount = Number(prompt("Enter investment amount:"));

    if (isNaN(amount) || amount <= 0) {
        alert("Please enter a valid amount!");
        return;
    }

    if (amount > user.balance) {
        alert("Insufficient balance!");
        return;
    }

    user.balance -= amount;
    user.investment = amount;
    user.remainingInvestment = amount * 0.20;

    user.history.push(`Investment: ${amount} DH`);

    alert(
        `Investment successful!\n` +
        `Investment amount: ${amount} DH\n` +
        `Total profit: ${user.remainingInvestment} DH`
    );
}

// && History
function showHistory(user) {
    if (user.history.length === 0) {
        alert("No transactions yet!");
        return;
    }

    alert(
        "Transaction History:\n\n" +
        user.history.map((transaction, index) =>
            `${index + 1}. ${transaction}`
        ).join("\n")
    );
}

// && Start Program
mainMenu();








