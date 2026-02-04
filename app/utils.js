import { accessSync, constants } from 'node:fs';
import { join } from 'node:path';

function getCommandPath(command) {
    // Check if the command present in the PATH directories.
    const PATH = process.env.PATH;
    const dirs = PATH.split(":");

    for (const dir of dirs) {
        try {
            const filePath = join(dir, command);
            // Check if file exists and has execute permissions           
            accessSync(filePath, constants.X_OK);
            return filePath;
        } catch (error) {
            // console.error("Error while searching in the directory: ", dir);
            // File doesn't exist, isn't accessible, or lacks execute     
            // permissions, continue to next dir    
        }
    }
    return null;
}

export {
    getCommandPath
}