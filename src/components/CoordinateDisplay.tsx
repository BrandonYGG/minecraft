import React from 'react';
import { Coordinates } from '../types/minecraft';

interface CoordinateDisplayProps {
  coordinates: Coordinates | null;
}

const CoordinateDisplay: React.FC<CoordinateDisplayProps> = ({ coordinates }) => {
  if (!coordinates) {
    return (
      <div className="bg-white p-4 rounded-lg shadow-lg">
        <h3 className="text-lg font-bold mb-2 text-gray-800">Coordenadas</h3>
        <p className="text-gray-500 text-sm">Pasa el mouse sobre el mapa para ver coordenadas</p>
      </div>
    );
  }

  return (
    <div className="bg-white p-4 rounded-lg shadow-lg">
      <h3 className="text-lg font-bold mb-3 text-gray-800">Coordenadas</h3>
      <div className="space-y-2">
        <div className="flex justify-between">
          <span className="text-gray-600">Mundo:</span>
          <span className="font-mono font-semibold">
            X: {coordinates.x}, Z: {coordinates.z}
          </span>
        </div>
        {coordinates.chunk && (
          <div className="flex justify-between">
            <span className="text-gray-600">Chunk:</span>
            <span className="font-mono font-semibold">
              X: {coordinates.chunk.x}, Z: {coordinates.chunk.z}
            </span>
          </div>
        )}
        <div className="pt-2 border-t border-gray-200">
          <p className="text-xs text-gray-500">
            Comando para teletransporte:
          </p>
          <code className="text-xs bg-gray-100 p-1 rounded block mt-1">
            /tp {coordinates.x} ~ {coordinates.z}
          </code>
        </div>
      </div>
    </div>
  );
};

export default CoordinateDisplay;
