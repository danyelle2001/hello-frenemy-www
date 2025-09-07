// Step 1: Grab our elements
const nameForm = document.querySelector("#name-form");
const userInput = document.querySelector("#user-input");
const computerResponse = document.querySelector("#computer-response");

// Step 2: Create array of enemies
const enemies = ["Voldemort", "Joker", "Thanos", "Darth Vader", "Adam"];

// Step 3: add submit event listener
nameForm.addEventListener("submit", function(event) {
    event.preventDefault(); // stops from refreshing

    const userName = userInput.value.trim(); // removes extra spaces

    // normalize ifor case-insensitive inputs
    const normalizedUserName = userName.toLowerCase();

    // Check if user is an enemy
    const isEnemy = enemies.some(enemy => enemy.toLowerCase() === normalizedUserName);

    if (isEnemy) {
        computerResponse.textContent = "Go away!";
        computerResponse.style.color = "red"; // non-besties are red
    } else {
        computerResponse.textContent = `Welcome, ${userName}!`;
        computerResponse.style.color = "green"; // besties are green
    }

    // clear input for UX things
    userInput.value = "";
});
