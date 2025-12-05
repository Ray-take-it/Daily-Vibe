import React, { useState, useEffect } from 'react';
import { RabbitState } from '../types';

interface LionRabbitProps {
  initialState?: RabbitState;
}

const LionRabbit: React.FC<LionRabbitProps> = ({ initialState = RabbitState.IDLE }) => {
  const [state, setState] = useState<RabbitState>(initialState);
  const [isAnimating, setIsAnimating] = useState(false);

  // Auto-blink or random movement effect
  useEffect(() => {
    const timer = setInterval(() => {
      if (state === RabbitState.IDLE && Math.random() > 0.7) {
        // Randomly blink or ear twitch
        setIsAnimating(true);
        setTimeout(() => setIsAnimating(false), 500);
      }
    }, 3000);
    return () => clearInterval(timer);
  }, [state]);

  const handleClick = () => {
    // Cycle through states or random reaction
    const states = [RabbitState.HAPPY, RabbitState.STRETCH, RabbitState.YAWN, RabbitState.IDLE];
    const nextState = states[Math.floor(Math.random() * states.length)];
    setState(nextState);
    
    // Return to idle after animation
    setTimeout(() => {
      setState(RabbitState.IDLE);
    }, 2000);
  };

  // SVG Parts
  const colorFur = "#E8DCCA";
  const colorMane = "#CBA258"; // Starbucks Accent Goldish
  const colorDetails = "#4A3B2A";

  return (
    <div 
      className="relative w-48 h-48 cursor-pointer transform transition-transform hover:scale-105"
      onClick={handleClick}
      title="点我互动 / Click to interact"
    >
      {/* Speech Bubble / Status Indicator */}
      {state !== RabbitState.IDLE && (
        <div className="absolute -top-8 left-1/2 transform -translate-x-1/2 bg-white px-3 py-1 rounded-full shadow-md text-xs font-bold text-starbucks-green animate-bounce-slight z-10 whitespace-nowrap border border-green-100">
          {state === RabbitState.HAPPY && "Nice vibe! ✨"}
          {state === RabbitState.STRETCH && "Stretch it out~ 🧘"}
          {state === RabbitState.YAWN && "Sleepy... 💤"}
        </div>
      )}

      <svg viewBox="0 0 200 200" className="w-full h-full drop-shadow-xl">
        {/* Shadow */}
        <ellipse cx="100" cy="180" rx="60" ry="10" fill="rgba(0,0,0,0.1)" />

        {/* Group for animation base */}
        <g className={`transition-all duration-500 ease-in-out origin-bottom 
          ${state === RabbitState.STRETCH ? 'translate-y-[-10px] scale-y-110' : ''}
          ${state === RabbitState.HAPPY ? 'translate-y-[-5px]' : ''}
        `}>
          
          {/* Mane (Lion part) */}
          <circle cx="100" cy="100" r="55" fill={colorMane} className={`origin-center ${state === RabbitState.HAPPY ? 'animate-pulse' : ''}`} />
          {/* Detailed Mane spikes */}
          {[...Array(12)].map((_, i) => (
             <circle key={i} cx={100 + 60 * Math.cos(i * 30 * Math.PI/180)} cy={100 + 60 * Math.sin(i * 30 * Math.PI/180)} r="8" fill={colorMane} />
          ))}

          {/* Ears (Rabbit part) */}
          <g className={`origin-[100px_90px] transition-transform duration-500 ${state === RabbitState.YAWN ? 'rotate-[-10deg]' : ''}`}>
             {/* Left Ear */}
             <ellipse cx="80" cy="60" rx="12" ry="35" fill={colorFur} transform="rotate(-15 80 60)" />
             <ellipse cx="80" cy="60" rx="6" ry="25" fill="#Pink" fillOpacity="0.3" transform="rotate(-15 80 60)" />
             
             {/* Right Ear */}
             <ellipse cx="120" cy="60" rx="12" ry="35" fill={colorFur} transform="rotate(15 120 60)" />
             <ellipse cx="120" cy="60" rx="6" ry="25" fill="#Pink" fillOpacity="0.3" transform="rotate(15 120 60)" />
          </g>

          {/* Face */}
          <circle cx="100" cy="110" r="40" fill={colorFur} />

          {/* Eyes */}
          {state === RabbitState.YAWN ? (
            <g>
               <line x1="85" y1="105" x2="95" y2="105" stroke={colorDetails} strokeWidth="3" />
               <line x1="105" y1="105" x2="115" y2="105" stroke={colorDetails} strokeWidth="3" />
            </g>
          ) : (
             <g>
                <circle cx="90" cy="105" r="3" fill={colorDetails} className={isAnimating ? 'scale-y-10 origin-center transition-transform' : ''}/>
                <circle cx="110" cy="105" r="3" fill={colorDetails} className={isAnimating ? 'scale-y-10 origin-center transition-transform' : ''}/>
             </g>
          )}

          {/* Nose & Mouth */}
          <path d="M96 115 L104 115 L100 120 Z" fill="#Pink" />
          <path d="M100 120 Q90 130 85 125" fill="none" stroke={colorDetails} strokeWidth="2" />
          <path d="M100 120 Q110 130 115 125" fill="none" stroke={colorDetails} strokeWidth="2" />

          {/* Mouth open for Yawn or Happy */}
          {state === RabbitState.YAWN && (
             <circle cx="100" cy="128" r="8" fill="#5A3A3A" />
          )}
           {state === RabbitState.HAPPY && (
             <path d="M95 125 Q100 135 105 125" fill="none" stroke={colorDetails} strokeWidth="2" />
          )}

          {/* Paws */}
          {state === RabbitState.STRETCH ? (
             <g>
               <ellipse cx="70" cy="90" rx="10" ry="8" fill={colorFur} />
               <ellipse cx="130" cy="90" rx="10" ry="8" fill={colorFur} />
             </g>
          ) : (
             <g>
               <ellipse cx="80" cy="140" rx="12" ry="10" fill={colorFur} />
               <ellipse cx="120" cy="140" rx="12" ry="10" fill={colorFur} />
             </g>
          )}

        </g>
      </svg>
    </div>
  );
};

export default LionRabbit;
