const readline = require("readline");

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout,
});

function splitCommandAndArgs(line) {
    const lineSplits = line.split(/\s+/)

    const command = lineSplits[0];
    lineSplits.shift();

    return [command, lineSplits];
}

function repl() {
    rl.question("$ ", (line) => {

        const [command, args] = splitCommandAndArgs(line);
        if (command === "exit") {
            rl.close();
            return;
        } else if (command === "echo") {
            for (const arg of args) {
                process.stdout.write(arg + " ");
            }
            console.log();
        } else {
            console.log(`${command}: command not found`)
        }
        repl();
    });
}

repl();