import { builtInCommands } from "./type.js"
import { getCommandPath } from "./utils.js"
import os from "node:os";

const exitFunction = (ctx, args) => {
    ctx.rl.close();
    process.exit();
}
const echoFunction = (ctx, args) => {
    for (const arg of args) {
        process.stdout.write(arg + " ");
    }
    console.log();
}

const typeFunction = (ctx, args) => {
    if (Object.values(builtInCommands).includes(args[0])) {
        console.log(`${args[0]} is a shell builtin`)
        return;
    }
    const commandPath = getCommandPath(args[0]);

    if (commandPath) {
        console.log(`${args[0]} is ${commandPath}`);
    } else {
        console.log(`${args[0]}: not found`)
    }
}

const cdFunction = (ctx, args) => {
    let changeTo = args[0];

    if (args[0] === '~') {
        changeTo = os.homedir();
    }
    try {
        process.chdir(changeTo);
    } catch (err) {
        console.log(`cd: ${changeTo}: No such file or directory`);
    }
}

const pwdFunction = (ctx, args) => {
    console.log(process.cwd());
}

export {
    exitFunction,
    echoFunction,
    typeFunction,
    pwdFunction,
    cdFunction
}