
import { useState, useMemo, useCallback } from 'react';
import { GoogleGenAI, Chat, GenerateContentResponse } from '@google/genai';
import type { ChatMessage } from '../types.ts';

export function useGeminiChat(systemInstruction: string, apiKey: string) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const ai = useMemo(() => {
    if (!apiKey) {
      return null; // Don't initialize if no API key is provided
    }
    try {
      // When a new valid key is provided, clear old errors.
      setError(null);
      return new GoogleGenAI({ apiKey, vertexai: true });
    } catch (e) {
      console.error("Error initializing GoogleGenAI:", e);
      setError("Chave de API inválida. Verifique o formato e tente novamente.");
      return null;
    }
  }, [apiKey]);

  const sendMessage = useCallback(async (message: string, history: ChatMessage[]): Promise<AsyncGenerator<GenerateContentResponse>> => {
    if (!ai) {
      setError("Por favor, insira sua chave de API do Gemini no painel de configuração para começar.");
      setLoading(false);
      // Throw an error to be caught by the component's try/catch block
      throw new Error("API key not provided or invalid.");
    }
    
    setLoading(true);
    setError(null);

    try {
      const chat: Chat = ai.chats.create({
        model: 'gemini-2.5-flash',
        config: {
          systemInstruction: systemInstruction,
        },
        history: history,
      });

      const stream = await chat.sendMessageStream({ message });
      
      // A wrapper generator to handle the loading state
      const streamWithLoadingHandler = async function* () {
        try {
          for await (const chunk of stream) {
            yield chunk;
          }
        } catch (e) {
          console.error("Error during streaming:", e);
          let errorMessage = "Um erro desconhecido ocorreu durante a resposta.";
          if (e instanceof Error) {
            // Check for common API errors
            if (e.message.includes('API key not valid')) {
              errorMessage = "Sua chave de API não é válida. Verifique e tente novamente.";
            } else {
              errorMessage = e.message;
            }
          }
          setError(errorMessage);
          throw e; // re-throw to be caught by the component
        } finally {
          setLoading(false);
        }
      };

      return streamWithLoadingHandler();

    } catch (e) {
      console.error("Error sending message:", e);
      const errorMessage = e instanceof Error ? e.message : "Falha ao enviar mensagem.";
      setError(errorMessage);
      setLoading(false);
      throw new Error(errorMessage);
    }
  }, [ai, systemInstruction]);

  return { sendMessage, loading, error };
}
