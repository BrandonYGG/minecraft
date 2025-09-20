import { BIOMES } from '../data/biomes';
import { STRUCTURES } from '../data/structures';
import { Biome, Structure, MapTile, GeneratedMap } from '../types/minecraft';

// Función hash mejorada para generar números pseudoaleatorios
function hashCode(str: string): number {
  let hash = 0;
  if (str.length === 0) return hash;
  for (let i = 0; i < str.length; i++) {
    const char = str.charCodeAt(i);
    hash = ((hash << 5) - hash) + char;
    hash = hash & hash;
  }
  return Math.abs(hash);
}

// Múltiples funciones de ruido para diferentes propósitos
function noise(x: number, y: number, seed: string, octave: number = 1): number {
  const hash = hashCode(`${seed}_${x * octave}_${y * octave}_${octave}`);
  return (hash % 10000) / 10000;
}

function temperatureNoise(x: number, y: number, seed: string): number {
  const base = noise(x * 0.02, y * 0.02, `${seed}_temp`);
  const detail = noise(x * 0.1, y * 0.1, `${seed}_temp_detail`) * 0.3;
  const micro = noise(x * 0.3, y * 0.3, `${seed}_temp_micro`) * 0.1;
  return Math.max(0, Math.min(2.5, base * 2.5 + detail + micro));
}

function humidityNoise(x: number, y: number, seed: string): number {
  const base = noise(x * 0.025, y * 0.025, `${seed}_humidity`);
  const detail = noise(x * 0.08, y * 0.08, `${seed}_humidity_detail`) * 0.3;
  return Math.max(0, Math.min(1, base + detail));
}

function elevationNoise(x: number, y: number, seed: string): number {
  const continent = noise(x * 0.005, y * 0.005, `${seed}_continent`);
  const mountain = noise(x * 0.05, y * 0.05, `${seed}_mountain`) * 0.3;
  const hill = noise(x * 0.1, y * 0.1, `${seed}_hill`) * 0.2;
  return continent + mountain + hill;
}

