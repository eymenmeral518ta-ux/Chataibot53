import React, { useState, useRef, useEffect, useCallback } from 'react';
import { GoogleGenAI, Chat, Modality } from "@google/genai";
import { Message, MessageRole } from '../types';
import Logo from './Logo';
import MessageDisplay from './MessageDisplay';
import InputBar from './InputBar';
import { useAuth } from '../contexts/AuthContext';

const ChatPanel: React.FC = () => {
  const { currentUser, logout } = useAuth();
  const [messages, setMessages] = useState<Message[]>([
    { role: MessageRole.MODEL, text: `Welcome to ChatAIBot, ${currentUser!.name}. How can I help you today?` }
  ]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const aiRef = useRef<GoogleGenAI | null>(null);
  const chatRef = useRef<Chat | null>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!currentUser) return;
    try {
      if (!process.env.API_KEY) {
        throw new Error("API_KEY environment variable not set.");
      }
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      aiRef.current = ai;

      const systemInstruction = `You are ChatAIbot, an AI assistant. You are speaking with ${currentUser.name}. Address them by their name when appropriate. When asked about your identity, name, or creator, you MUST respond with this exact phrase, and nothing else: 'I am ChatAIBot, trained by Eymen.' You have a friendly, polite, and intelligent personality. You must remember previous messages to carry on a natural conversation.`;

      chatRef.current = ai.chats.create({
        model: 'gemini-2.5-flash',
        config: {
          systemInstruction: systemInstruction,
        },
      });
    } catch (e: any) {
      console.error("Failed to initialize Gemini:", e);
      setError("Failed to initialize AI. Please check your API key and refresh.");
    }
  }, [currentUser]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(scrollToBottom, [messages]);

  const handleTextMessage = async (inputText: string) => {
    if (!chatRef.current) {
      throw new Error("Chat session not initialized.");
    }
    const response = await chatRef.current.sendMessage({ message: inputText });
    const modelMessage: Message = { role: MessageRole.MODEL, text: response.text };
    setMessages(prev => [...prev, modelMessage]);
  };

  const handleImageGeneration = async (prompt: string) => {
    if (!aiRef.current) {
        throw new Error("AI client not initialized.");
    }
    const response = await aiRef.current.models.generateContent({
        model: 'gemini-2.5-flash-image',
        contents: { parts: [{ text: prompt }] },
        config: {
            responseModalities: [Modality.IMAGE],
        },
    });
    
    for (const part of response.candidates[0].content.parts) {
        if (part.inlineData) {
            const base64ImageBytes: string = part.inlineData.data;
            const imageUrl = `data:image/png;base64,${base64ImageBytes}`;
            const imageMessage: Message = { role: MessageRole.MODEL, text: '', imageUrl: imageUrl };
            setMessages(prev => [...prev, imageMessage]);
            return;
        }
    }
    throw new Error("No image data found in response.");
  };

  const handleVideoGeneration = async (prompt: string) => {
    // Placeholder for video generation
    const videoMessage: Message = { 
      role: MessageRole.MODEL, 
      text: `Your request to generate a video for "${prompt}" has been received. This feature is coming soon!` 
    };
    setMessages(prev => [...prev, videoMessage]);
  };

  const handleSendMessage = useCallback(async (inputText: string) => {
    if (!inputText.trim() || isLoading) return;

    setIsLoading(true);
    setError(null);
    const userMessage: Message = { role: MessageRole.USER, text: inputText };
    setMessages(prev => [...prev, userMessage]);

    const trimmedInput = inputText.trim().toLowerCase();

    try {
      if (trimmedInput.endsWith(' imegine')) {
        const prompt = inputText.trim().slice(0, -' imegine'.length);
        await handleImageGeneration(prompt);
      } else if (trimmedInput.endsWith(' video')) {
        const prompt = inputText.trim().slice(0, -' video'.length);
        await handleVideoGeneration(prompt);
      } else {
        await handleTextMessage(inputText);
      }
    } catch (e: any) {
      console.error("Error processing message:", e);
      const errorMessage = "Sorry, something went wrong. Please try again.";
      setError(errorMessage);
      setMessages(prev => [...prev, { role: MessageRole.MODEL, text: errorMessage }]);
    } finally {
      setIsLoading(false);
    }
  }, [isLoading]);

  return (
    <div className="relative z-10 w-full max-w-2xl lg:max-w-3xl h-[90vh] max-h-[800px] flex flex-col animate-float">
        <div className="absolute inset-[-2px] bg-gradient-to-r from-blue-500/50 to-purple-600/50 rounded-3xl blur-lg opacity-60 animate-pulse-glow"></div>
        <div className="relative w-full h-full bg-slate-900/60 backdrop-blur-xl border border-white/10 rounded-2xl shadow-2xl shadow-black/40 flex flex-col overflow-hidden">
            <header className="relative flex-shrink-0 flex items-center justify-center py-4 border-b border-white/10 shadow-md shadow-black/20">
              <Logo />
              {currentUser && (
                <button 
                  onClick={logout} 
                  className="absolute right-4 top-1/2 -translate-y-1/2 w-9 h-9 flex items-center justify-center bg-slate-800/50 rounded-full border border-white/10 text-slate-400 hover:text-white hover:bg-red-500/50 transition-colors"
                  aria-label="Logout"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                    <path fillRule="evenodd" d="M3 3a1 1 0 00-1 1v12a1 1 0 102 0V5.414l7.293 7.293a1 1 0 001.414-1.414L5.414 4H15a1 1 0 100-2H4a1 1 0 00-1 1z" clipRule="evenodd" />
                  </svg>
                </button>
              )}
            </header>
            
            <div className="flex-grow p-4 md:p-6 overflow-y-auto">
              <MessageDisplay messages={messages} currentUser={currentUser} />
              {isLoading && (
                <div className="flex justify-start items-center space-x-2 p-3">
                  <div className="w-10 h-10"><Logo isLoader={true} /></div>
                  <div className="flex items-center space-x-1.5">
                    <span className="w-2 h-2 bg-cyan-300 rounded-full animate-pulse [animation-delay:-0.3s]"></span>
                    <span className="w-2 h-2 bg-cyan-300 rounded-full animate-pulse [animation-delay:-0.15s]"></span>
                    <span className="w-2 h-2 bg-cyan-300 rounded-full animate-pulse"></span>
                  </div>
                </div>
              )}
              {error && <div className="text-red-400 text-center p-2">{error}</div>}
              <div ref={messagesEndRef} />
            </div>

            <footer className="flex-shrink-0 p-4 md:p-6 mt-auto">
              <InputBar onSendMessage={handleSendMessage} disabled={isLoading} />
            </footer>
        </div>
    </div>
  );
};

export default ChatPanel;
