
import React from 'react';
import { PlatformPreview } from './PlatformPreview.tsx';

interface ConfigPanelProps {
  systemInstruction: string;
  setSystemInstruction: (value: string) => void;
  apiKey: string;
  setApiKey: (value: string) => void;
}

export function ConfigPanel({ systemInstruction, setSystemInstruction, apiKey, setApiKey }: ConfigPanelProps) {
  return (
    <div className="md:w-1/2 lg:w-2/5 bg-slate-50 p-4 sm:p-6 lg:p-8 overflow-y-auto flex flex-col space-y-8">
      <div>
        <h2 className="text-lg font-semibold text-slate-800">Configuração da IA</h2>
        <p className="text-sm text-slate-500 mt-1">
          Insira sua chave de API e defina a personalidade do seu assistente.
        </p>
        <div className="mt-6">
          <label htmlFor="api-key" className="block text-sm font-medium text-slate-700 mb-2">
            Sua Chave de API do Gemini
          </label>
          <input
            id="api-key"
            type="password"
            className="w-full p-3 border border-slate-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
            value={apiKey}
            onChange={(e) => setApiKey(e.target.value)}
            placeholder="Cole sua chave de API aqui"
            aria-label="Chave de API do Gemini"
          />
           <p className="text-xs text-slate-500 mt-2">
            Sua chave é usada apenas no seu navegador e não é armazenada. Obtenha sua chave no <a href="https://aistudio.google.com/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">Google AI Studio</a>.
          </p>
        </div>
        <div className="mt-6">
          <label htmlFor="system-instruction" className="block text-sm font-medium text-slate-700 mb-2">
            Instrução do Sistema (Prompt)
          </label>
          <textarea
            id="system-instruction"
            rows={8}
            className="w-full p-3 border border-slate-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
            value={systemInstruction}
            onChange={(e) => setSystemInstruction(e.target.value)}
            aria-label="Instrução do Sistema para a IA"
          />
        </div>
      </div>

      <div>
        <h2 className="text-lg font-semibold text-slate-800">Pré-visualização da Integração</h2>
        <p className="text-sm text-slate-500 mt-1">
          Veja como o chat pode aparecer nas plataformas. (Apenas simulação visual)
        </p>
        <div className="mt-4 space-y-6">
          <PlatformPreview platform="Instagram" />
          <PlatformPreview platform="WhatsApp" />
        </div>
      </div>
    </div>
  );
}
