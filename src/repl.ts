import { createInterface } from "readline";
import { commandExit } from "./command_exit.js";
import { commandHelp } from "./command_help.js";
import type { CLICommand } from "./command.js";

export function getCommands(): Record<string, CLICommand> {
    return {
        exit: {
            name: "exit",
            description: "Exits the pokedex", 
            callback: commandExit,
        },
        help: {
            name: "help",
            description: "Displays a help message",
            callback: commandHelp,
        },

    }
}


export function cleanInput(input: string): string[] {
    const finalArr: string[] = [];
    const trimmedInput = input.trim();
    const splitInput = trimmedInput.split(/\s+/);
    for (const word of splitInput){
        const lowerCaseWord = word.toLowerCase();
        const finalWord = lowerCaseWord.trim()
        finalArr.push(finalWord);
  }
    return finalArr;
}

export function startREPL(): void{
    let prompt = "Pokedex > "
    const readline = createInterface({
        input: process.stdin,
        output: process.stdout,
        prompt: prompt,
    })
    readline.prompt();
    readline.on("line", (input: string) => {
        const clean = cleanInput(input);
        if (clean.length === 0) {
            readline.prompt();
            return; 
        }
        const command =  clean[0];
        const commandsObj = getCommands();
        if (command in commandsObj){
            commandsObj[command].callback(commandsObj);
        } else {
            console.log("Unknown command");
        }
        readline.prompt();
    })
}