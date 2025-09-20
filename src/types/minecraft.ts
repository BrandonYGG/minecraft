export interface Biome {
  id: string;
  name: string;
  color: string;
  temperature: number;
  humidity: number;
}

export interface Structure {
  id: string;
  name: string;
  symbol: string;
  color: string;
  rarity: number;
}

export interface MapTile {
  x: number;
  y: number;
  biome: Biome;
  structure?: Structure;
}

export interface GeneratedMap {
  seed: string;
  version: string;
  tiles: MapTile[][];
  structures: { x: number; y: number; structure: Structure }[];
}

export interface Coordinates {
  x: number;
  z: number;
  chunk?: {
    x: number;
    z: number;
  };
}