// Función mejorada para seleccionar bioma basado en múltiples factores
function selectBiome(x: number, y: number, seed: string): Biome {
  const temperature = temperatureNoise(x, y, seed);
  const humidity = humidityNoise(x, y, seed);
  const elevation = elevationNoise(x, y, seed);
  const weirdness = noise(x * 0.1, y * 0.1, `${seed}_weirdness`);

  // Categorizar por dimensión primero
  if (weirdness > 0.95) {
    // Biomas del End (muy raro)
    const endBiomes = BIOMES.filter(b => b.id.includes('end'));
    return endBiomes[Math.floor(weirdness * 1000) % endBiomes.length] || BIOMES.find(b => b.id === 'the_end')!;
  }

  if (weirdness > 0.92) {
    // Biomas del Nether (raro)
    const netherBiomes = BIOMES.filter(b => b.id.includes('nether') || b.id.includes('crimson') || b.id.includes('warped') || b.id.includes('soul') || b.id.includes('basalt'));
    return netherBiomes[Math.floor(weirdness * 1000) % netherBiomes.length] || BIOMES.find(b => b.id === 'nether_wastes')!;
  }

  // Océanos y ríos
  if (elevation < 0.3) {
    if (temperature < 0.2) {
      return Math.random() > 0.5 ? 
        BIOMES.find(b => b.id === 'frozen_ocean')! : 
        BIOMES.find(b => b.id === 'deep_frozen_ocean')!;
    } else if (temperature < 0.5) {
      return elevation < 0.15 ? 
        BIOMES.find(b => b.id === 'deep_cold_ocean')! : 
        BIOMES.find(b => b.id === 'cold_ocean')!;
    } else if (temperature > 1.5) {
      return BIOMES.find(b => b.id === 'warm_ocean')!;
    } else {
      return elevation < 0.15 ? 
        BIOMES.find(b => b.id === 'deep_ocean')! : 
        BIOMES.find(b => b.id === 'ocean')!;
    }
  }

  // Playas
  if (elevation < 0.35) {
    return temperature < 0.2 ? 
      BIOMES.find(b => b.id === 'snowy_beach')! : 
      BIOMES.find(b => b.id === 'beach')!;
  }

  // Ríos
  const riverNoise = noise(x * 0.3, y * 0.05, `${seed}_river`) + noise(x * 0.05, y * 0.3, `${seed}_river2`);
  if (riverNoise > 0.85 && riverNoise < 0.95 && elevation > 0.35 && elevation < 0.8) {
    return temperature < 0.2 ? 
      BIOMES.find(b => b.id === 'frozen_river')! : 
      BIOMES.find(b => b.id === 'river')!;
  }

  // Montañas y picos (elevación alta)
  if (elevation > 0.8) {
    if (temperature < -0.5) {
      return weirdness > 0.6 ? 
        BIOMES.find(b => b.id === 'jagged_peaks')! : 
        BIOMES.find(b => b.id === 'frozen_peaks')!;
    } else if (temperature < 0.2) {
      return humidity > 0.5 ? 
        BIOMES.find(b => b.id === 'snowy_slopes')! : 
        BIOMES.find(b => b.id === 'grove')!;
    } else if (temperature > 1.0) {
      return BIOMES.find(b => b.id === 'stony_peaks')!;
    } else {
      return humidity > 0.7 ? 
        BIOMES.find(b => b.id === 'meadow')! : 
        BIOMES.find(b => b.id === 'windswept_hills')!;
    }
  }

  // Biomas especiales por características únicas
  if (weirdness > 0.88) {
    return BIOMES.find(b => b.id === 'cherry_grove')!;
  }

  if (weirdness > 0.85 && temperature < 0.3) {
    return BIOMES.find(b => b.id === 'ice_spikes')!;
  }

  // Biomas subterráneos
  if (elevation < 0.1 && weirdness > 0.8) {
    if (humidity > 0.7) {
      return BIOMES.find(b => b.id === 'lush_caves')!;
    } else if (weirdness > 0.82) {
      return BIOMES.find(b => b.id === 'deep_dark')!;
    } else {
      return BIOMES.find(b => b.id === 'dripstone_caves')!;
    }
  }

  // Selección principal de biomas por temperatura y humedad
  if (temperature < 0.0) {
    // Biomas muy fríos
    if (humidity > 0.7) {
      return BIOMES.find(b => b.id === 'snowy_taiga')!;
    } else {
      return BIOMES.find(b => b.id === 'snowy_plains')!;
    }
  } else if (temperature < 0.3) {
    // Biomas fríos
    if (humidity > 0.8) {
      return weirdness > 0.6 ? 
        BIOMES.find(b => b.id === 'giant_tree_taiga')! : 
        BIOMES.find(b => b.id === 'taiga')!;
    } else if (elevation > 0.6) {
      return BIOMES.find(b => b.id === 'windswept_forest')!;
    } else {
      return BIOMES.find(b => b.id === 'snowy_plains')!;
    }
  } else if (temperature < 0.8) {
    // Biomas templados
    if (humidity > 0.8) {
      if (weirdness > 0.7) {
        return BIOMES.find(b => b.id === 'dark_forest')!;
      } else if (weirdness > 0.6) {
        return BIOMES.find(b => b.id === 'flower_forest')!;
      } else {
        return BIOMES.find(b => b.id === 'forest')!;
      }
    } else if (humidity > 0.6) {
      return weirdness > 0.7 ? 
        BIOMES.find(b => b.id === 'tall_birch_forest')! : 
        BIOMES.find(b => b.id === 'birch_forest')!;
    } else if (humidity > 0.85 && elevation < 0.5) {
      return weirdness > 0.6 ? 
        BIOMES.find(b => b.id === 'mangrove_swamp')! : 
        BIOMES.find(b => b.id === 'swamp')!;
    } else {
      return weirdness > 0.6 ? 
        BIOMES.find(b => b.id === 'sunflower_plains')! : 
        BIOMES.find(b => b.id === 'plains')!;
    }
  } else if (temperature < 1.2) {
    // Biomas cálidos
    if (humidity > 0.8) {
      return weirdness > 0.7 ? 
        BIOMES.find(b => b.id === 'bamboo_jungle')! : 
        (weirdness > 0.5 ? 
          BIOMES.find(b => b.id === 'sparse_jungle')! : 
          BIOMES.find(b => b.id === 'jungle')!);
    } else if (humidity < 0.2) {
      return weirdness > 0.6 ? 
        BIOMES.find(b => b.id === 'windswept_savanna')! : 
        BIOMES.find(b => b.id === 'savanna')!;
    } else {
      return BIOMES.find(b => b.id === 'plains')!;
    }
  } else {
    // Biomas muy cálidos/secos
    if (humidity < 0.1) {
      if (elevation > 0.6) {
        if (weirdness > 0.7) {
          return BIOMES.find(b => b.id === 'eroded_badlands')!;
        } else if (weirdness > 0.5) {
          return BIOMES.find(b => b.id === 'wooded_badlands')!;
        } else {
          return BIOMES.find(b => b.id === 'badlands')!;
        }
      } else {
        return BIOMES.find(b => b.id === 'desert')!;
      }
    } else {
      return BIOMES.find(b => b.id === 'savanna')!;
    }
  }
}

