
import React from 'react';
import { EMERGENCY_HOTLINES } from '../constants';

interface HotlineListProps {
  onClose: () => void;
}

const HotlineList: React.FC<HotlineListProps> = ({ onClose }) => {
  return (
    <div className="absolute inset-0 bg-black/40 z-40 backdrop-blur-sm animate-in fade-in duration-300">
      <div className="absolute bottom-0 left-0 right-0 bg-white rounded-t-3xl p-6 shadow-2xl animate-in slide-in-from-bottom duration-300 flex flex-col max-h-[80%]">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-xl font-bold text-slate-800">Emergency Resources</h3>
          <button 
            onClick={onClose}
            className="w-8 h-8 flex items-center justify-center bg-slate-100 rounded-full text-slate-500"
          >
            <i className="fas fa-times"></i>
          </button>
        </div>

        <div className="flex-1 overflow-y-auto space-y-4 custom-scrollbar pr-2 pb-4">
          <div className="bg-red-50 p-4 rounded-xl border border-red-100 mb-4">
            <p className="text-sm text-red-700 leading-relaxed">
              <strong>Immediate Help:</strong> These services are free, confidential, and available 24/7. 
              If you or someone else is in immediate danger, call local emergency services (911 or equivalent) right away.
            </p>
          </div>

          {EMERGENCY_HOTLINES.map((hotline, idx) => (
            <div 
              key={idx}
              className="p-4 bg-slate-50 border border-slate-200 rounded-2xl hover:border-teal-300 transition-colors group"
            >
              <div className="flex items-start justify-between">
                <div>
                  <span className="text-[10px] font-bold text-teal-600 bg-teal-50 px-2 py-0.5 rounded uppercase mb-1 inline-block tracking-wider">
                    {hotline.region}
                  </span>
                  <h4 className="font-bold text-slate-800">{hotline.name}</h4>
                  <p className="text-xs text-slate-500 mt-1">{hotline.description}</p>
                </div>
                <a 
                  href={`tel:${hotline.number.replace(/\D/g,'')}`}
                  className="w-10 h-10 flex items-center justify-center bg-white border border-slate-200 text-teal-500 rounded-full shadow-sm group-hover:bg-teal-500 group-hover:text-white transition-all"
                >
                  <i className="fas fa-phone"></i>
                </a>
              </div>
              <div className="mt-2 flex items-center text-sm font-semibold text-slate-800">
                <i className="fas fa-phone-flip text-xs mr-2 opacity-30"></i>
                {hotline.number}
              </div>
            </div>
          ))}
        </div>

        <button 
          onClick={onClose}
          className="mt-4 w-full py-3 bg-slate-800 text-white font-semibold rounded-xl"
        >
          Return to Chat
        </button>
      </div>
    </div>
  );
};

export default HotlineList;
