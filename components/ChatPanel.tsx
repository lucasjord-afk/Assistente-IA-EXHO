
import React, { useState, useRef, useEffect, useCallback } from 'react';
import { useGeminiChat } from '../hooks/useGeminiChat.ts';
import type { ChatMessage } from '../types.ts';
import { Message } from './Message.tsx';
import { SendIcon, LoadingIcon, ClockIcon } from './icons.tsx';

interface ChatPanelProps {
  systemInstruction: string;
  apiKey: string;
}

export function ChatPanel({ systemInstruction, apiKey }: ChatPanelProps) {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState('');
  const { sendMessage, loading, error } = useGeminiChat(systemInstruction, apiKey);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inactivityTimerRef = useRef<number | null>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(scrollToBottom, [messages, loading]);

  const handleReactivation = useCallback(async () => {
    if (loading || messages.length === 0 || messages[messages.length - 1].role === 'model') {
      return;
    }

    const reactivationPrompt = "[SISTEMA]: O cliente parou de responder por um tempo. Envie uma mensagem de reativação amigável para reengajar a conversa, seguindo a diretriz 7 do seu prompt de sistema.";

    const stream = sendMessage(reactivationPrompt, messages);
    let modelMessage: ChatMessage = { role: 'model', parts: [{ text: '' }] };
    setMessages(prev => [...prev, modelMessage]);

    try {
      for await (const chunk of stream) {
        const chunkText = chunk.text;
        modelMessage = {
          ...modelMessage,
          parts: [{ text: modelMessage.parts[0].text + chunkText }],
        };
        setMessages(prev => {
          const newMessages = [...prev];
          newMessages[newMessages.length - 1] = modelMessage;
          return newMessages;
        });
      }
    } catch (e) {
      console.error(e);
      const errorMessage: ChatMessage = {
        role: 'model',
        parts: [{ text: 'Desculpe, ocorreu um erro ao tentar reativar a conversa.' }],
        isError: true,
      };
      setMessages(prev => {
        const newMessages = [...prev];
        newMessages[newMessages.length - 1] = errorMessage;
        return newMessages;
      });
    }
  }, [loading, messages, sendMessage]);

  const resetInactivityTimer = useCallback(() => {
    if (inactivityTimerRef.current) {
      clearTimeout(inactivityTimerRef.current);
    }
    // Only set a new timer if the chat is active, not loading, and the last message was from the user.
    if (!loading && messages.length > 0 && messages[messages.length - 1].role === 'user') {
      inactivityTimerRef.current = window.setTimeout(() => {
        handleReactivation();
      }, 20000); // 20 seconds to simulate 24 hours
    }
  }, [handleReactivation, loading, messages]);

  // This effect manages the timer based on message history
  useEffect(() => {
    resetInactivityTimer();
    return () => {
      if (inactivityTimerRef.current) {
        clearTimeout(inactivityTimerRef.current);
      }
    };
  }, [messages, resetInactivityTimer]);

  const handleSend = async () => {
    if (input.trim() === '' || loading) return;

    // Clear any existing timer when the user sends a message
    if (inactivityTimerRef.current) {
      clearTimeout(inactivityTimerRef.current);
    }

    const userMessage: ChatMessage = { role: 'user', parts: [{ text: input }] };
    setMessages(prev => [...prev, userMessage]);
    setInput('');

    const stream = sendMessage(input, messages);
    let modelMessage: ChatMessage = { role: 'model', parts: [{ text: '' }] };
    setMessages(prev => [...prev, modelMessage]);

    try {
      for await (const chunk of stream) {
        const chunkText = chunk.text;
        modelMessage = {
          ...modelMessage,
          parts: [{ text: modelMessage.parts[0].text + chunkText }],
        };
        setMessages(prev => {
          const newMessages = [...prev];
          newMessages[newMessages.length - 1] = modelMessage;
          return newMessages;
        });
      }
    } catch (e) {
      console.error(e);
      const errorMessage: ChatMessage = {
        role: 'model',
        parts: [{ text: 'Desculpe, ocorreu um erro ao processar sua solicitação. Verifique o console para mais detalhes.' }],
        isError: true,
      };
      setMessages(prev => {
        const newMessages = [...prev];
        newMessages[newMessages.length - 1] = errorMessage;
        return newMessages;
      });
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      handleSend();
    }
  };

  return (
    <div className="flex-grow flex flex-col bg-white md:w-1/2 lg:w-3/5 border-l border-slate-200">
      <div className="p-4 border-b border-slate-200">
        <h2 className="text-lg font-semibold">Simulação de Chat</h2>
        <p className="text-sm text-slate-500">Teste o comportamento do seu assistente de IA aqui.</p>
      </div>
      <div className="bg-blue-50 border-b border-blue-200 p-3">
        <div className="flex items-center space-x-3">
          <ClockIcon className="w-6 h-6 text-blue-600 flex-shrink-0" />
          <p className="text-xs text-blue-800">
            <strong>Simulação de Reativação:</strong> Se você não responder por 20 segundos após sua última mensagem, a IA tentará reativar a conversa, simulando um follow-up de 24 horas.
          </p>
        </div>
      </div>
      <div className="flex-grow p-4 overflow-y-auto">
        <div className="space-y-4">
          <Message message={{ role: 'model', parts: [{ text: 'Olá! Meu nome é Heloísa, e sou sua consultora virtual na Exho Imóveis Goiania. Como posso ajudar você hoje? 😊' }] }} />
          {messages.map((msg, index) => (
            <Message key={index} message={msg} />
          ))}
          {loading && (
            <div className="flex justify-start">
              <div className="flex items-center space-x-2 bg-slate-200 rounded-lg rounded-bl-none px-4 py-2 max-w-lg">
                <LoadingIcon className="w-5 h-5 text-slate-500" />
                <span className="text-slate-600 text-sm">Digitando...</span>
              </div>
            </div>
          )}
          {error && !loading && (
             <Message message={{ role: 'model', parts: [{ text: `Erro: ${error}` }], isError: true }} />
          )}
        </div>
        <div ref={messagesEndRef} />
      </div>
      <div className="p-4 bg-slate-50 border-t border-slate-200">
        <div className="relative">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyPress={handleKeyPress}
            placeholder={!apiKey ? "Insira sua chave de API para começar..." : "Digite sua mensagem..."}
            className="w-full pl-4 pr-12 py-3 border border-slate-300 rounded-full focus:outline-none focus:ring-2 focus:ring-blue-500 transition-shadow"
            disabled={loading || !apiKey}
            aria-label="Campo de mensagem"
          />
          <button
            onClick={handleSend}
            disabled={loading || !input.trim() || !apiKey}
            className="absolute right-2 top-1/2 -translate-y-1/2 bg-blue-600 text-white p-2.5 rounded-full hover:bg-blue-700 disabled:bg-blue-300 disabled:cursor-not-allowed transition-colors"
            aria-label="Enviar mensagem"
          >
            <SendIcon className="w-5 h-5" />
          </button>
        </div>
      </div>
    </div>
  );
}
