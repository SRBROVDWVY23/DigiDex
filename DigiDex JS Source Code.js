"use strict";

// The core contact data array
const contacts = [
    "1|Scott|scott@murach.com|1-559-555-5555",
    "2|Joel|joel@murach.com|1-409-555-5555",
    "3|Mike|mike@murach.com|1-363-555-5555"
];

const menuString = "COMMAND MENU\n" +
    "list - List all contacts\n" +
    "get # - Get contact with the specified number\n" +
    "exit - Exit program";

// DOM Elements to handle interactivity
const menuDisplay = document.getElementById("menu-display");
const commandInput = document.getElementById("command-input");
const submitBtn = document.getElementById("submit-btn");
const outputScreen = document.getElementById("output-screen");

// Display the menu on the app interface immediately
menuDisplay.textContent = menuString;

// Event listener to make the app genuinely interactive on click
submitBtn.addEventListener("click", processCommand);

// Also allow pressing 'Enter' in the input field to submit
commandInput.addEventListener("keypress", function(e) {
    if (e.key === "Enter") {
        processCommand();
    }
});

function processCommand() {
    // CO 4: Cleaning up the input string using built-in string methods
    let input = commandInput.value.trim();
    
    // Clear the input field for the next command
    commandInput.value = "";

    if (input === "") return;

    // CO 3: Conditional checking for 'exit'
    if (input.toLowerCase() === "exit") {
        outputScreen.textContent = "Program terminated. Refresh the page to restart DigiDex.";
        commandInput.disabled = true;
        submitBtn.disabled = true;
        return;
    }

    // CO 3 & 4: Handling the 'list' command
    if (input.toLowerCase() === "list") {
        let resultMessage = "--- DigiDex Contacts ---\n";
        
        // CO 3 & 4: Loop through the contacts array
        for (const contactStr of contacts) {
            // CO 4: Split string manipulation using the pipe delimiter
            const parts = contactStr.split("|");
            const number = parts[0];
            const name = parts[1];
            resultMessage += `${number}. ${name}\n`;
        }
        
        outputScreen.textContent = resultMessage;
    } 
    // CO 3 & 4: Handling the 'get' command using startsWith()
    else if (input.toLowerCase().startsWith("get ")) {
        // CO 4: Extracting substring details dynamically
        const targetNumber = input.substring(4).trim();
        let contactFound = false;

        for (const contactStr of contacts) {
            const parts = contactStr.split("|");
            const id = parts[0];
            const name = parts[1];
            const email = parts[2];
            const phone = parts[3];

            // CO 3: Conditional evaluation matching ID
            if (id === targetNumber) {
                outputScreen.textContent = `Contact Found:\n\nNumber: ${id}\nName: ${name}\nEmail: ${email}\nPhone: ${phone}`;
                contactFound = true;
                break; // Break loop once found
            }
        }

        if (!contactFound) {
            outputScreen.textContent = `Error: Contact number "${targetNumber}" not found.`;
        }
    } 
    // CO 3: Catch-all conditional handling for invalid commands
    else {
        outputScreen.textContent = `Invalid command: "${input}". Please try again.`;
    }
}