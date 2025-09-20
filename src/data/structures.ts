import { Structure } from '../types/minecraft';

export const STRUCTURES: Structure[] = [
  // Estructuras de Superficie
  {
    id: 'village',
    name: 'Aldea',
    symbol: '🏘️',
    color: '#8B4513',
    rarity: 0.02
  },
  {
    id: 'pillager_outpost',
    name: 'Puesto de Saqueadores',
    symbol: '🏹',
    color: '#654321',
    rarity: 0.008
  },
  {
    id: 'woodland_mansion',
    name: 'Mansión del Bosque',
    symbol: '🏚️',
    color: '#2F4F2F',
    rarity: 0.0005
  },
  {
    id: 'witch_hut',
    name: 'Cabaña de Bruja',
    symbol: '🧙',
    color: '#8B4513',
    rarity: 0.01
  },
  {
    id: 'igloo',
    name: 'Iglú',
    symbol: '🛖',
    color: '#E0E0E0',
    rarity: 0.005
  },

  // Templos y Pirámides
  {
    id: 'desert_pyramid',
    name: 'Pirámide del Desierto',
    symbol: '🔺',
    color: '#DAA520',
    rarity: 0.006
  },
  {
    id: 'jungle_pyramid',
    name: 'Templo de la Jungla',
    symbol: '🏛️',
    color: '#228B22',
    rarity: 0.005
  },

  // Estructuras Subterráneas
  {
    id: 'stronghold',
    name: 'Fortaleza',
    symbol: '🏰',
    color: '#696969',
    rarity: 0.0008
  },
  {
    id: 'mineshaft',
    name: 'Mina Abandonada',
    symbol: '⛏️',
    color: '#654321',
    rarity: 0.015
  },
  {
    id: 'dungeon',
    name: 'Mazmorra',
    symbol: '⚔️',
    color: '#2F4F4F',
    rarity: 0.025
  },
  {
    id: 'ancient_city',
    name: 'Ciudad Ancestral',
    symbol: '🏛️',
    color: '#0B1426',
    rarity: 0.0002
  },
  {
    id: 'trial_chambers',
    name: 'Cámaras de Prueba',
    symbol: '🛡️',
    color: '#8B4513',
    rarity: 0.003
  },

  // Estructuras Oceánicas
  {
    id: 'ocean_monument',
    name: 'Monumento Oceánico',
    symbol: '🌊',
    color: '#008B8B',
    rarity: 0.001
  },
  {
    id: 'ocean_ruins',
    name: 'Ruinas Oceánicas',
    symbol: '🏺',
    color: '#4682B4',
    rarity: 0.02
  },
  {
    id: 'shipwreck',
    name: 'Naufragio',
    symbol: '🚢',
    color: '#8B4513',
    rarity: 0.015
  },
  {
    id: 'buried_treasure',
    name: 'Tesoro Enterrado',
    symbol: '💰',
    color: '#FFD700',
    rarity: 0.01
  },

  // Portales y Ruinas
  {
    id: 'ruined_portal',
    name: 'Portal en Ruinas',
    symbol: '🔮',
    color: '#800080',
    rarity: 0.012
  },
  {
    id: 'nether_portal',
    name: 'Portal del Nether',
    symbol: '🌋',
    color: '#8B0000',
    rarity: 0.0001
  },

  // Estructuras del Nether
  {
    id: 'nether_fortress',
    name: 'Fortaleza del Nether',
    symbol: '🔥',
    color: '#8B0000',
    rarity: 0.002
  },
  {
    id: 'bastion_remnant',
    name: 'Remanente de Bastión',
    symbol: '⚒️',
    color: '#B8860B',
    rarity: 0.002
  },
  {
    id: 'nether_fossil',
    name: 'Fósil del Nether',
    symbol: '🦴',
    color: '#F5DEB3',
    rarity: 0.008
  },

  // Estructuras del End
  {
    id: 'end_city',
    name: 'Ciudad del End',
    symbol: '🏙️',
    color: '#9370DB',
    rarity: 0.0005
  },
  {
    id: 'end_ship',
    name: 'Nave del End',
    symbol: '🛸',
    color: '#BA55D3',
    rarity: 0.0002
  },
  {
    id: 'end_gateway',
    name: 'Portal del End',
    symbol: '⭐',
    color: '#8A2BE2',
    rarity: 0.0001
  },

  // Generadores de Mobs
  {
    id: 'mob_spawner',
    name: 'Generador de Mobs',
    symbol: '👻',
    color: '#2F4F4F',
    rarity: 0.03
  },

  // Estructuras Geológicas
  {
    id: 'geode',
    name: 'Geoda de Amatista',
    symbol: '💎',
    color: '#9966CC',
    rarity: 0.008
  },
  {
    id: 'fossil',
    name: 'Fósil',
    symbol: '🦕',
    color: '#D2B48C',
    rarity: 0.006
  },

  // Pozos y Fuentes
  {
    id: 'desert_well',
    name: 'Pozo del Desierto',
    symbol: '🏺',
    color: '#D2691E',
    rarity: 0.004
  },

  // Estructuras de Biomas Específicos
  {
    id: 'ice_spike',
    name: 'Pico de Hielo',
    symbol: '🧊',
    color: '#B0E0E6',
    rarity: 0.01
  },
  {
    id: 'coral_reef',
    name: 'Arrecife de Coral',
    symbol: '🪸',
    color: '#FF7F50',
    rarity: 0.015
  },

  // Estructuras Decorativas/Ambientales
  {
    id: 'large_ore_vein',
    name: 'Veta de Mineral',
    symbol: '⛰️',
    color: '#708090',
    rarity: 0.005
  },
  {
    id: 'boulder',
    name: 'Peñasco',
    symbol: '🪨',
    color: '#A9A9A9',
    rarity: 0.012
  },
  {
    id: 'lake',
    name: 'Lago',
    symbol: '🏞️',
    color: '#4169E1',
    rarity: 0.01
  },
  {
    id: 'spring',
    name: 'Manantial',
    symbol: '💧',
    color: '#00CED1',
    rarity: 0.008
  }
];
