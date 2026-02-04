import { createInterface } from "readline";
import { builtIns } from './commands.js';

const rl = createInterface({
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
        if (builtIns.has(command)) {
            const ctx = { rl }
            builtIns.get(command)(ctx, args);
        }
        else {
            console.log(`${command}: command not found`)
        }
        repl();
    });
}

repl();