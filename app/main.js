const readline = require("readline");

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout,
});

// TODO: Uncomment the code below to pass the first stage

function repl() {
    rl.question("$ ", (command) => {
        if (command === "exit") {
            rl.close();
            return;
        } else {
            console.log(`${command}: command not found`)
            repl();
        }
    });
}

repl();