"use client";

import React from 'react';

interface BonusSubmoduleListProps {
  bonus: any;
  onBack: () => void;
  onSelectSubmodule: (id: number) => void;
}

export default function BonusSubmoduleList({ bonus, onBack, onSelectSubmodule }: BonusSubmoduleListProps) {
  return (
    <div className="animate-fadeIn pb-12">
      <button 
        onClick={onBack}
        className="flex items-center gap-2 p-4 text-primary font-body text-[0.9rem] hover:opacity-80 transition-opacity"
      >
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <line x1="19" y1="12" x2="5" y2="12"></line>
          <polyline points="12 19 5 12 12 5"></polyline>
        </svg>
        Voltar para Bônus
      </button>

      <div className="relative h-[160px] w-full mb-6">
        <img 
          src={bonus.image} 
          alt={bonus.title}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent to-[#1a0a00]" />
      </div>

      <div className="px-6 mb-8">
        <h1 className="font-headline text-[2rem] leading-tight text-[#fff8ee] mb-2">{bonus.title}</h1>
        <p className="font-body text-[0.9rem] text-[#c9a88a]">{bonus.subtitle}</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 px-4">
        {bonus.submodules.map((sub: any) => (
          <div 
            key={sub.id}
            onClick={() => onSelectSubmodule(sub.id)}
            className="bg-[#2c1a0e] rounded-[14px] p-5 flex items-center gap-4 cursor-pointer border-[0.5px] border-[rgba(212,160,80,0.25)] shadow-[0_4px_16px_rgba(0,0,0,0.3)] transition-all duration-200 hover:border-primary hover:scale-[1.02] group"
          >
            <div className="bg-[#1a0a00] rounded-[10px] p-3 text-[1.5rem] flex-shrink-0 flex items-center justify-center">
              {sub.icon}
            </div>
            <div className="flex-1">
              <h3 className="font-body font-bold text-[0.95rem] text-[#fff8ee] mb-1">{sub.title}</h3>
              <p className="font-body text-[0.8rem] text-[#c9a88a] line-height-[1.5]">{sub.description}</p>
            </div>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#d4a050" strokeWidth="2" className="group-hover:translate-x-1 transition-transform">
              <polyline points="9 18 15 12 9 6"></polyline>
            </svg>
          </div>
        ))}
      </div>
    </div>
  );
}
