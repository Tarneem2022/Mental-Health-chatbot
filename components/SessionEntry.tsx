
import React, { useState } from 'react';
import { APP_NAME, APP_SLOGAN } from '../constants';

interface SessionEntryProps {
  onStart: (nickname: string) => void;
}

const SessionEntry: React.FC<SessionEntryProps> = ({ onStart }) => {
  const [nickname, setNickname] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = nickname.trim();
    if (!trimmed) {
      setError('Please enter a session nickname.');
      return;
    }
    if (trimmed.length < 2) {
      setError('Nickname too short.');
      return;
    }
    onStart(trimmed);
  };

  return (
    <div className="flex-1 flex flex-col items-center justify-center p-8 space-y-8 animate-in fade-in duration-500">
      <div className="text-center space-y-2">
        <div className="w-20 h-20 bg-teal-500 rounded-3xl flex items-center justify-center mx-auto shadow-lg mb-4">
          <i className="fas fa-shield-heart text-white text-4xl"></i>
        </div>
        <h1 className="text-3xl font-bold text-slate-800 tracking-tight">{APP_NAME}</h1>
        <p className="text-slate-500 italic text-sm">{APP_SLOGAN}</p>
      </div>

      <div className="w-full space-y-6">
        <div className="bg-teal-50 border border-teal-100 p-4 rounded-xl text-sm text-teal-800">
          <p className="font-semibold mb-1 flex items-center">
            <i className="fas fa-info-circle mr-2"></i>Fully Anonymous
          </p>
          <p className="opacity-80">No account or real name required. Your data is temporary and deleted after the session.</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Session Nickname</label>
            <input
              type="text"
              value={nickname}
              onChange={(e) => {
                setNickname(e.target.value);
                setError('');
              }}
              placeholder="e.g., CalmCloud"
              className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-teal-500 focus:border-transparent outline-none transition-all"
            />
            {error && <p className="mt-1 text-xs text-red-500 font-medium">{error}</p>}
          </div>
          <button
            type="submit"
            className="w-full py-3 bg-teal-500 hover:bg-teal-600 text-white font-semibold rounded-xl transition-colors shadow-md active:scale-[0.98]"
          >
            Enter Safe Space
          </button>
        </form>
      </div>

      <div className="text-center">
        <p className="text-[10px] text-slate-400 uppercase tracking-widest">YOUR MENTAL HEALTH SUPPORT</p>
      </div>
    </div>
  );
};

export default SessionEntry;
