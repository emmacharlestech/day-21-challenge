// DAY 21: OPERATORS AND CONDITIONS

// ===================================
// 1. ARITHMETIC OPERATORS
// ===================================

console.log("===== ARITHMETIC OPERATORS =====");

let number1 = 20;
let number2 = 10;

console.log("Addition:", number1 + number2);
console.log("Subtraction:", number1 - number2);
console.log("Multiplication:", number1 * number2);
console.log("Division:", number1 / number2);
console.log("Remainder:", number1 % 3);

// Practising += and ++

let total = 10;
total += 5;

console.log("After += 5:", total);

total++;

console.log("After ++:", total);


// ===================================
// 2. COMPARISON OPERATORS
// ===================================

console.log("===== COMPARISON OPERATORS =====");

console.log("20 > 10:", 20 > 10);
console.log("20 < 10:", 20 < 10);
console.log("20 >= 20:", 20 >= 20);
console.log("10 <= 20:", 10 <= 20);
console.log("20 === 20:", 20 === 20);
console.log("20 !== 10:", 20 !== 10);


// ===================================
// 3. VOTING ELIGIBILITY CHECKER
// ===================================

console.log("===== VOTING CHECKER =====");

const ageInput = prompt("Enter your age to check voting eligibility:");

const votingAge = Number(ageInput);

if (ageInput === null || ageInput.trim() === "") {
    console.log("Please enter your age.");
} else if (!Number.isFinite(votingAge) || votingAge < 0) {
    console.log("Please enter a valid age.");
} else if (votingAge >= 18) {
    console.log("You are eligible to vote!");
} else {
    console.log("You are too young to vote.");
}


// ===================================
// 4. STUDENT GRADE PROGRAM
// ===================================

console.log("===== STUDENT GRADE PROGRAM =====");

const scoreInput = prompt("Enter your examination score (0-100):");

const score = Number(scoreInput);

if (scoreInput === null || scoreInput.trim() === "") {
    console.log("Please enter your examination score.");
} else if (!Number.isFinite(score) || score < 0 || score > 100) {
    console.log("Invalid score. Enter a number from 0 to 100.");
} else if (score >= 70) {
    console.log("Grade A - Excellent!");
} else if (score >= 60) {
    console.log("Grade B - Very Good!");
} else if (score >= 50) {
    console.log("Grade C - Good!");
} else if (score >= 45) {
    console.log("Grade D - Pass.");
} else {
    console.log("Grade F - Keep practising!");
}


// ===================================
// 5. LOGICAL AND (&&) LOGIN CHECKER
// ===================================

console.log("===== LOGIN CHECKER =====");

const username = prompt("Enter your username:");
const password = prompt("Enter your password:");

const correctUsername = "Charles";
const correctPassword = "12345";

if (username === correctUsername && password === correctPassword) {
    console.log("Login successful! Welcome.");
} else {
    console.log("Incorrect username or password.");
}


// ===================================
// 6. LOGICAL OR (||) WEEKEND CHECKER
// ===================================

console.log("===== WEEKEND CHECKER =====");

const day = prompt("Enter a day of the week:");

if (day === null || day.trim() === "") {
    console.log("Please enter a day.");
} else if (
    day.trim().toLowerCase() === "saturday" ||
    day.trim().toLowerCase() === "sunday"
) {
    console.log("It's the weekend! Enjoy your day.");
} else {
    console.log("It's a weekday. Have a productive day!");
}


// ===================================
// 7. LOGICAL NOT (!) OPERATOR
// ===================================

console.log("===== LOGICAL NOT =====");

const isLoggedIn = true;

console.log("Is logged in:", isLoggedIn);
console.log("Is NOT logged in:", !isLoggedIn);


// ===================================
// 8. DISPLAY SUCCESS MESSAGE
// ===================================

document.getElementById("status").textContent =
    "Day 21 JavaScript exercises completed successfully!";

console.log("Day 21 task completed!");