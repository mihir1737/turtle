import { exitFunction, echoFunction, typeFunction } from './core_commands.js';
import { builtInCommands } from './type.js';

const builtIns = new Map();

builtIns.set(builtInCommands.EXIT, exitFunction);
builtIns.set(builtInCommands.ECHO, echoFunction);
builtIns.set(builtInCommands.TYPE, typeFunction);

export {
    builtInCommands,
    builtIns
}