// Función mejorada para generar estructuras
function generateStructure(x: number, y: number, biome: Biome, seed: string): Structure | undefined {
  const structureNoise = noise(x * 0.1, y * 0.1, `${seed}_structures`);
  const rarityModifier = noise(x * 0.05, y * 0.05, `${seed}_rarity`);
  
  // Filtrar estructuras según el bioma
  let possibleStructures: Structure[] = [];

  // Estructuras específicas por bioma
  switch (biome.id) {
    case 'ocean':
    case 'deep_ocean':
    case 'cold_ocean':
    case 'deep_cold_ocean':
    case 'lukewarm_ocean':
    case 'deep_lukewarm_ocean':
    case 'warm_ocean':
      possibleStructures = STRUCTURES.filter(s => 
        ['ocean_monument', 'ocean_ruins', 'shipwreck', 'buried_treasure', 'coral_reef'].includes(s.id)
      );
      break;
    
    case 'desert':
      possibleStructures = STRUCTURES.filter(s => 
        ['village', 'desert_pyramid', 'desert_well', 'pillager_outpost', 'ruined_portal', 'dungeon'].includes(s.id)
      );
      break;
    
    case 'jungle':
    case 'sparse_jungle':
    case 'bamboo_jungle':
      possibleStructures = STRUCTURES.filter(s => 
        ['jungle_pyramid', 'village', 'ruined_portal', 'dungeon'].includes(s.id)
      );
      break;
    
    case 'forest':
    case 'dark_forest':
    case 'birch_forest':
    case 'tall_birch_forest':
      possibleStructures = STRUCTURES.filter(s => 
        ['woodland_mansion', 'village', 'pillager_outpost', 'ruined_portal', 'dungeon'].includes(s.id)
      );
      break;
    
    case 'swamp':
    case 'mangrove_swamp':
      possibleStructures = STRUCTURES.filter(s => 
        ['witch_hut', 'ruined_portal', 'fossil', 'dungeon'].includes(s.id)
      );
      break;
    
    case 'snowy_plains':
    case 'snowy_taiga':
    case 'ice_spikes':
      possibleStructures = STRUCTURES.filter(s => 
        ['igloo', 'village', 'pillager_outpost', 'ice_spike', 'dungeon'].includes(s.id)
      );
      break;
    
    case 'badlands':
    case 'wooded_badlands':
    case 'eroded_badlands':
      possibleStructures = STRUCTURES.filter(s => 
        ['mineshaft', 'village', 'ruined_portal', 'large_ore_vein'].includes(s.id)
      );
      break;
    
    case 'mountains':
    case 'windswept_hills':
    case 'windswept_gravelly_hills':
    case 'jagged_peaks':
    case 'frozen_peaks':
    case 'stony_peaks':
      possibleStructures = STRUCTURES.filter(s => 
        ['pillager_outpost', 'ruined_portal', 'large_ore_vein', 'boulder'].includes(s.id)
      );
      break;
    
    case 'lush_caves':
      possibleStructures = STRUCTURES.filter(s => 
        ['geode', 'dungeon', 'spring'].includes(s.id)
      );
      break;
    
    case 'dripstone_caves':
      possibleStructures = STRUCTURES.filter(s => 
        ['geode', 'dungeon', 'large_ore_vein'].includes(s.id)
      );
      break;
    
    case 'deep_dark':
      possibleStructures = STRUCTURES.filter(s => 
        ['ancient_city', 'trial_chambers'].includes(s.id)
      );
      break;
    
    case 'nether_wastes':
    case 'crimson_forest':
    case 'warped_forest':
    case 'soul_sand_valley':
    case 'basalt_deltas':
      possibleStructures = STRUCTURES.filter(s => 
        ['nether_fortress', 'bastion_remnant', 'nether_fossil', 'ruined_portal'].includes(s.id)
      );
      break;
    
    case 'the_end':
    case 'small_end_islands':
    case 'end_midlands':
    case 'end_highlands':
    case 'end_barrens':
      possibleStructures = STRUCTURES.filter(s => 
        ['end_city', 'end_ship', 'end_gateway'].includes(s.id)
      );
      break;
    
    default:
      // Estructuras comunes para otros biomas
      possibleStructures = STRUCTURES.filter(s => 
        ['village', 'pillager_outpost', 'ruined_portal', 'dungeon', 'mineshaft', 'stronghold', 'mob_spawner'].includes(s.id)
      );
  }

  // Añadir estructuras raras que pueden aparecer en cualquier lugar
  if (structureNoise > 0.95) {
    possibleStructures.push(...STRUCTURES.filter(s => 
      ['stronghold', 'ancient_city', 'trial_chambers'].includes(s.id)
    ));
  }

  // Generar estructura basada en rareza
  for (const structure of possibleStructures) {
    const adjustedRarity = structure.rarity * (1 + rarityModifier * 0.5);
    if (structureNoise < adjustedRarity) {
      return structure;
    }
  }

  return undefined;
}

