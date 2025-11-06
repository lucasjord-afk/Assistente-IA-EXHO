
import React, { useState } from 'react';
import { ChatPanel } from './components/ChatPanel.tsx';
import { ConfigPanel } from './components/ConfigPanel.tsx';
import { INITIAL_SYSTEM_INSTRUCTION } from './constants.ts';
import { BotIcon } from './components/icons.tsx';

export default function App() {
  const [systemInstruction, setSystemInstruction] = useState<string>(INITIAL_SYSTEM_INSTRUCTION);
  const [apiKey, setApiKey] = useState<string>('');

  return (
    <div className="flex flex-col h-screen font-sans text-slate-800">
      <header className="bg-white shadow-sm z-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center space-x-3">
              <div className="bg-blue-600 p-2 rounded-lg">
                <BotIcon className="w-6 h-6 text-white" />
              </div>
              <h1 className="text-xl font-bold text-slate-800">Assistente Imobiliário AI</h1>
            </div>
            <span className="text-sm font-medium text-slate-500">Painel de Controle</span>
          </div>
        </div>
      </header>
      <main className="flex-grow flex flex-col md:flex-row overflow-hidden">
        <ConfigPanel
          systemInstruction={systemInstruction}
          setSystemInstruction={setSystemInstruction}
          apiKey={apiKey}
          setApiKey={setApiKey}
        />
        <ChatPanel systemInstruction={systemInstruction} apiKey={apiKey} />
      </main>
    </div>
  );
}
