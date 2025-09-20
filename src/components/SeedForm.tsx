import React, { useState } from 'react';
import { Search, Download, Shuffle } from 'lucide-react';
import { faker } from '@faker-js/faker';

interface SeedFormProps {
  onGenerate: (seed: string, version: string) => void;
  onDownload: () => void;
  isGenerating: boolean;
}

const MINECRAFT_VERSIONS = [
  '1.20.4',
  '1.20.2',
  '1.20.1',
  '1.20',
  '1.19.4',
  '1.19.2',
  '1.19',
  '1.18.2',
  '1.18.1',
  '1.18',
  '1.17.1',
  '1.17',
  '1.16.5',
  '1.16.4'
];

const SeedForm: React.FC<SeedFormProps> = ({ onGenerate, onDownload, isGenerating }) => {
  const [seed, setSeed] = useState('');
  const [version, setVersion] = useState('1.20.4');

  const generateRandomSeed = () => {
    const randomSeed = faker.number.int({ min: -2147483648, max: 2147483647 }).toString();
    setSeed(randomSeed);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (seed.trim()) {
      onGenerate(seed.trim(), version);
    }
  };

  return (
    <div className="bg-white p-6 rounded-lg shadow-lg">
      <div className="flex items-center gap-2 mb-4">
        <Search className="w-6 h-6 text-green-600" />
        <h2 className="text-2xl font-bold text-gray-800">Generador de Mapas</h2>
      </div>
      
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label htmlFor="seed" className="block text-sm font-medium text-gray-700 mb-1">
            Semilla de Minecraft
          </label>
          <div className="flex gap-2">
            <input
              type="text"
              id="seed"
              value={seed}
              onChange={(e) => setSeed(e.target.value)}
              placeholder="Ej: 12345, mundo_genial, -1234567890"
              className="flex-1 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
              required
            />
            <button
              type="button"
              onClick={generateRandomSeed}
              className="px-3 py-2 bg-gray-500 text-white rounded-md hover:bg-gray-600 transition-colors"
              title="Generar semilla aleatoria"
            >
              <Shuffle className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div>
          <label htmlFor="version" className="block text-sm font-medium text-gray-700 mb-1">
            Versión de Minecraft
          </label>
          <select
            id="version"
            value={version}
            onChange={(e) => setVersion(e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
          >
            {MINECRAFT_VERSIONS.map((ver) => (
              <option key={ver} value={ver}>
                {ver}
              </option>
            ))}
          </select>
        </div>

        <div className="flex gap-3">
          <button
            type="submit"
            disabled={isGenerating || !seed.trim()}
            className="flex-1 bg-green-600 text-white py-2 px-4 rounded-md hover:bg-green-700 disabled:bg-gray-400 disabled:cursor-not-allowed transition-colors flex items-center justify-center gap-2"
          >
            {isGenerating ? (
              <>
                <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                Generando...
              </>
            ) : (
              <>
                <Search className="w-4 h-4" />
                Generar Mapa
              </>
            )}
          </button>
          
          <button
            type="button"
            onClick={onDownload}
            className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors flex items-center gap-2"
            title="Descargar mapa como imagen"
          >
            <Download className="w-4 h-4" />
          </button>
        </div>
      </form>

      <div className="mt-4 p-3 bg-blue-50 rounded-md">
        <p className="text-sm text-blue-800">
          <strong>💡 Consejo:</strong> Usa semillas famosas como "404", "creashaks organzine", 
          o "8067450982118105726" para mundos interesantes.
        </p>
      </div>
    </div>
  );
};

export default SeedForm;
