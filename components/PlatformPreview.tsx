
import React from 'react';
import { WhatsAppIcon, InstagramIcon, SendIcon } from './icons.tsx';

interface PlatformPreviewProps {
  platform: 'WhatsApp' | 'Instagram';
}

export function PlatformPreview({ platform }: PlatformPreviewProps) {
  const isWhatsApp = platform === 'WhatsApp';

  const headerBg = isWhatsApp ? 'bg-teal-700' : 'bg-white border-b';
  const headerText = isWhatsApp ? 'text-white' : 'text-black font-semibold';
  const bodyBg = isWhatsApp ? 'bg-green-50' : 'bg-white';
  const userBubble = isWhatsApp ? 'bg-emerald-200 self-end' : 'bg-blue-500 text-white self-end';
  const modelBubble = isWhatsApp ? 'bg-white self-start' : 'bg-gray-200 self-start';
  const Icon = isWhatsApp ? WhatsAppIcon : InstagramIcon;

  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden border border-slate-200">
      <div className={`flex items-center p-2 space-x-3 ${headerBg}`}>
        <Icon className={`w-6 h-6 ${isWhatsApp ? 'text-white' : 'text-black'}`} />
        <span className={`text-sm ${headerText}`}>Exho Imóveis Goiania</span>
      </div>
      <div className={`p-4 h-48 flex flex-col space-y-2 ${bodyBg}`} style={isWhatsApp ? { backgroundImage: 'url("https://user-images.githubusercontent.com/15075759/28719144-86dc0f70-73b1-11e7-911d-60d70fcded21.png")' } : {}}>
        <div className={`p-2 rounded-lg text-xs max-w-[70%] ${modelBubble}`}>
          Olá! Como posso te ajudar hoje?
        </div>
        <div className={`p-2 rounded-lg text-xs max-w-[70%] ${userBubble}`}>
          Gostaria de saber sobre apartamentos de 2 quartos.
        </div>
      </div>
      <div className="p-2 bg-white border-t flex items-center">
        <input
          type="text"
          placeholder="Mensagem"
          className="flex-grow bg-gray-100 rounded-full px-3 py-1 text-xs focus:outline-none"
          disabled
        />
        <SendIcon className="w-5 h-5 text-gray-400 ml-2" />
      </div>
    </div>
  );
}