export function generateMap(seed: string, version: string, size: number = 80): GeneratedMap {
  const tiles: MapTile[][] = [];
  const structures: { x: number; y: number; structure: Structure }[] = [];

  // Establecer semilla para reproducibilidad
  const seedHash = hashCode(seed + version);
  Math.random = (() => {
    let s = seedHash;
    return () => {
      s = Math.sin(s) * 10000;
      return s - Math.floor(s);
    };
  })();
  
  for (let x = 0; x < size; x++) {
    tiles[x] = [];
    for (let y = 0; y < size; y++) {
      // Seleccionar bioma usando el nuevo algoritmo
      const biome = selectBiome(x, y, seed);
      
      // Generar estructura si aplica
      const structure = generateStructure(x, y, biome, seed);
      
      tiles[x][y] = {
        x,
        y,
        biome,
        structure
      };

      if (structure) {
        structures.push({ x, y, structure });
      }
    }
  }

  return {
    seed,
    version,
    tiles,
    structures
  };
}

export function worldToChunk(worldX: number, worldZ: number): { x: number; z: number } {
  return {
    x: Math.floor(worldX / 16),
    z: Math.floor(worldZ / 16)
  };
}

export function chunkToWorld(chunkX: number, chunkZ: number): { x: number; z: number } {
  return {
    x: chunkX * 16,
    z: chunkZ * 16
  };
}
