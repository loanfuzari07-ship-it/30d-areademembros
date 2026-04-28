import React from 'react';

export default function Header() {
  return (
    <header className="fixed top-0 left-0 right-0 h-[60px] bg-[#0d0500] z-50 px-6 flex items-center justify-center">
      <img 
        src="https://i.imgur.com/8IOihLM.jpeg" 
        alt="Logo" 
        style={{ height: '38px', filter: 'drop-shadow(0 0 6px rgba(212,160,80,0.6))' }} 
      />
    </header>
  );
}
