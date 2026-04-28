"use client";

import React from 'react';
import CustomAudioPlayer from './CustomAudioPlayer';
import { phaseConfig } from '@/lib/content-data';
import { Download } from 'lucide-react';

interface PrayerDetailProps {
  prayer: {
    day: number;
    phase: number;
    title: string;
    description: string;
  };
  onBack: () => void;
}

export default function PrayerDetail({ prayer, onBack }: PrayerDetailProps) {
  const phase = phaseConfig.find(p => p.phase === prayer.phase);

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

      <div className="relative h-[180px] w-full mb-6">
        {/* Badge do Dia */}
        <div className="absolute top-[12px] left-[12px] z-10 bg-[rgba(0,0,0,0.55)] border border-[rgba(212,160,80,0.6)] rounded-[20px] px-3 py-1">
          <span className="font-body font-bold text-[0.75rem] text-[#d4a050] tracking-[2px] uppercase">
            DIA {prayer.day}
          </span>
        </div>

        <img 
          src={phase?.image} 
          alt={prayer.title}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-[#1a0a00]" />
      </div>

      <div className="px-6">
        <h1 className="font-headline text-[2rem] leading-tight text-[#fff8ee] mb-2">{prayer.title}</h1>
        <p className="font-body text-[0.9rem] text-[#c9a88a] leading-[1.7] mb-8">{prayer.description}</p>
        
        <CustomAudioPlayer day={prayer.day} title={prayer.title} />

        <div className="mt-8">
          <a 
            href={`/pdfs/dia${prayer.day}-guia.pdf`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 border border-primary text-primary px-6 py-3 rounded-sm text-[0.85rem] font-body hover:bg-primary hover:text-background transition-all"
          >
            <Download className="w-4 h-4" />
            Baixar Guia da Oração
          </a>
        </div>
      </div>
    </div>
  );
}
