'use client';

import { useState, useEffect, useRef } from 'react';
import { chatService } from '@/services/chat';
import { ChatMessage as ChatMessageType } from '@/types';
import ChatMessage from '@/components/ChatMessage';
import LoadingSpinner from '@/components/LoadingSpinner';
import Sidebar from '@/components/Sidebar';

export default function TalkToAIPage() {
  const [messages, setMessages] = useState<ChatMessageType[]>([]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const endOfMessagesRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    chatService.getHistory().then(setMessages);
  }, []);

  useEffect(() => {
    endOfMessagesRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim()) return;
    
    const userMsg: ChatMessageType = {
      id: Date.now().toString(),
      role: 'user',
      content: input,
      timestamp: new Date().toISOString()
    };

    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setIsLoading(true);

    const aiMsg = await chatService.sendMessage(userMsg.content);
    setMessages(prev => [...prev, aiMsg]);
    setIsLoading(false);
  };

  return (
    <div className="flex flex-col h-[calc(100vh-64px-64px)] md:h-[calc(100vh-64px)] max-w-4xl mx-auto px-container-margin py-4">
      <div className="flex items-center gap-3 mb-4 bg-surface-container-low p-4 rounded-2xl border border-outline-variant">
        <div className="w-12 h-12 bg-primary-fixed rounded-full flex items-center justify-center">
          <span className="material-symbols-outlined text-on-primary-fixed-variant">smart_toy</span>
        </div>
        <div>
          <h1 className="font-headline-md text-headline-md">ArthSaathi AI</h1>
          <p className="font-body-md text-on-surface-variant">Your voice-enabled assistant</p>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto custom-scrollbar pr-2 pb-4">
        {messages.map(msg => (
          <ChatMessage key={msg.id} message={msg} />
        ))}
        {isLoading && <LoadingSpinner />}
        <div ref={endOfMessagesRef} />
      </div>

      <div className="flex gap-2 items-center bg-surface-container-highest p-2 rounded-full mb-16 md:mb-0">
        <button className="w-10 h-10 rounded-full flex items-center justify-center text-on-surface-variant hover:bg-surface-variant">
          <span className="material-symbols-outlined">mic</span>
        </button>
        <input 
          type="text" 
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && handleSend()}
          className="flex-1 bg-transparent border-none focus:ring-0 text-on-surface placeholder:text-on-surface-variant"
          placeholder="Apna sawal puchein..."
        />
        <button 
          onClick={handleSend}
          className="w-10 h-10 rounded-full bg-primary flex items-center justify-center text-on-primary active:scale-95 transition-transform"
        >
          <span className="material-symbols-outlined">send</span>
        </button>
      </div>
      <Sidebar />
    </div>
  );
}
