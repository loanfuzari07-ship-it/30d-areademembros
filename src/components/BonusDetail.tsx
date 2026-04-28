"use client";

import React, { useState } from 'react';

interface AccordionItemProps {
  title: string;
  content: string;
  isOpen: boolean;
  onToggle: () => void;
}

function AccordionItem({ title, content, isOpen, onToggle }: AccordionItemProps) {
  return (
    <div className="border-b border-[rgba(212,160,80,0.15)] last:border-0">
      <button 
        onClick={onToggle}
        className="w-full flex items-center justify-between py-4 text-left group"
      >
        <span className="font-body font-bold text-[#fff8ee] text-[0.95rem]">{title}</span>
        <svg 
          width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#d4a050" strokeWidth="2"
          className={`transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`}
        >
          <polyline points="6 9 12 15 18 9"></polyline>
        </svg>
      </button>
      <div className={`overflow-hidden transition-all duration-300 ${isOpen ? 'max-h-[500px] opacity-100 pb-4' : 'max-h-0 opacity-0'}`}>
        <p className="font-body text-[#c9a88a] text-[0.9rem] leading-[1.7] whitespace-pre-line">
          {content}
        </p>
      </div>
    </div>
  );
}

interface BonusDetailProps {
  bonus: {
    id: number;
    title: string;
    subtitle: string;
    intro: string;
    image: string;
    accordions: Array<{ title: string; content: string }>;
  };
  onBack: () => void;
}

export default function BonusDetail({ bonus, onBack }: BonusDetailProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="animate-in fade-in slide-in-from-right-4 duration-500 pb-12">
      <button 
        onClick={onBack}
        className="flex items-center gap-2 p-4 text-primary font-body text-[0.9rem] hover:opacity-80 transition-opacity"
      >
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <line x1="19" y1="12" x2="5" y2="12"></line>
          <polyline points="12 19 5 12 12 5"></polyline>
        </svg>
        Voltar
      </button>

      <img 
        src={bonus.image} 
        alt={bonus.title}
        className="w-full h-[160px] object-cover mb-6"
      />

      <div className="px-6">
        <h1 className="font-headline text-[2rem] leading-tight text-[#fff8ee] mb-2">{bonus.title}</h1>
        <p className="font-body text-[0.9rem] font-bold text-primary mb-6">{bonus.subtitle}</p>
        <p className="font-body text-[0.9rem] text-[#f0e6d6] leading-[1.7] mb-8">{bonus.intro}</p>

        <div className="space-y-2">
          {bonus.accordions.map((item, idx) => (
            <AccordionItem 
              key={idx}
              title={item.title}
              content={item.content}
              isOpen={openIndex === idx}
              onToggle={() => setOpenIndex(openIndex === idx ? null : idx)}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
