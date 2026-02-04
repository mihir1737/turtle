import { exitFunction, echoFunction, typeFunction, pwdFunction, cdFunction } from './core_commands.js';
import { builtInCommands } from './type.js';

const builtIns = new Map();

builtIns.set(builtInCommands.EXIT, exitFunction);
builtIns.set(builtInCommands.ECHO, echoFunction);
builtIns.set(builtInCommands.TYPE, typeFunction);
builtIns.set(builtInCommands.PWD, pwdFunction);
builtIns.set(builtInCommands.CD, cdFunction);


export {
    builtInCommands,
    builtIns
}