import React, { useState } from 'react';

interface CoffeeMachineProps {
  onBrew: () => void;
  disabled: boolean;
}

const CoffeeMachine: React.FC<CoffeeMachineProps> = ({ onBrew, disabled }) => {
  const [isBrewing, setIsBrewing] = useState(false);

  const handleClick = () => {
    if (disabled || isBrewing) return;
    
    setIsBrewing(true);
    
    // Simulate brewing time
    setTimeout(() => {
      onBrew();
      setIsBrewing(false);
    }, 2000);
  };

  return (
    <div className="relative flex flex-col items-center">
      {/* Tooltip for Limit */}
      {disabled && (
        <div className="absolute -top-12 bg-gray-800 text-white text-xs py-1 px-3 rounded shadow-lg opacity-80 mb-2">
          明日再来 (Daily limit reached)
        </div>
      )}

      <div 
        className={`relative cursor-pointer transition-transform ${isBrewing ? 'scale-[1.02]' : 'hover:scale-105 active:scale-95'} ${disabled ? 'opacity-70 grayscale cursor-not-allowed' : ''}`}
        onClick={handleClick}
      >
        {/* Steam Animation */}
        {isBrewing && (
          <div className="absolute top-[-30px] left-1/2 transform -translate-x-1/2 flex gap-2">
            <div className="w-2 h-2 bg-white rounded-full animate-steam opacity-0"></div>
            <div className="w-2 h-2 bg-white rounded-full animate-steam delay-150 opacity-0" style={{ animationDelay: '0.3s' }}></div>
            <div className="w-2 h-2 bg-white rounded-full animate-steam delay-300 opacity-0" style={{ animationDelay: '0.6s' }}></div>
          </div>
        )}

        <svg width="240" height="300" viewBox="0 0 240 300" fill="none" xmlns="http://www.w3.org/2000/svg">
          {/* Base */}
          <path d="M20 280 H220 C225 280 230 285 230 290 V300 H10 V290 C10 285 15 280 20 280 Z" fill="#1e3932" />
          
          {/* Main Body */}
          <rect x="30" y="40" width="180" height="240" rx="10" fill="#00704A" />
          <rect x="40" y="50" width="160" height="220" rx="5" fill="#006241" /> {/* Shadow/Depth */}
          
          {/* Top Header */}
          <path d="M20 20 H220 V40 H20 V20 Z" fill="#d4e9e2" />
          
          {/* Control Panel */}
          <rect x="50" y="60" width="140" height="40" rx="4" fill="#1e3932" />
          <circle cx="70" cy="80" r="5" fill={isBrewing ? "#cba258" : "#555"} className={isBrewing ? "animate-pulse" : ""} />
          <circle cx="90" cy="80" r="5" fill="#555" />
          <circle cx="110" cy="80" r="5" fill="#555" />
          
          {/* Spout Area */}
          <rect x="80" y="110" width="80" height="100" fill="#f2f0eb" rx="2" />
          <path d="M110 110 V130" stroke="#888" strokeWidth="6" strokeLinecap="round" />
          
          {/* Coffee Stream */}
          {isBrewing && (
            <path d="M110 130 V200" stroke="#3e2723" strokeWidth="4" className="animate-fade-in" />
          )}

          {/* Cup */}
          <g transform="translate(90, 200)">
            <path d="M0 0 H40 L35 40 C35 45 30 50 20 50 C10 50 5 45 5 40 L0 0 Z" fill="#fff" stroke="#ddd" />
            <path d="M40 10 H45 C48 10 50 15 48 25 C46 30 40 30 38 28" stroke="#fff" strokeWidth="3" fill="none" />
            
            {/* Coffee in cup */}
            <path d="M5 5 H35" stroke="#3e2723" strokeWidth={isBrewing ? "4" : "0"} className="transition-all duration-1000" />
            
            {/* Logo on cup (mini Starbucks-ish dot) */}
            <circle cx="20" cy="25" r="5" fill="#00704A" />
          </g>

          {/* Drip Tray */}
          <rect x="50" y="250" width="140" height="10" rx="2" fill="#aaa" />
          <line x1="60" y1="255" x2="180" y2="255" stroke="#888" strokeWidth="2" strokeDasharray="4 4" />
        </svg>
      </div>

      <div className="mt-4 text-center">
        <button 
          onClick={handleClick}
          disabled={disabled || isBrewing}
          className={`
            px-6 py-2 rounded-full font-bold text-sm tracking-wide shadow-md transition-all
            ${disabled 
              ? 'bg-gray-300 text-gray-500 cursor-not-allowed' 
              : 'bg-starbucks-green text-white hover:bg-starbucks-dark hover:shadow-lg active:transform active:scale-95'
            }
          `}
        >
          {isBrewing ? '制作中 Brewing...' : disabled ? '明日再来 Come back tomorrow' : '获取今日祝福 Get Daily Vibe'}
        </button>
      </div>
    </div>
  );
};

export default CoffeeMachine;
