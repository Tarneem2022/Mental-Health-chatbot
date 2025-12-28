
import React, { useState, useRef, useEffect } from 'react';
import { ChatSession, Message, RiskLevel } from '../types';
import { getBotResponse } from '../services/geminiService';
import CrisisOverlay from './CrisisOverlay';
import HotlineList from './HotlineList';

interface ChatInterfaceProps {
  session: ChatSession;
  onEnd: () => void;
  setSession: React.Dispatch<React.SetStateAction<ChatSession | null>>;
}

const ChatInterface: React.FC<ChatInterfaceProps> = ({ session, onEnd, setSession }) => {
  const [inputText, setInputText] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [showHotlines, setShowHotlines] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [session.messages]);

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputText.trim() || isLoading || session.isEscalated) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      sender: 'user',
      text: inputText,
      timestamp: Date.now()
    };

    const updatedMessages = [...session.messages, userMessage];
    setSession(prev => prev ? { ...prev, messages: updatedMessages } : null);
    setInputText('');
    setIsLoading(true);

    try {
      const response = await getBotResponse(session.messages, userMessage.text);
      
      const botMessage: Message = {
        id: (Date.now() + 1).toString(),
        sender: 'bot',
        text: response.content,
        timestamp: Date.now()
      };

      setSession(prev => {
        if (!prev) return null;
        return {
          ...prev,
          messages: [...prev.messages, botMessage],
          riskLevel: response.riskLevel,
          isEscalated: response.riskLevel === RiskLevel.HIGH
        };
      });
    } catch (err) {
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex-1 flex flex-col bg-white overflow-hidden relative">
      {/* Header */}
      <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between bg-white z-10">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 bg-teal-100 rounded-full flex items-center justify-center text-teal-600">
            <i className="fas fa-heart-pulse"></i>
          </div>
          <div>
            <h2 className="font-bold text-slate-800 leading-none">Anees Support</h2>
            <span className="text-[10px] text-teal-500 font-bold flex items-center mt-1 uppercase tracking-tight">
              <span className="w-1.5 h-1.5 bg-teal-500 rounded-full animate-pulse mr-1.5"></span>
              Secure Session
            </span>
          </div>
        </div>
        <div className="flex items-center space-x-2">
           <button 
            onClick={() => setShowHotlines(!showHotlines)}
            className="p-2 text-slate-400 hover:text-teal-500 transition-colors"
            title="Emergency Resources"
          >
            <i className="fas fa-phone-alt"></i>
          </button>
          <button 
            onClick={onEnd}
            className="px-3 py-1 text-xs font-semibold text-red-500 bg-red-50 rounded-lg hover:bg-red-100 transition-colors"
          >
            End Session
          </button>
        </div>
      </div>

      {/* Messages */}
      <div 
        ref={scrollRef}
        className="flex-1 overflow-y-auto p-6 space-y-6 bg-[#f8fafc] custom-scrollbar"
      >
        {session.messages.map((msg) => (
          <div 
            key={msg.id}
            className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
          >
            <div className={`max-w-[85%] rounded-2xl px-4 py-3 shadow-sm ${
              msg.sender === 'user' 
              ? 'bg-teal-500 text-white rounded-tr-none' 
              : 'bg-white border border-slate-100 text-slate-800 rounded-tl-none'
            }`}>
              <p className="text-sm leading-relaxed whitespace-pre-wrap">{msg.text}</p>
              <span className={`text-[10px] mt-1 block ${
                msg.sender === 'user' ? 'text-teal-100 text-right' : 'text-slate-400'
              }`}>
                {new Date(msg.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
              </span>
            </div>
          </div>
        ))}
        {isLoading && (
          <div className="flex justify-start">
            <div className="bg-white border border-slate-100 rounded-2xl px-4 py-3 rounded-tl-none flex space-x-1">
              <div className="w-1.5 h-1.5 bg-slate-300 rounded-full animate-bounce"></div>
              <div className="w-1.5 h-1.5 bg-slate-300 rounded-full animate-bounce [animation-delay:0.2s]"></div>
              <div className="w-1.5 h-1.5 bg-slate-300 rounded-full animate-bounce [animation-delay:0.4s]"></div>
            </div>
          </div>
        )}
      </div>

      {/* Input */}
      <div className="p-4 bg-white border-t border-slate-100">
        {session.isEscalated ? (
          <div className="bg-red-50 border border-red-100 p-4 rounded-xl text-center">
            <p className="text-red-700 font-semibold mb-2 text-sm uppercase">Crisis Protocol Active</p>
            <p className="text-xs text-red-600 mb-3">Your safety is our only priority now. Please use the resources provided.</p>
            <button 
              onClick={() => setShowHotlines(true)}
              className="w-full py-2 bg-red-600 text-white rounded-lg text-sm font-bold shadow-lg"
            >
              View Jordan Emergency Numbers
            </button>
          </div>
        ) : (
          <form onSubmit={handleSendMessage} className="flex items-center space-x-2">
            <input
              type="text"
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              placeholder="Tell Anees what's on your mind..."
              className="flex-1 bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm focus:ring-2 focus:ring-teal-500 outline-none transition-all"
              disabled={isLoading}
            />
            <button
              type="submit"
              disabled={!inputText.trim() || isLoading}
              className={`w-12 h-12 flex items-center justify-center rounded-xl text-white transition-all shadow-md active:scale-95 ${
                inputText.trim() && !isLoading ? 'bg-teal-500' : 'bg-slate-300 cursor-not-allowed'
              }`}
            >
              <i className="fas fa-paper-plane"></i>
            </button>
          </form>
        )}
      </div>

      {/* Crisis Overlay */}
      {session.isEscalated && (
        <CrisisOverlay 
          onShowResources={() => setShowHotlines(true)} 
          onExitSession={onEnd}
        />
      )}

      {/* Side drawer for hotlines */}
      {showHotlines && <HotlineList onClose={() => setShowHotlines(false)} />}
    </div>
  );
};

export default ChatInterface;
