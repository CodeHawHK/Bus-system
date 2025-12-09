import React from 'react';

interface LogoProps {
  className?: string;
  showSlogan?: boolean;
}

const Logo: React.FC<LogoProps> = ({ className = '', showSlogan = true }) => {
  // Default dimensions if not provided in className
  const dimensions = className.includes('w-') ? '' : 'w-40 h-40 sm:w-48 sm:h-48';

  return (
    <div className={`flex flex-col items-center justify-center bg-white rounded-full shadow-xl aspect-square border-4 border-black relative overflow-hidden shrink-0 ${dimensions} ${className}`}>
      
      {/* Inner container with padding to prevent content from touching the circular border */}
      <div className="flex flex-col items-center justify-center w-full h-full p-2 sm:p-3">
          
          {/* Bus Icon SVG */}
          <div className="mb-1 flex-shrink-0 transition-transform duration-300 hover:scale-105">
             <svg width="100%" height="100%" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-10 h-10 sm:w-12 sm:h-12">
                {/* Body */}
                <path d="M20 30C20 18.9543 28.9543 10 40 10H60C71.0457 10 80 18.9543 80 30V80C80 82.7614 77.7614 85 75 85H25C22.2386 85 20 82.7614 20 80V30Z" fill="black"/>
                {/* Mirrors */}
                <path d="M14 36H20V44H14C12.8954 44 12 43.1046 12 42V38C12 36.8954 12.8954 36 14 36Z" fill="black"/>
                <path d="M80 36H86C87.1046 36 88 36.8954 88 38V42C88 43.1046 87.1046 44 86 44H80V36Z" fill="black"/>
                {/* Windshield */}
                <rect x="28" y="32" width="44" height="22" rx="3" fill="white"/>
                {/* Top Sign */}
                <rect x="36" y="18" width="28" height="6" rx="1" fill="white"/>
                {/* Lights */}
                <circle cx="32" cy="72" r="5" fill="white"/>
                <circle cx="68" cy="72" r="5" fill="white"/>
                {/* Plate */}
                <rect x="42" y="72" width="16" height="4" rx="1" fill="white"/>
            </svg>
          </div>
          
          {/* Text Branding */}
          <div className="text-center z-10 flex flex-col items-center w-full">
            <h1 className="text-xl sm:text-2xl font-black uppercase tracking-tight leading-none flex items-center gap-0.5 justify-center">
              <span className="text-[#FFC107] drop-shadow-sm">BUS</span>
              <span className="text-black">IN</span>
              <span className="text-[#FFC107] drop-shadow-sm">TIME</span>
            </h1>
            {showSlogan && (
              <p className="text-[0.4rem] sm:text-[0.5rem] font-bold mt-1 text-slate-800 uppercase tracking-tight text-center leading-tight max-w-[95%]">
                "Tracking Safety, Inspiring Trust"
              </p>
            )}
          </div>
      </div>
    </div>
  );
};

export default Logo;