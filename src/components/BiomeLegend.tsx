import React from 'react';
import { BIOMES } from '../data/biomes';
import { STRUCTURES } from '../data/structures';

const BiomeLegend: React.FC = () => {
  // Organizar biomas por categorías
  const biomeCategories = {
    'Templados': BIOMES.filter(b => ['plains', 'sunflower_plains', 'forest', 'flower_forest', 'birch_forest', 'tall_birch_forest', 'dark_forest'].includes(b.id)),
    'Fríos': BIOMES.filter(b => ['taiga', 'giant_tree_taiga', 'snowy_taiga', 'snowy_plains', 'ice_spikes', 'frozen_ocean', 'frozen_river', 'grove', 'snowy_slopes', 'jagged_peaks', 'frozen_peaks'].includes(b.id)),
    'Cálidos/Secos': BIOMES.filter(b => ['desert', 'savanna', 'windswept_savanna', 'badlands', 'wooded_badlands', 'eroded_badlands'].includes(b.id)),
    'Tropicales': BIOMES.filter(b => ['jungle', 'sparse_jungle', 'bamboo_jungle'].includes(b.id)),
    'Acuáticos': BIOMES.filter(b => ['ocean', 'deep_ocean', 'lukewarm_ocean', 'warm_ocean', 'cold_ocean', 'deep_cold_ocean', 'deep_lukewarm_ocean', 'deep_frozen_ocean', 'river', 'beach', 'snowy_beach', 'stony_shore'].includes(b.id)),
    'Pantanosos': BIOMES.filter(b => ['swamp', 'mangrove_swamp'].includes(b.id)),
    'Montañosos': BIOMES.filter(b => ['windswept_hills', 'windswept_gravelly_hills', 'windswept_forest', 'stony_peaks', 'meadow'].includes(b.id)),
    'Subterráneos': BIOMES.filter(b => ['lush_caves', 'dripstone_caves', 'deep_dark'].includes(b.id)),
    'Nether': BIOMES.filter(b => ['nether_wastes', 'crimson_forest', 'warped_forest', 'soul_sand_valley', 'basalt_deltas'].includes(b.id)),
    'End': BIOMES.filter(b => ['the_end', 'small_end_islands', 'end_midlands', 'end_highlands', 'end_barrens'].includes(b.id)),
    'Especiales': BIOMES.filter(b => ['cherry_grove'].includes(b.id))
  };

  // Organizar estructuras por categorías
  const structureCategories = {
    'Superficie': STRUCTURES.filter(s => ['village', 'pillager_outpost', 'woodland_mansion', 'witch_hut', 'igloo', 'desert_pyramid', 'jungle_pyramid'].includes(s.id)),
    'Subterráneas': STRUCTURES.filter(s => ['stronghold', 'mineshaft', 'dungeon', 'ancient_city', 'trial_chambers', 'mob_spawner', 'geode', 'fossil'].includes(s.id)),
    'Oceánicas': STRUCTURES.filter(s => ['ocean_monument', 'ocean_ruins', 'shipwreck', 'buried_treasure', 'coral_reef'].includes(s.id)),
    'Portales': STRUCTURES.filter(s => ['ruined_portal', 'nether_portal', 'end_gateway'].includes(s.id)),
    'Nether': STRUCTURES.filter(s => ['nether_fortress', 'bastion_remnant', 'nether_fossil'].includes(s.id)),
    'End': STRUCTURES.filter(s => ['end_city', 'end_ship'].includes(s.id)),
    'Naturales': STRUCTURES.filter(s => ['large_ore_vein', 'boulder', 'lake', 'spring', 'desert_well', 'ice_spike'].includes(s.id))
  };

  return (
    <div className="space-y-6">
      {/* Leyenda de Biomas */}
      <div className="bg-white p-6 rounded-lg shadow-lg">
        <h3 className="text-xl font-bold mb-4 text-gray-800">Biomas de Minecraft ({BIOMES.length} total)</h3>
        <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
          {Object.entries(biomeCategories).map(([category, biomes]) => (
            <div key={category} className="space-y-2">
              <h4 className="font-semibold text-sm text-gray-700 border-b border-gray-200 pb-1">
                {category} ({biomes.length})
              </h4>
              <div className="grid grid-cols-1 gap-1">
                {biomes.map((biome) => (
                  <div key={biome.id} className="flex items-center gap-2">
                    <div
                      className="w-4 h-4 rounded border border-gray-300 flex-shrink-0"
                      style={{ backgroundColor: biome.color }}
                    />
                    <span className="text-xs text-gray-700 truncate">{biome.name}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Leyenda de Estructuras */}
      <div className="bg-white p-6 rounded-lg shadow-lg">
        <h3 className="text-xl font-bold mb-4 text-gray-800">Estructuras de Minecraft ({STRUCTURES.length} total)</h3>
        <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
          {Object.entries(structureCategories).map(([category, structures]) => (
            <div key={category} className="space-y-2">
              <h4 className="font-semibold text-sm text-gray-700 border-b border-gray-200 pb-1">
                {category} ({structures.length})
              </h4>
              <div className="grid grid-cols-1 gap-1">
                {structures.map((structure) => (
                  <div key={structure.id} className="flex items-center gap-2">
                    <div className="flex items-center justify-center w-5 h-5 text-xs flex-shrink-0">
                      {structure.symbol}
                    </div>
                    <span className="text-xs text-gray-700 flex-1 truncate">{structure.name}</span>
                    <span className="text-xs text-gray-500">
                      {(structure.rarity * 100).toFixed(2)}%
                    </span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Estadísticas */}
      <div className="bg-gradient-to-r from-green-50 to-blue-50 p-4 rounded-lg">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
          <div>
            <div className="text-2xl font-bold text-green-600">{BIOMES.length}</div>
            <div className="text-sm text-gray-600">Biomas Totales</div>
          </div>
          <div>
            <div className="text-2xl font-bold text-blue-600">{STRUCTURES.length}</div>
            <div className="text-sm text-gray-600">Estructuras Totales</div>
          </div>
          <div>
            <div className="text-2xl font-bold text-purple-600">
              {Object.keys(biomeCategories).length}
            </div>
            <div className="text-sm text-gray-600">Categorías de Biomas</div>
          </div>
          <div>
            <div className="text-2xl font-bold text-orange-600">
              {Object.keys(structureCategories).length}
            </div>
            <div className="text-sm text-gray-600">Tipos de Estructuras</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BiomeLegend;
