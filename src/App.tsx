import React, { useState } from 'react';
import { MapPin, Info } from 'lucide-react';
import SeedForm from './components/SeedForm';
import MapCanvas from './components/MapCanvas';
import BiomeLegend from './components/BiomeLegend';
import CoordinateDisplay from './components/CoordinateDisplay';
import { GeneratedMap, Coordinates } from './types/minecraft';
import { generateMap } from './utils/seedGenerator';

function App() {
  const [generatedMap, setGeneratedMap] = useState<GeneratedMap | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);
  const [hoveredCoordinates, setHoveredCoordinates] = useState<Coordinates | null>(null);

  const handleGenerateMap = async (seed: string, version: string) => {
    setIsGenerating(true);
    try {
      // Simular tiempo de generación
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      const map = generateMap(seed, version, 100);
      setGeneratedMap(map);
    } catch (error) {
      console.error('Error generando mapa:', error);
    } finally {
      setIsGenerating(false);
    }
  };

  const handleDownloadMap = () => {
    if (!generatedMap) return;
    
    // Crear un canvas temporal para exportar
    const canvas = document.createElement('canvas');
    canvas.width = 1200;
    canvas.height = 900;
    const ctx = canvas.getContext('2d');
    
    if (ctx) {
      // Dibujar el mapa en alta resolución
      const tileSize = 12;
      
      // Fondo
      ctx.fillStyle = '#f0f8ff';
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      
      // Dibujar biomas
      for (let x = 0; x < generatedMap.tiles.length; x++) {
        for (let y = 0; y < generatedMap.tiles[x].length; y++) {
          const tile = generatedMap.tiles[x][y];
          ctx.fillStyle = tile.biome.color;
          ctx.fillRect(x * tileSize, y * tileSize, tileSize, tileSize);
        }
      }
      
      // Dibujar estructuras
      ctx.font = `${tileSize}px Arial`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      
      for (const structure of generatedMap.structures) {
        ctx.fillStyle = structure.structure.color;
        ctx.fillRect(
          structure.x * tileSize - tileSize/4,
          structure.y * tileSize - tileSize/4,
          tileSize/2,
          tileSize/2
        );
        
        ctx.fillStyle = '#FFFFFF';
        ctx.fillText(
          structure.structure.symbol,
          structure.x * tileSize + tileSize/2,
          structure.y * tileSize + tileSize/2
        );
      }
      
      // Añadir información del mapa
      ctx.fillStyle = '#000000';
      ctx.font = '20px Arial';
      ctx.textAlign = 'left';
      ctx.fillText(`Semilla: ${generatedMap.seed}`, 20, 30);
      ctx.fillText(`Versión: ${generatedMap.version}`, 20, 60);
      ctx.fillText(`Generado por MinecraftSeedMapper`, 20, canvas.height - 20);
      
      // Descargar
      const link = document.createElement('a');
      link.download = `minecraft_map_${generatedMap.seed}_${generatedMap.version}.png`;
      link.href = canvas.toDataURL();
      link.click();
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-blue-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center gap-3">
            <MapPin className="w-8 h-8 text-green-600" />
            <div>
              <h1 className="text-2xl font-bold text-gray-900">
                Minecraft Seed Map Generator
              </h1>
              <p className="text-sm text-gray-600">
                Explora y visualiza los biomas y estructuras de tu mundo de Minecraft
              </p>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Panel izquierdo */}
          <div className="lg:col-span-1 space-y-6">
            <SeedForm
              onGenerate={handleGenerateMap}
              onDownload={handleDownloadMap}
              isGenerating={isGenerating}
            />
            
            <CoordinateDisplay coordinates={hoveredCoordinates} />
            
            {generatedMap && (
              <div className="bg-white p-4 rounded-lg shadow-lg">
                <h3 className="text-lg font-bold mb-2 text-gray-800">Información del Mapa</h3>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Semilla:</span>
                    <span className="font-mono">{generatedMap.seed}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Versión:</span>
                    <span className="font-mono">{generatedMap.version}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Estructuras:</span>
                    <span className="font-mono">{generatedMap.structures.length}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Tamaño:</span>
                    <span className="font-mono">
                      {generatedMap.tiles.length} x {generatedMap.tiles[0]?.length || 0}
                    </span>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Panel central - Mapa */}
          <div className="lg:col-span-2">
            {generatedMap ? (
              <div className="space-y-4">
                <div className="bg-white p-4 rounded-lg shadow-lg">
                  <div className="flex items-center gap-2 mb-4">
                    <MapPin className="w-5 h-5 text-green-600" />
                    <h3 className="text-lg font-bold text-gray-800">
                      Mapa de Semilla: {generatedMap.seed}
                    </h3>
                  </div>
                  <MapCanvas
                    map={generatedMap}
                    onCoordinateHover={setHoveredCoordinates}
                  />
                </div>
                
                <BiomeLegend />
              </div>
            ) : (
              <div className="bg-white p-12 rounded-lg shadow-lg text-center">
                <MapPin className="w-16 h-16 text-gray-400 mx-auto mb-4" />
                <h3 className="text-xl font-semibold text-gray-600 mb-2">
                  ¡Genera tu primer mapa!
                </h3>
                <p className="text-gray-500 mb-6">
                  Introduce una semilla de Minecraft y selecciona la versión para comenzar
                </p>
                <div className="bg-blue-50 p-4 rounded-lg">
                  <div className="flex items-start gap-3">
                    <Info className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
                    <div className="text-sm text-blue-800 text-left">
                      <p className="font-semibold mb-1">¿Cómo funciona?</p>
                      <ul className="space-y-1">
                        <li>• Ingresa cualquier semilla (números o texto)</li>
                        <li>• Selecciona tu versión de Minecraft</li>
                        <li>• El mapa se genera basado en algoritmos similares al juego</li>
                        <li>• Navega con el mouse y usa la rueda para hacer zoom</li>
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="bg-white border-t border-gray-200 mt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="text-center text-sm text-gray-600">
            <p>
              Generador de mapas de semillas de Minecraft • Inspirado en Chunkbase • 
              <span className="text-green-600 font-semibold"> Construido con React y TypeScript</span>
            </p>
            <p className="mt-1">
              Este es un simulador y puede no ser 100% preciso con la generación real de Minecraft
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
