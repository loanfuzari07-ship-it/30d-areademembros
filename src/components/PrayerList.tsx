"use client";

import React from 'react';
import { prayers, phaseConfig } from '@/lib/content-data';

interface PrayerListProps {
  onSelectPrayer: (day: number) => void;
}

export default function PrayerList({ onSelectPrayer }: PrayerListProps) {
  const handleLockedClick = (release: string) => {
    alert(`Essa oração estará disponível em ${release}.`);
  };

  return (
    <section className="animate-in fade-in slide-in-from-bottom-2 duration-500">
      <div className="boas-vindas">
        <p className="bv-sub">Sua jornada começa aqui</p>
        <h2 className="bv-titulo">Bem-vinda aos seus <span>30 dias</span> de oração guiada!</h2>
        <p className="bv-texto">Cada dia foi preparado com intenção e propósito. Vá no seu ritmo, mas vá. A transformação começa quando você dá play.</p>
        <div className="bv-linha"></div>
      </div>

      {phaseConfig.map((phase) => (
        <div key={phase.phase} className="mb-6">
          <div className="px-4 py-6">
            <h2 className="font-body font-bold text-[0.85rem] tracking-[2px] text-[#fff8ee] uppercase flex flex-col gap-1">
              <span>FASE {phase.phase}. <span className="text-primary">{phase.name}</span></span>
              <span className="text-[#6b4a30] text-[0.75rem] font-normal lowercase tracking-normal">{phase.days}</span>
            </h2>
          </div>

          {/* Desktop: Netflix style horizontal scroll | Mobile: Grid */}
          <div className="px-4 md:px-0">
            <div className="md:flex md:overflow-x-auto md:gap-3 md:px-4 md:pb-4 md:no-scrollbar md:scroll-smooth grid grid-cols-2 gap-3 md:grid-cols-none">
              {prayers
                .filter((p) => p.phase === phase.phase)
                .map((prayer) => (
                  <div
                    key={prayer.day}
                    onClick={() => phase.unlocked ? onSelectPrayer(prayer.day) : handleLockedClick(phase.release || "")}
                    className={`
                      relative aspect-square rounded-[10px] overflow-hidden group transition-transform duration-200
                      ${phase.unlocked ? 'cursor-pointer hover:scale-[1.05]' : 'cursor-not-allowed'}
                      md:min-w-[140px] md:w-[140px] w-full
                    `}
                  >
                    <div 
                      className="absolute inset-0 bg-cover bg-center"
                      style={{ backgroundImage: `url('${phase.image}')` }}
                    />
                    <div className={`absolute inset-0 bg-black/35 ${!phase.unlocked ? 'opacity-55' : ''}`} />
                    
                    {!phase.unlocked && (
                      <div className="absolute top-2 right-2">
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5">
                          <rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect>
                          <path d="M7 11V7a5 5 0 0 1 10 0v4"></path>
                        </svg>
                      </div>
                    )}

                    <div className="absolute bottom-0 left-0 right-0 p-2 text-center">
                      <div className="font-body font-bold text-[0.9rem] text-white [text-shadow:0_1px_4px_rgba(0,0,0,0.8)]">
                        DIA {prayer.day}
                      </div>
                      {!phase.unlocked && (
                        <div className="text-[0.65rem] text-white/70">
                          Liberação em {phase.release}
                        </div>
                      )}
                    </div>
                  </div>
                ))}
            </div>
          </div>
        </div>
      ))}
    </section>
  );
}
