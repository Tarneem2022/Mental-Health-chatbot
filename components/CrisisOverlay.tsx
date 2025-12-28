
import React from 'react';

interface CrisisOverlayProps {
  onShowResources: () => void;
  onExitSession: () => void;
}

const CrisisOverlay: React.FC<CrisisOverlayProps> = ({ onShowResources, onExitSession }) => {
  return (
    <div className="absolute inset-0 bg-red-600/95 z-50 flex flex-col items-center justify-center p-8 text-white text-center animate-in fade-in zoom-in duration-300">
      <div className="w-20 h-20 bg-white/20 rounded-full flex items-center justify-center mb-6 animate-pulse">
        <i className="fas fa-triangle-exclamation text-white text-4xl"></i>
      </div>
      <h2 className="text-3xl font-bold mb-4">We're Concerned About You</h2>
      <p className="text-lg mb-8 opacity-90 leading-relaxed">
        Our system has detected signals that suggest you might be in immediate distress. 
        Anees is an AI tool and not equipped for emergencies. Please reach out to professional services in Jordan right now.
      </p>
      
      <div className="space-y-4 w-full max-w-sm">
        <a 
          href="tel:911"
          className="w-full py-4 bg-white text-red-600 font-bold rounded-2xl shadow-xl flex items-center justify-center space-x-2 active:scale-[0.98] transition-transform"
        >
          <i className="fas fa-phone-alt"></i>
          <span>Call 911 (Emergency Jordan)</span>
        </a>
        
        <button 
          onClick={onShowResources}
          className="w-full py-4 bg-red-500 text-white font-semibold rounded-2xl border border-white/30 hover:bg-red-700 transition-colors flex items-center justify-center space-x-2"
        >
          <i className="fas fa-list-ul"></i>
          <span>View Local Resources</span>
        </button>

        <button 
          onClick={onExitSession}
          className="w-full py-3 text-white/70 hover:text-white text-sm font-medium transition-colors mt-4 underline underline-offset-4"
        >
          Close App & Clear Data
        </button>
      </div>
      
      <p className="mt-8 text-xs opacity-70">
        Your safety is the priority. Please do not ignore these feelings. Reach out to a friend, family member, or professional.
      </p>
    </div>
  );
};

export default CrisisOverlay;
