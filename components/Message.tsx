
import React from 'react';
import type { ChatMessage } from '../types.ts';
import { UserIcon, BotIcon } from './icons.tsx';

interface MessageProps {
  message: ChatMessage;
}

export function Message({ message }: MessageProps) {
  const isModel = message.role === 'model';

  const containerClasses = isModel ? 'justify-start' : 'justify-end';
  const bubbleClasses = isModel
    ? 'bg-slate-200 text-slate-800 rounded-bl-none'
    : 'bg-blue-600 text-white rounded-br-none';
  const errorClasses = message.isError ? 'bg-red-100 text-red-700 border border-red-300' : '';

  const Icon = isModel ? BotIcon : UserIcon;
  const iconContainerClasses = isModel ? 'mr-3' : 'ml-3 order-2';
  const iconClasses = isModel ? 'text-slate-500' : 'text-blue-500';

  return (
    <div className={`flex items-end gap-2 ${containerClasses}`}>
      {isModel && (
        <div className="flex-shrink-0">
          <div className={`w-8 h-8 rounded-full flex items-center justify-center bg-slate-200 ${iconContainerClasses}`}>
            <Icon className={`w-5 h-5 ${iconClasses}`} />
          </div>
        </div>
      )}
      <div
        className={`px-4 py-3 rounded-2xl max-w-lg lg:max-w-xl shadow-sm ${bubbleClasses} ${errorClasses}`}
      >
        <p className="text-sm whitespace-pre-wrap">{message.parts[0].text}</p>
      </div>
      {!isModel && (
        <div className="flex-shrink-0">
          <div className={`w-8 h-8 rounded-full flex items-center justify-center bg-blue-100 ${iconContainerClasses}`}>
            <Icon className={`w-5 h-5 ${iconClasses}`} />
          </div>
        </div>
      )}
    </div>
  );
}
