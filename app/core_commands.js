import { lstatSync, accessSync, constants } from 'node:fs';
import { builtInCommands } from "./type.js"
import { join } from 'node:path';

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

    // Check if the command present in the PATH directories.
    const PATH = process.env.PATH;
    const dirs = PATH.split(":");

    for (const dir of dirs) {
        try {
            const filePath = join(dir, args[0]);
            // Check if file exists and has execute permissions           
            accessSync(filePath, constants.X_OK);
            console.log(`${args[0]} is ${filePath}`);
            return;
        } catch (error) {
            // console.error("Error while searching in the directory: ", dir);
            // File doesn't exist, isn't accessible, or lacks execute     
            // permissions, continue to next dir    
        }
    }
    console.log(`${args[0]}: not found`)
}

export {
    exitFunction,
    echoFunction,
    typeFunction
}