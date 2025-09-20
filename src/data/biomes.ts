import { Biome } from '../types/minecraft';

export const BIOMES: Biome[] = [
  // Biomas Templados
  {
    id: 'plains',
    name: 'Llanuras',
    color: '#91BD59',
    temperature: 0.8,
    humidity: 0.4
  },
  {
    id: 'sunflower_plains',
    name: 'Llanuras de Girasoles',
    color: '#B5D158',
    temperature: 0.8,
    humidity: 0.4
  },
  {
    id: 'forest',
    name: 'Bosque',
    color: '#056621',
    temperature: 0.7,
    humidity: 0.8
  },
  {
    id: 'flower_forest',
    name: 'Bosque Florido',
    color: '#2D8E49',
    temperature: 0.7,
    humidity: 0.8
  },
  {
    id: 'birch_forest',
    name: 'Bosque de Abedules',
    color: '#307444',
    temperature: 0.6,
    humidity: 0.6
  },
  {
    id: 'tall_birch_forest',
    name: 'Bosque Alto de Abedules',
    color: '#459960',
    temperature: 0.6,
    humidity: 0.6
  },
  {
    id: 'dark_forest',
    name: 'Bosque Oscuro',
    color: '#40511A',
    temperature: 0.7,
    humidity: 0.8
  },

  // Biomas Fríos
  {
    id: 'taiga',
    name: 'Taiga',
    color: '#0B6623',
    temperature: 0.25,
    humidity: 0.8
  },
  {
    id: 'giant_tree_taiga',
    name: 'Taiga de Árboles Gigantes',
    color: '#338833',
    temperature: 0.3,
    humidity: 0.8
  },
  {
    id: 'snowy_taiga',
    name: 'Taiga Nevada',
    color: '#31554A',
    temperature: -0.5,
    humidity: 0.4
  },
  {
    id: 'snowy_plains',
    name: 'Llanuras Nevadas',
    color: '#FFFAFA',
    temperature: 0.0,
    humidity: 0.5
  },
  {
    id: 'ice_spikes',
    name: 'Picos de Hielo',
    color: '#B0E0E6',
    temperature: 0.0,
    humidity: 0.5
  },
  {
    id: 'frozen_ocean',
    name: 'Océano Congelado',
    color: '#9090A0',
    temperature: 0.0,
    humidity: 0.5
  },
  {
    id: 'frozen_river',
    name: 'Río Congelado',
    color: '#A0A0FF',
    temperature: 0.0,
    humidity: 0.5
  },

  // Biomas Cálidos/Secos
  {
    id: 'desert',
    name: 'Desierto',
    color: '#FAD5A5',
    temperature: 2.0,
    humidity: 0.0
  },
  {
    id: 'savanna',
    name: 'Sabana',
    color: '#BDB25F',
    temperature: 1.2,
    humidity: 0.0
  },
  {
    id: 'windswept_savanna',
    name: 'Sabana Azotada por el Viento',
    color: '#E5DA87',
    temperature: 1.1,
    humidity: 0.0
  },
  {
    id: 'badlands',
    name: 'Tierras Baldías',
    color: '#D94515',
    temperature: 2.0,
    humidity: 0.0
  },
  {
    id: 'wooded_badlands',
    name: 'Tierras Baldías Arboladas',
    color: '#B09765',
    temperature: 2.0,
    humidity: 0.0
  },
  {
    id: 'eroded_badlands',
    name: 'Tierras Baldías Erosionadas',
    color: '#FF6A00',
    temperature: 2.0,
    humidity: 0.0
  },

  // Biomas Tropicales
  {
    id: 'jungle',
    name: 'Jungla',
    color: '#537B09',
    temperature: 0.95,
    humidity: 0.9
  },
  {
    id: 'sparse_jungle',
    name: 'Jungla Dispersa',
    color: '#628B17',
    temperature: 0.95,
    humidity: 0.8
  },
  {
    id: 'bamboo_jungle',
    name: 'Jungla de Bambú',
    color: '#768E14',
    temperature: 0.95,
    humidity: 0.9
  },

  // Biomas Acuáticos
  {
    id: 'ocean',
    name: 'Océano',
    color: '#000080',
    temperature: 0.5,
    humidity: 0.5
  },
  {
    id: 'deep_ocean',
    name: 'Océano Profundo',
    color: '#000051',
    temperature: 0.5,
    humidity: 0.5
  },
  {
    id: 'lukewarm_ocean',
    name: 'Océano Templado',
    color: '#45ADF2',
    temperature: 0.5,
    humidity: 0.5
  },
  {
    id: 'warm_ocean',
    name: 'Océano Cálido',
    color: '#43D5EE',
    temperature: 0.5,
    humidity: 0.5
  },
  {
    id: 'cold_ocean',
    name: 'Océano Frío',
    color: '#3D57D6',
    temperature: 0.5,
    humidity: 0.5
  },
  {
    id: 'deep_cold_ocean',
    name: 'Océano Frío Profundo',
    color: '#2570B5',
    temperature: 0.5,
    humidity: 0.5
  },
  {
    id: 'deep_lukewarm_ocean',
    name: 'Océano Templado Profundo',
    color: '#1787D4',
    temperature: 0.5,
    humidity: 0.5
  },
  {
    id: 'deep_frozen_ocean',
    name: 'Océano Congelado Profundo',
    color: '#4A4A66',
    temperature: 0.5,
    humidity: 0.5
  },
  {
    id: 'river',
    name: 'Río',
    color: '#0000FF',
    temperature: 0.5,
    humidity: 0.5
  },
  {
    id: 'beach',
    name: 'Playa',
    color: '#FADE55',
    temperature: 0.8,
    humidity: 0.4
  },
  {
    id: 'snowy_beach',
    name: 'Playa Nevada',
    color: '#FAF0E6',
    temperature: 0.05,
    humidity: 0.3
  },
  {
    id: 'stony_shore',
    name: 'Costa Rocosa',
    color: '#A2A284',
    temperature: 0.2,
    humidity: 0.3
  },

  // Biomas Pantanosos
  {
    id: 'swamp',
    name: 'Pantano',
    color: '#6A7039',
    temperature: 0.8,
    humidity: 0.9
  },
  {
    id: 'mangrove_swamp',
    name: 'Pantano de Manglares',
    color: '#8DB360',
    temperature: 0.8,
    humidity: 0.9
  },

  // Biomas Montañosos
  {
    id: 'windswept_hills',
    name: 'Colinas Azotadas por el Viento',
    color: '#606060',
    temperature: 0.2,
    humidity: 0.3
  },
  {
    id: 'windswept_gravelly_hills',
    name: 'Colinas de Grava Azotadas',
    color: '#888888',
    temperature: 0.2,
    humidity: 0.3
  },
  {
    id: 'windswept_forest',
    name: 'Bosque Azotado por el Viento',
    color: '#589C6C',
    temperature: 0.2,
    humidity: 0.3
  },
  {
    id: 'grove',
    name: 'Arboleda',
    color: '#89CFF0',
    temperature: -0.2,
    humidity: 0.8
  },
  {
    id: 'snowy_slopes',
    name: 'Laderas Nevadas',
    color: '#EDE7E0',
    temperature: -0.3,
    humidity: 0.9
  },
  {
    id: 'jagged_peaks',
    name: 'Picos Dentados',
    color: '#F2F2F2',
    temperature: -0.7,
    humidity: 0.9
  },
  {
    id: 'frozen_peaks',
    name: 'Picos Congelados',
    color: '#80B3FF',
    temperature: -0.7,
    humidity: 0.9
  },
  {
    id: 'stony_peaks',
    name: 'Picos Rocosos',
    color: '#757575',
    temperature: 1.0,
    humidity: 0.3
  },
  {
    id: 'meadow',
    name: 'Pradera',
    color: '#83BB6D',
    temperature: 0.5,
    humidity: 0.8
  },

  // Biomas de Cuevas (1.18+)
  {
    id: 'lush_caves',
    name: 'Cuevas Exuberantes',
    color: '#7FB069',
    temperature: 0.5,
    humidity: 0.5
  },
  {
    id: 'dripstone_caves',
    name: 'Cuevas de Estalactitas',
    color: '#948176',
    temperature: 0.8,
    humidity: 0.4
  },
  {
    id: 'deep_dark',
    name: 'Oscuridad Profunda',
    color: '#11111F',
    temperature: 0.8,
    humidity: 0.4
  },

  // Biomas del Nether
  {
    id: 'nether_wastes',
    name: 'Yermos del Nether',
    color: '#BD3031',
    temperature: 2.0,
    humidity: 0.0
  },
  {
    id: 'crimson_forest',
    name: 'Bosque Carmesí',
    color: '#DD0808',
    temperature: 2.0,
    humidity: 0.0
  },
  {
    id: 'warped_forest',
    name: 'Bosque Distorsionado',
    color: '#49907B',
    temperature: 2.0,
    humidity: 0.0
  },
  {
    id: 'soul_sand_valley',
    name: 'Valle de Arena de Almas',
    color: '#5E3830',
    temperature: 2.0,
    humidity: 0.0
  },
  {
    id: 'basalt_deltas',
    name: 'Deltas de Basalto',
    color: '#403636',
    temperature: 2.0,
    humidity: 0.0
  },

  // Biomas del End
  {
    id: 'the_end',
    name: 'El End',
    color: '#8080FF',
    temperature: 0.5,
    humidity: 0.5
  },
  {
    id: 'small_end_islands',
    name: 'Islas Pequeñas del End',
    color: '#A0A0FF',
    temperature: 0.5,
    humidity: 0.5
  },
  {
    id: 'end_midlands',
    name: 'Tierras Medias del End',
    color: '#C0C0FF',
    temperature: 0.5,
    humidity: 0.5
  },
  {
    id: 'end_highlands',
    name: 'Tierras Altas del End',
    color: '#D0D0FF',
    temperature: 0.5,
    humidity: 0.5
  },
  {
    id: 'end_barrens',
    name: 'Páramos del End',
    color: '#9999CC',
    temperature: 0.5,
    humidity: 0.5
  },

  // Biomas Especiales/Cherry Grove (1.20+)
  {
    id: 'cherry_grove',
    name: 'Arboleda de Cerezos',
    color: '#FFB7C5',
    temperature: 0.5,
    humidity: 0.8
  }
];
