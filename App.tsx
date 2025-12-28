
import React, { useState, useEffect } from 'react';
import SessionEntry from './components/SessionEntry';
import ChatInterface from './components/ChatInterface';
import { ChatSession, RiskLevel } from './types';

const App: React.FC = () => {
  const [session, setSession] = useState<ChatSession | null>(null);

  const handleStartSession = (nickname: string) => {
    const newSession: ChatSession = {
      sessionId: Math.random().toString(36).substring(7),
      nickname: nickname,
      messages: [
        {
          id: 'welcome',
          sender: 'bot',
          text: `Hello ${nickname}. I'm Anees. I'm here to listen and provide support. How are you feeling today?`,
          timestamp: Date.now()
        }
      ],
      riskLevel: RiskLevel.LOW,
      isEscalated: false
    };
    setSession(newSession);
  };

  const handleEndSession = () => {
    // Clear state for anonymity
    setSession(null);
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-4 md:p-8 bg-slate-50">
      <div className="w-full max-w-lg bg-white rounded-2xl shadow-xl overflow-hidden border border-slate-200 h-[90vh] flex flex-col relative">
        {!session ? (
          <SessionEntry onStart={handleStartSession} />
        ) : (
          <ChatInterface 
            session={session} 
            onEnd={handleEndSession} 
            setSession={setSession}
          />
        )}
      </div>
      
      {/* Footer / Legal info always present */}
      <footer className="mt-4 text-center text-xs text-slate-400 max-w-lg px-4">
        <p>Anees is an AI support tool, not a replacement for professional therapy. If you are in immediate danger, please call emergency services.</p>
        <p className="mt-1">Jordan Personal Data Protection Law No. 24 of 2023 Compliant.</p>
      </footer>
    </div>
  );
};

export default App;
