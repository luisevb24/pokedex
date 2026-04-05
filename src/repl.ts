import { createInterface } from "readline";
import type { CLICommand, State } from "./state.js";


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

export function startREPL(state: State): void{
    
    state.readline.prompt();
    state.readline.on("line", async (input: string) => {
        const clean = cleanInput(input);
        if (clean.length === 0) {
            state.readline.prompt();
            return; 
        }
        const command =  clean[0];
        const commandsObj = state.commands;
        if (command in commandsObj){
            try {
            await commandsObj[command].callback(state);
            } catch (err) {
                console.log(`Error: ${(err as Error).message}`);
            }
        } else {
            console.log("Unknown command");
        }
        state.readline.prompt();
    })
}