import { accessSync, constants } from 'node:fs';
import { createInterface } from "readline";
import { builtIns } from './commands.js';
import { execFileSync } from "child_process";
import { getCommandPath } from "./utils.js"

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

        let commandFound = false;

        if (builtIns.has(command)) {
            const ctx = { rl }
            builtIns.get(command)(ctx, args);
            commandFound = true;
        }
        else {
            const commandPath = getCommandPath(command);

            if (commandPath) {
                try {
                    accessSync(commandPath, constants.X_OK);
                    commandFound = true;
                    const stdout = execFileSync(command, args);
                    console.log(stdout.toString());
                } catch (error) {
                    // console.error(`Command failed: ${error.message}`);
                }
            }
        }
        if (commandFound == false) {
            console.log(`${command}: command not found`)
        }
        repl();
    });
}

repl();