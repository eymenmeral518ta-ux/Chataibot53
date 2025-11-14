
import React, { useState } from 'react';
import { Message, MessageRole, User } from '../types';
import UserIcon from './UserIcon';
import Logo from './Logo';

interface MessageDisplayProps {
  messages: Message[];
  currentUser: User | null;
}

const ShareButton: React.FC<{ text: string }> = ({ text }) => {
    const [copied, setCopied] = useState(false);

    const handleCopy = () => {
        if (!text) return;
        navigator.clipboard.writeText(text)
            .then(() => {
                setCopied(true);
                setTimeout(() => setCopied(false), 2000);
            })
            .catch(err => {
                console.error('Failed to copy text: ', err);
            });
    };

    if (copied) {
        return (
            <div className="w-12 h-10 flex items-center justify-center" role="status" aria-live="polite">
                <span className="text-xs text-green-400">Copied</span>
            </div>
        );
    }

    return (
        <button
            onClick={handleCopy}
            className="w-10 h-10 flex items-center justify-center rounded-full text-slate-500 hover:text-cyan-300 hover:bg-slate-700/50 opacity-0 group-hover:opacity-100 focus:opacity-100 transition-all duration-300"
            aria-label="Copy message to clipboard"
        >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
            </svg>
        </button>
    );
};


const MessageDisplay: React.FC<MessageDisplayProps> = ({ messages, currentUser }) => {
  return (
    <div className="space-y-6">
      {messages.map((msg, index) => {
        const isUser = msg.role === MessageRole.USER;
        
        const messageBubble = (
            <div className={`max-w-md lg:max-w-lg px-5 py-3 rounded-2xl ${isUser ? 'bg-indigo-500/40 rounded-br-none' : 'bg-cyan-500/20 rounded-bl-none'} border border-white/10 shadow-lg`}>
              {msg.imageUrl ? (
                <img src={msg.imageUrl} alt="Generated content" className="rounded-lg max-w-full h-auto" />
              ) : (
                <p className={`text-sm md:text-base leading-relaxed whitespace-pre-wrap ${isUser ? 'text-indigo-200' : 'text-cyan-200'}`}>
                  {msg.text}
                </p>
              )}
            </div>
        );

        return (
          <div key={index} className={`group flex items-center gap-3 ${isUser ? 'justify-end' : 'justify-start'}`}>
            {isUser ? (
                <>
                    {msg.text && <ShareButton text={msg.text} />}
                    {messageBubble}
                    <div className="w-10 h-10 flex-shrink-0 self-start">
                        <UserIcon imageUrl={currentUser?.imageUrl} />
                    </div>
                </>
            ) : (
                <>
                    <div className="w-10 h-10 flex-shrink-0 self-start">
                        <Logo />
                    </div>
                    {messageBubble}
                    {msg.text && <ShareButton text={msg.text} />}
                </>
            )}
          </div>
        );
      })}
    </div>
  );
};

export default MessageDisplay;
