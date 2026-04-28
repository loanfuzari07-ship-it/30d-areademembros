"use client";

import React, { useState } from 'react';
import { BonusContent } from '@/lib/content-data';
import { generatePrayerInspiration } from '@/ai/flows/generate-prayer-inspiration-flow';

interface BonusSectionProps {
  onSelectBonus: (id: number) => void;
}

export default function BonusSection({ onSelectBonus }: BonusSectionProps) {
  const [inputText, setInputText] = useState('');
  const [result, setResult] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleInspiration = async () => {
    if (!inputText.trim() || isLoading) return;
    setIsLoading(true);
    setResult('');
    try {
      const { prayer } = await generatePrayerInspiration({ sentiment: inputText });
      setResult(prayer);
    } catch (err) {
      setResult('Não foi possível gerar a inspiração. Tente novamente.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <section className="animate-in fade-in slide-in-from-bottom-2 duration-500 max-w-[560px] mx-auto px-6 py-6 pb-12">
      <div className="bonus-grid md:grid-cols-2 gap-6 mb-12">
        {BonusContent.map((bonus) => (
          <div 
            key={bonus.id}
            onClick={() => onSelectBonus(bonus.id)}
            className="bonus-card rounded-[16px] overflow-hidden cursor-pointer shadow-[0_8px_32px_rgba(0,0,0,0.4)] transition-transform duration-200 hover:scale-[1.03] aspect-[9/16]"
          >
            <img 
              src={bonus.image} 
              alt={bonus.title}
              className="w-full h-full object-cover block"
            />
          </div>
        ))}
      </div>

      <div className="bg-[#2c1a0e] rounded-[16px] p-8 border border-[rgba(212,160,80,0.1)]">
        <div className="text-[11px] tracking-[1px] text-primary font-body font-bold uppercase mb-2">
          ✨ BÔNUS. INSPIRAÇÃO PARA SEU MOMENTO
        </div>
        <h2 className="font-headline text-[1.8rem] text-[#fff8ee] mb-4">Está sem palavras?</h2>
        <p className="font-body text-[0.9rem] text-[#c9a88a] mb-6">
          Digite abaixo uma dificuldade ou um sentimento, e nossa ferramenta vai te ajudar a articular sua oração de hoje.
        </p>
        
        <textarea 
          value={inputText}
          onChange={(e) => setInputText(e.target.value)}
          placeholder="Ex. falta de diálogo, mágoas do passado, desânimo..."
          className="w-full min-h-[100px] bg-[#1a0a00] border border-[rgba(212,160,80,0.4)] text-[#fff8ee] rounded-[8px] p-4 font-body resize-none focus:outline-none focus:border-primary transition-colors"
        />

        <button 
          onClick={handleInspiration}
          disabled={isLoading || !inputText.trim()}
          className="w-full mt-4 bg-primary text-[#1a0a00] font-body font-bold tracking-[1px] py-4 rounded-[4px] disabled:opacity-50 transition-all active:scale-95"
        >
          {isLoading ? 'GERANDO SUA INSPIRAÇÃO...' : 'RECEBER INSPIRAÇÃO'}
        </button>

        {result && (
          <div className="mt-4 bg-[#1a0a00] rounded-[8px] p-4 text-[#f0e6d6] italic font-body text-[0.95rem] leading-[1.7] animate-in fade-in zoom-in-95 duration-300">
            {result}
          </div>
        )}
      </div>
    </section>
  );
}
