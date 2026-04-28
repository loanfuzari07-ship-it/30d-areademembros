"use client";

import React, { useState, useEffect } from 'react';
import { prayers, phaseConfig } from '@/lib/content-data';

interface PrayerListProps {
  onSelectPrayer: (day: number) => void;
}

export default function PrayerList({ onSelectPrayer }: PrayerListProps) {
  const [diasPassados, setDiasPassados] = useState<number | null>(null);

  useEffect(() => {
    const calcularDias = () => {
      let dataInicioStr = localStorage.getItem('dataInicio');
      if (!dataInicioStr) {
        dataInicioStr = new Date().toISOString();
        localStorage.setItem('dataInicio', dataInicioStr);
      }
      
      const inicio = new Date(dataInicioStr);
      const hoje = new Date();
      
      // Cálculo da diferença em dias (considerando apenas a data, não o horário exato)
      const dataInicioPura = new Date(inicio.getFullYear(), inicio.getMonth(), inicio.getDate());
      const dataHojePura = new Date(hoje.getFullYear(), hoje.getMonth(), hoje.getDate());
      
      const diffTime = dataHojePura.getTime() - dataInicioPura.getTime();
      const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24));
      
      setDiasPassados(diffDays >= 0 ? diffDays : 0);
    };

    calcularDias();
    const interval = setInterval(calcularDias, 60000); // Atualiza a cada 60 segundos
    return () => clearInterval(interval);
  }, []);

  const getStatusFase = (fase: number) => {
    // Estado inicial (SSR ou carregando)
    if (diasPassados === null) {
      return { unlocked: fase === 1, texto: null };
    }
    
    let diaNecessario = 0;
    if (fase === 2) diaNecessario = 7;
    if (fase === 3) diaNecessario = 14;
    if (fase === 4) diaNecessario = 21;

    const diasRestantes = diaNecessario - diasPassados;

    if (diasRestantes <= 0) {
      return { unlocked: true, texto: null };
    }
    
    const texto = diasRestantes === 1 ? 'Libera amanhã' : `Libera em ${diasRestantes} dias`;
    return { unlocked: false, texto, diasRestantes };
  };

  const handleLockedClick = (texto: string | null) => {
    if (texto) {
      alert(`Essa oração ${texto.toLowerCase()}. Continue sua jornada pelos dias anteriores.`);
    }
  };

  return (
    <section className="animate-in fade-in slide-in-from-bottom-2 duration-500">
      <div className="boas-vindas">
        <p className="bv-sub">Sua jornada começa aqui</p>
        <h2 className="bv-titulo">Bem-vinda aos seus <span>30 dias</span> de oração guiada!</h2>
        <p className="bv-texto">Cada dia foi preparado com intenção e propósito. Vá no seu ritmo, mas vá. A transformação começa quando você dá play.</p>
        <div className="bv-linha"></div>
      </div>

      {phaseConfig.map((phase) => {
        const { unlocked, texto } = getStatusFase(phase.phase);
        
        return (
          <div key={phase.phase} className="mb-6">
            <div className="px-4 py-6">
              <h2 className="font-body font-bold text-[0.85rem] tracking-[2px] text-[#fff8ee] uppercase flex flex-col gap-1">
                <span>FASE {phase.phase}. <span className="text-primary">{phase.name}</span></span>
                <span className="text-[#6b4a30] text-[0.75rem] font-normal lowercase tracking-normal">{phase.days}</span>
              </h2>
            </div>

            <div className="px-4 md:px-0">
              <div className="md:flex md:overflow-x-auto md:gap-3 md:px-4 md:pb-4 md:no-scrollbar md:scroll-smooth grid grid-cols-2 gap-3 md:grid-cols-none">
                {prayers
                  .filter((p) => p.phase === phase.phase)
                  .map((prayer) => (
                    <div
                      key={prayer.day}
                      onClick={() => unlocked ? onSelectPrayer(prayer.day) : handleLockedClick(texto)}
                      className={`
                        relative aspect-square rounded-[10px] overflow-hidden group transition-all duration-500
                        ${unlocked ? 'cursor-pointer hover:scale-[1.05]' : 'cursor-not-allowed'}
                        md:min-w-[140px] md:w-[140px] w-full
                      `}
                    >
                      <div 
                        className="absolute inset-0 bg-cover bg-center"
                        style={{ backgroundImage: `url('${phase.image}')` }}
                      />
                      
                      {/* Overlay Escuro com transição suave */}
                      <div 
                        className={`absolute inset-0 bg-black/35 transition-opacity duration-500 ${!unlocked ? 'opacity-55' : 'opacity-0'}`} 
                      />
                      
                      {/* Cadeado com transição fadeOut */}
                      {!unlocked && (
                        <div className="absolute top-2 right-2 transition-all duration-500 animate-in fade-in zoom-in">
                          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5">
                            <rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect>
                            <path d="M7 11V7a5 5 0 0 1 10 0v4"></path>
                          </svg>
                        </div>
                      )}

                      {/* Info do Dia */}
                      <div className="absolute bottom-0 left-0 right-0 p-2 text-center">
                        <div className="font-body font-bold text-[0.9rem] text-white [text-shadow:0_1px_4px_rgba(0,0,0,0.8)]">
                          DIA {prayer.day}
                        </div>
                        {!unlocked && texto && (
                          <div className="text-[0.65rem] text-white/70 animate-in fade-in duration-700">
                            {texto}
                          </div>
                        )}
                      </div>
                    </div>
                  ))}
              </div>
            </div>
          </div>
        );
      })}
    </section>
  );
}
