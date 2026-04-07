
import React, { useState, useRef, useEffect } from 'react';
import { MessageCircle, X, Send, Bot, Loader2 } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { sendMessageToGemini } from '../services/gemini';
import { ChatMessage } from '../types';
import Suckable from './ui/Suckable';

const Chatbot: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    { role: 'model', text: "Hi! I'm Abed AI. Ask me anything about my projects, skills, or background." }
  ]);
  const [inputValue, setInputValue] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isOpen]);

  // Auto-focus input when opened
  useEffect(() => {
    if (isOpen) {
      setTimeout(() => {
        inputRef.current?.focus();
      }, 300);
    }
  }, [isOpen]);

  const handleSend = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!inputValue.trim() || isLoading) return;

    const userMsg = inputValue.trim();
    setInputValue("");
    setMessages(prev => [...prev, { role: 'user', text: userMsg }]);
    setIsLoading(true);

    try {
      const responseText = await sendMessageToGemini(userMsg);
      setMessages(prev => [...prev, { role: 'model', text: responseText }]);
    } catch (error) {
      setMessages(prev => [...prev, { role: 'model', text: "Sorry, I encountered an error connecting to my brain.", isError: true }]);
    } finally {
      setIsLoading(false);
      setTimeout(() => inputRef.current?.focus(), 100);
    }
  };

  return (
    <>
      <Suckable className="fixed bottom-24 md:bottom-6 right-6 z-[60]">
        <motion.button
          className="w-14 h-14 bg-accent text-dark rounded-full flex items-center justify-center hover:bg-white transition-colors shadow-[0_0_20px_rgba(197,148,1,0.4)]"
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          onClick={() => setIsOpen(true)}
          initial={{ opacity: 0, scale: 0 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 1 }}
          aria-label="Toggle chat"
        >
          <MessageCircle size={28} />
        </motion.button>
      </Suckable>

      <AnimatePresence>
        {isOpen && (
          <Suckable className="fixed bottom-20 md:bottom-6 right-4 md:right-6 z-[70]">
            <motion.div
              initial={{ opacity: 0, y: 100, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 100, scale: 0.9 }}
              className="w-[95vw] md:w-[400px] h-[70dvh] md:h-[500px] max-h-[calc(100dvh-2rem)] max-w-[calc(100vw-1rem)] bg-card border border-white/10 rounded-2xl flex flex-col overflow-hidden shadow-2xl"
              role="dialog"
              aria-label="Chatbot Interface"
            >
              <div className="bg-black/90 p-4 flex justify-between items-center border-b border-white/5">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-accent/20 border border-accent/20 flex items-center justify-center text-accent">
                     <Bot size={24} />
                  </div>
                  <div>
                    <h3 className="font-bold text-white">Abed AI</h3>
                    <p className="text-xs text-accent flex items-center gap-1">
                      <span className="w-2 h-2 rounded-full bg-accent"></span>
                      Online
                    </p>
                  </div>
                </div>
                <button onClick={() => setIsOpen(false)} className="text-gray-400 hover:text-white" aria-label="Close chat">
                  <X size={24} />
                </button>
              </div>

              <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-black">
                {messages.map((msg, idx) => (
                  <div key={idx} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                    <div 
                      className={`max-w-[80%] p-3 rounded-2xl text-sm ${
                        msg.role === 'user' 
                          ? 'bg-accent text-dark font-medium rounded-br-none' 
                          : msg.isError 
                              ? 'bg-red-900/20 text-red-200 border border-red-500/30'
                              : 'bg-white/10 text-gray-200 rounded-bl-none border border-white/5'
                      }`}
                    >
                      {msg.text}
                    </div>
                  </div>
                ))}
                {isLoading && (
                   <div className="flex justify-start">
                     <div className="bg-white/5 p-3 rounded-2xl rounded-bl-none border border-white/5">
                       <Loader2 size={20} className="animate-spin text-accent" />
                     </div>
                   </div>
                )}
                <div ref={messagesEndRef} />
              </div>

              <form 
                onSubmit={handleSend}
                className="p-4 bg-dark border-t border-white/10 flex gap-2"
              >
                <input
                  ref={inputRef}
                  type="text"
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  placeholder="Ask me something..."
                  aria-label="Chat input"
                  enterKeyHint="send"
                  className="flex-1 bg-white/5 border border-white/10 rounded-full px-4 py-2 text-white focus:outline-none focus:border-accent text-sm transition-colors"
                />
                <button 
                  type="submit"
                  disabled={isLoading || !inputValue.trim()}
                  aria-label="Send message"
                  className="w-10 h-10 bg-accent rounded-full flex items-center justify-center text-dark disabled:opacity-50 disabled:cursor-not-allowed hover:bg-white transition-colors"
                >
                  <Send size={18} />
                </button>
              </form>
            </motion.div>
          </Suckable>
        )}
      </AnimatePresence>
    </>
  );
};

export default Chatbot;
