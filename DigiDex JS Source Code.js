"use strict";

// Original contact data
const contacts = [
    "1|Scott|scott@murach.com|1-559-555-5555",
    "2|Joel|joel@murach.com|1-409-555-5555",
    "3|Mike|mike@murach.com|1-363-555-5555"
];

const menuString = "DigiDex COMMAND MENU\n\n" +
    "list - List all contacts\n" +
    "get # - Get contact with the specified number\n" +
    "exit - Exit program";

// Main application loop
while (true) {
    // Capture user input
    let input = prompt(menuString);

    // Handle Cancel button or 'exit' command
    if (input === null || input.trim().toLowerCase() === "exit") {
        alert("Thank you for using DigiDex. Goodbye!");
        break;
    }

    // Clean up input
    input = input.trim();

    // 1. Handle 'list' command
    if (input.toLowerCase() === "list") {
        let output = "--- DigiDex Contacts ---\n";
        
        for (const contactStr of contacts) {
            const parts = contactStr.split("|");
            const number = parts[0];
            const name = parts[1];
            output += `${number}. ${name}\n`;
        }
        
        alert(output);
    } 
    // 2. Handle 'get' command
    else if (input.toLowerCase().startsWith("get ")) {
        // Extract everything after "get "
        const targetNumber = input.substring(4).trim();
        let found = false;

        for (const contactStr of contacts) {
            const parts = contactStr.split("|");
            const id = parts[0];
            const name = parts[1];
            const email = parts[2];
            const phone = parts[3];

            if (id === targetNumber) {
                const details = `Contact Found:\n\nNumber: ${id}\nName: ${name}\nEmail: ${email}\nPhone: ${phone}`;
                alert(details);
                found = true;
                break; // Exit the loop once found
            }
        }

        if (!found) {
            alert(`Error: Contact number ${targetNumber} not found.`);
        }
    } 
    // 3. Handle invalid commands
    else {
        alert("Invalid command. Please try again.");
    }
}