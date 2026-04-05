import { createInterface, type Interface } from "readline";
import { commandExit } from "./command_exit.js";
import { commandHelp } from "./command_help.js";
import { PokeAPI } from "./pokeapi.js";
import { commandMap, commandMapb } from "./command_map.js";


export type CLICommand = {
  name: string;
  description: string;
  callback: (state: State) => Promise<void>;
};

export type State = {
    readline: Interface;
    commands: Record<string, CLICommand>;
    pokeapi: PokeAPI;
    nextLocationsURL: string;
    prevLocationsURL: string;
};

export function initState(): State {
    let prompt = "Pokedex > "
    const readline = createInterface({
        input: process.stdin,
        output: process.stdout,
        prompt: prompt,
        })
    const commands = {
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
        map: {
            name: "map",
            description: "Lists the locations of the map",
            callback: commandMap,
        },
        mapb: {
            name: "mapb",
            description: "Goes back one page of the locations of the map",
            callback: commandMapb,
        }
    }
    const pokeapi = new PokeAPI();
    const prevURL = "";
    const nextURL = "";

    return {
        readline: readline,
        commands: commands,
        pokeapi: pokeapi,
        nextLocationsURL: nextURL,
        prevLocationsURL: prevURL,
    }
}