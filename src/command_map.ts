import { State } from "./state.js";

export async function commandMap(state: State): Promise<void>{
    let resp
    if (state.nextLocationsURL !== ""){
        resp = await state.pokeapi.fetchLocations(state.nextLocationsURL);
    } else {
        resp = await state.pokeapi.fetchLocations();
    }
    state.nextLocationsURL = resp.next ?? "";
    state.prevLocationsURL = resp.previous ?? "";
    for (const loc of resp.results){
        console.log(loc.name);
    }
}

export async function commandMapb(state: State): Promise<void>{
    if (!state.prevLocationsURL) {
        console.log("you're on the first page");
        return
    }
    const resp = await state.pokeapi.fetchLocations(state.prevLocationsURL);
    state.nextLocationsURL = resp.next ?? "";
    state.prevLocationsURL = resp.previous ?? "";
    for (const loc of resp.results) {
        console.log(loc.name);
    }
}