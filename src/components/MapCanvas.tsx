import React, { useRef, useEffect, useState, useCallback } from 'react';
import { GeneratedMap, Coordinates } from '../types/minecraft';
import { worldToChunk } from '../utils/seedGenerator';

interface MapCanvasProps {
  map: GeneratedMap;
  onCoordinateHover: (coords: Coordinates | null) => void;
}

const MapCanvas: React.FC<MapCanvasProps> = ({ map, onCoordinateHover }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [zoom, setZoom] = useState(1);
  const [pan, setPan] = useState({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState(false);
  const [lastMousePos, setLastMousePos] = useState({ x: 0, y: 0 });

  const TILE_SIZE = 8;
  const CANVAS_WIDTH = 800;
  const CANVAS_HEIGHT = 600;

  const drawMap = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas || !map) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Limpiar canvas
    ctx.clearRect(0, 0, CANVAS_WIDTH, CANVAS_HEIGHT);

    // Calcular offset basado en zoom y pan
    const offsetX = pan.x;
    const offsetY = pan.y;
    const tileSize = TILE_SIZE * zoom;

    // Dibujar biomas
    for (let x = 0; x < map.tiles.length; x++) {
      for (let y = 0; y < map.tiles[x].length; y++) {
        const tile = map.tiles[x][y];
        const pixelX = x * tileSize + offsetX;
        const pixelY = y * tileSize + offsetY;

        // Solo dibujar tiles visibles
        if (pixelX > -tileSize && pixelX < CANVAS_WIDTH && 
            pixelY > -tileSize && pixelY < CANVAS_HEIGHT) {
          
          ctx.fillStyle = tile.biome.color;
          ctx.fillRect(pixelX, pixelY, tileSize, tileSize);

          // Dibujar borde del tile si hay zoom suficiente
          if (zoom > 2) {
            ctx.strokeStyle = '#00000020';
            ctx.lineWidth = 1;
            ctx.strokeRect(pixelX, pixelY, tileSize, tileSize);
          }
        }
      }
    }

    // Dibujar estructuras
    ctx.font = `${Math.max(12, tileSize * 0.8)}px Arial`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';

    for (const structureData of map.structures) {
      const pixelX = structureData.x * tileSize + offsetX + tileSize / 2;
      const pixelY = structureData.y * tileSize + offsetY + tileSize / 2;

      // Solo dibujar estructuras visibles
      if (pixelX > -tileSize && pixelX < CANVAS_WIDTH + tileSize && 
          pixelY > -tileSize && pixelY < CANVAS_HEIGHT + tileSize) {
        
        // Fondo para el símbolo
        ctx.fillStyle = structureData.structure.color;
        ctx.fillRect(pixelX - tileSize/3, pixelY - tileSize/3, tileSize * 2/3, tileSize * 2/3);
        
        // Símbolo de estructura
        ctx.fillStyle = '#FFFFFF';
        ctx.fillText(structureData.structure.symbol, pixelX, pixelY);
      }
    }

    // Dibujar grid de coordenadas si hay zoom suficiente
    if (zoom > 3) {
      ctx.strokeStyle = '#00000040';
      ctx.lineWidth = 1;
      ctx.font = '10px Arial';
      ctx.fillStyle = '#000000';
      ctx.textAlign = 'left';
      ctx.textBaseline = 'top';

      for (let x = 0; x < map.tiles.length; x += 10) {
        for (let y = 0; y < map.tiles[0].length; y += 10) {
          const pixelX = x * tileSize + offsetX;
          const pixelY = y * tileSize + offsetY;
          
          if (pixelX > 0 && pixelX < CANVAS_WIDTH && pixelY > 0 && pixelY < CANVAS_HEIGHT) {
            ctx.fillText(`${x},${y}`, pixelX + 2, pixelY + 2);
          }
        }
      }
    }
  }, [map, zoom, pan]);

  useEffect(() => {
    drawMap();
  }, [drawMap]);

  const handleMouseMove = (e: React.MouseEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas || !map) return;

    const rect = canvas.getBoundingClientRect();
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;

    if (isDragging) {
      const deltaX = mouseX - lastMousePos.x;
      const deltaY = mouseY - lastMousePos.y;
      setPan(prev => ({ x: prev.x + deltaX, y: prev.y + deltaY }));
      setLastMousePos({ x: mouseX, y: mouseY });
    } else {
      // Calcular coordenadas del mundo
      const tileSize = TILE_SIZE * zoom;
      const worldX = Math.floor((mouseX - pan.x) / tileSize);
      const worldZ = Math.floor((mouseY - pan.y) / tileSize);

      if (worldX >= 0 && worldX < map.tiles.length && worldZ >= 0 && worldZ < map.tiles[0].length) {
        const chunk = worldToChunk(worldX, worldZ);
        onCoordinateHover({
          x: worldX,
          z: worldZ,
          chunk
        });
      } else {
        onCoordinateHover(null);
      }
    }
  };

  const handleMouseDown = (e: React.MouseEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const rect = canvas.getBoundingClientRect();
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;

    setIsDragging(true);
    setLastMousePos({ x: mouseX, y: mouseY });
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  const handleWheel = (e: React.WheelEvent<HTMLCanvasElement>) => {
    e.preventDefault();
    const zoomFactor = e.deltaY < 0 ? 1.1 : 0.9;
    setZoom(prev => Math.max(0.5, Math.min(10, prev * zoomFactor)));
  };

  const resetView = () => {
    setZoom(1);
    setPan({ x: 0, y: 0 });
  };

  return (
    <div className="relative border-2 border-gray-300 rounded-lg overflow-hidden">
      <canvas
        ref={canvasRef}
        width={CANVAS_WIDTH}
        height={CANVAS_HEIGHT}
        className="cursor-grab active:cursor-grabbing"
        onMouseMove={handleMouseMove}
        onMouseDown={handleMouseDown}
        onMouseUp={handleMouseUp}
        onMouseLeave={handleMouseUp}
        onWheel={handleWheel}
      />
      
      {/* Controles de zoom */}
      <div className="absolute top-4 right-4 bg-white bg-opacity-90 p-2 rounded-lg shadow-lg">
        <div className="flex flex-col gap-2">
          <button
            onClick={() => setZoom(prev => Math.min(10, prev * 1.2))}
            className="px-3 py-1 bg-blue-500 text-white rounded hover:bg-blue-600 transition-colors"
          >
            +
          </button>
          <span className="text-sm font-mono text-center">
            {zoom.toFixed(1)}x
          </span>
          <button
            onClick={() => setZoom(prev => Math.max(0.5, prev / 1.2))}
            className="px-3 py-1 bg-blue-500 text-white rounded hover:bg-blue-600 transition-colors"
          >
            -
          </button>
          <button
            onClick={resetView}
            className="px-2 py-1 bg-gray-500 text-white rounded hover:bg-gray-600 transition-colors text-xs"
          >
            Reset
          </button>
        </div>
      </div>

      {/* Instrucciones */}
      <div className="absolute bottom-4 left-4 bg-white bg-opacity-90 p-2 rounded-lg shadow-lg">
        <div className="text-xs text-gray-600">
          <p>🖱️ Arrastra para moverte</p>
          <p>🔍 Rueda del mouse para zoom</p>
        </div>
      </div>
    </div>
  );
};

export default MapCanvas;
