"use strict";

// The contact data array (Demonstrating CO 4: Array storage)
const contacts = [
    "1|Scott|scott@murach.com|1-559-555-5555",
    "2|Joel|joel@murach.com|1-409-555-5555",
    "3|Mike|mike@murach.com|1-363-555-5555"
];

const menuString = "COMMAND MENU\n" +
    "list - List all contacts\n" +
    "get # - Get contact with the specified number\n" +
    "exit - Exit program";

// To make the script non-interactive but still functional, we simulate
// a list of commands a user would enter.
const simulatedCommands = ["list", "get 2", "get 5", "invalid_command", "exit"];

console.log("--- Starting DigiDex ---");
console.log(menuString);
console.log("-------------------------\n");

// CO 3: Using a for...of loop to iterate through the sequence of commands
for (const command of simulatedCommands) {
    console.log(`Executing Command: "${command}"`);

    // CO 3: Conditional statements handling the 'exit' command
    if (command === "exit") {
        console.log("Exiting program. Goodbye!\n");
        break; 
    }

    // CO 3 & 4: Handling the 'list' command
    if (command === "list") {
        console.log("--- Contact List ---");
        
        // CO 3 & 4: Loop through the contacts array
        for (const contactStr of contacts) {
            // CO 4: Manipulating strings using the split() method
            const parts = contactStr.split("|");
            const number = parts[0];
            const name = parts[1];
            
            console.log(`${number}. ${name}`);
        }
        console.log(""); // Blank line for spacing
    } 
    // CO 3 & 4: Handling the 'get #' command
    else if (command.startsWith("get ")) {
        // CO 4: Extracting the contact ID using substring() and trim()
        const targetNumber = command.substring(4).trim();
        let contactFound = false;

        for (const contactStr of contacts) {
            // CO 4: Split string to isolate individual data fields
            const parts = contactStr.split("|");
            const id = parts[0];
            const name = parts[1];
            const email = parts[2];
            const phone = parts[3];

            // CO 3: Conditional statement checking for a match
            if (id === targetNumber) {
                console.log(`Contact Found -> Name: ${name}, Email: ${email}, Phone: ${phone}\n`);
                contactFound = true;
                break; 
            }
        }

        // CO 3: Conditional fallback if contact doesn't exist
        if (!contactFound) {
            console.log(`Error: Contact number ${targetNumber} not found.\n`);
        }
    } 
    // CO 3: Default conditional branch for any unhandled/invalid commands
    else {
        console.log("Invalid command. Please try again.\n");
    }
}

console.log("--- DigiDex Execution Finished ---");