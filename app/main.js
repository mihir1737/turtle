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
const builtInCommands = [
    "echo",
    "exit",
    "type"
]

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
        } else if (command === "type") {
            if (builtInCommands.includes(args[0])) {
                console.log(`${args[0]} is a shell builtin`)
            } else {
                console.log(`${args[0]} not found`)
            }
        } else {
            console.log(`${command}: command not found`)
        }
        repl();
    });
}

repl();