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
const builtInCommands = {
    "EXIT": "exit",
    "ECHO": "echo",
    "TYPE": "type"
}

const builtIns = new Map();

builtIns.set(builtInCommands.EXIT, (ctx, args) => {
    ctx.rl.close();
    process.exit();
})

builtIns.set(builtInCommands.ECHO, (ctx, args) => {
    for (const arg of args) {
        process.stdout.write(arg + " ");
    }
    console.log();
})

builtIns.set(builtInCommands.TYPE, (ctx, args) => {
    if (builtIns.has(args[0])) {
        console.log(`${args[0]} is a shell builtin`)
    } else {
        console.log(`${args[0]} not found`)
    }
})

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