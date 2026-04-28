import React from 'react';

export default function Header() {
  return (
    <header className="fixed top-0 left-0 right-0 h-[60px] bg-[#0d0500] z-50 px-6 flex items-center justify-between">
      <div className="font-headline text-[1.8rem] text-primary">30D</div>
      <div className="font-body text-[0.7rem] tracking-[3px] text-[#c9a88a] uppercase text-center flex-1">
        30 DIAS DE ORAÇÃO GUIADA
      </div>
      <div className="w-[1.8rem]"></div> {/* Balancer */}
    </header>
  );
}
