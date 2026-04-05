export class PokeAPI {
  private static readonly baseURL = "https://pokeapi.co/api/v2";

  constructor() {}

  async fetchLocations(pageURL?: string): Promise<ShallowLocations> {
    try {
      const url = pageURL || `${PokeAPI.baseURL}/location-area`;
      const resp = await fetch(url, {method: "GET",});
      if (!resp.ok){
        throw new Error("Request failed");
      }
      const shallLocations = await resp.json();
      return shallLocations;
    } catch(err){ 
      throw new Error(`Error fetching locations: ${(err as Error).message}`);
    }
  }

  async fetchLocation(locationName: string): Promise<Location> {
    try {
      const url = `${PokeAPI.baseURL}/location-area/${locationName}`;
      const resp = await fetch(url, {method: "GET",});
      if(!resp.ok){
        throw new Error("Request failed");
      }
      const location: Location = await resp.json();
      return location
    } catch(err) {
      throw new Error(`Error fetching locations: ${(err as Error).message}`);
    }
  }
}


export type ShallowLocations = {
  count: number;
  next: string | null;
  previous: string | null;
  results: {name: string; url: string}[]
};

export type Location = {
  name: string;
};

