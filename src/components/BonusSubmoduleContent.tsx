"use client";

import React, { useState } from 'react';
import { Check, ChevronDown, ChevronUp, Share2, Star, Lightbulb, Search, Heart, Info, XCircle } from 'lucide-react';

interface BonusSubmoduleContentProps {
  submodule: any;
  onBack: () => void;
}

export default function BonusSubmoduleContent({ submodule, onBack }: BonusSubmoduleContentProps) {
  const [checklist, setChecklist] = useState<number[]>([]);
  const [openAccordion, setOpenAccordion] = useState<number | null>(null);
  const [copied, setCopied] = useState(false);

  const toggleCheck = (id: number) => {
    setChecklist(prev => prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id]);
  };

  const handleCopy = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const renderNosComuns = () => (
    <div className="space-y-6">
      {submodule.content.items.map((item: any) => (
        <div key={item.id} className="bg-[#2c1a0e] rounded-[14px] overflow-hidden shadow-lg animate-fadeIn">
          <div className="h-1 w-full" style={{ backgroundColor: item.color }} />
          <div className="p-5">
            <div className="flex items-center gap-2 mb-4">
              <span className="font-headline text-[1rem] text-[#d4a050]/40">{String(item.id).padStart(2, '0')}</span>
              <h3 className="font-body font-bold text-[0.95rem] text-[#fff8ee]">{item.name}</h3>
            </div>
            
            <div className="bg-[#1a0a00] rounded-[8px] p-4 mb-4">
              <span className="block text-[0.75rem] font-bold text-[#d4a050] uppercase tracking-[1px] mb-2">📍 Situação real:</span>
              <p className="font-body text-[0.9rem] text-[#f0e6d6] leading-[1.7] italic">{item.situation}</p>
            </div>

            <div className="bg-[#d4a050]/5 border-l-4 border-[#d4a050] rounded-r-[8px] p-4">
              <span className="block text-[0.75rem] font-bold text-[#d4a050] mb-1">💭 Reflita:</span>
              <p className="font-body text-[0.85rem] text-[#c9a88a] leading-[1.6]">{item.reflection}</p>
            </div>
          </div>
        </div>
      ))}

      <div className="mt-12 bg-[#1f0d03] rounded-[16px] p-6 border border-[#d4a050]/20">
        <h3 className="font-headline text-[1.4rem] text-[#fff8ee] text-center mb-6">Quais nós você reconhece?</h3>
        <div className="grid grid-cols-1 gap-3">
          {submodule.content.items.map((item: any) => {
            const isChecked = checklist.includes(item.id);
            return (
              <div 
                key={item.id} 
                onClick={() => toggleCheck(item.id)}
                className="flex items-center gap-3 p-3 rounded-lg hover:bg-white/5 transition-colors cursor-pointer group"
              >
                <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all ${isChecked ? 'bg-[#d4a050] border-[#d4a050]' : 'border-[#d4a050]/30'}`}>
                  {isChecked && <Check className="w-4 h-4 text-[#1a0a00]" />}
                </div>
                <span className={`font-body text-[0.9rem] ${isChecked ? 'text-[#d4a050]' : 'text-[#fff8ee]'}`}>{item.name}</span>
              </div>
            );
          })}
        </div>

        {checklist.length === submodule.content.items.length && (
          <div className="mt-8 bg-gradient-to-r from-[#d4a050] to-[#c47e20] rounded-[12px] p-6 text-center animate-fadeIn">
            <span className="text-[2rem] block mb-2">✨</span>
            <h4 className="font-headline text-[1.5rem] text-[#1a0a00] mb-1">Você tem clareza agora.</h4>
            <p className="font-body text-[#1a0a00]/80 text-[0.9rem]">Identificar é o primeiro passo para desatar.</p>
          </div>
        )}
      </div>
    </div>
  );

  const renderComoDesatar = () => (
    <div className="space-y-4">
      {submodule.content.items.map((item: any) => (
        <div key={item.id} className="bg-[#2c1a0e] rounded-[10px] overflow-hidden">
          <button 
            onClick={() => setOpenAccordion(openAccordion === item.id ? null : item.id)}
            className="w-full flex items-center justify-between p-4 text-left border-b border-white/5"
          >
            <div className="flex items-center gap-3">
              <span className="font-headline text-[#d4a050]/50">{item.id}</span>
              <span className="font-body font-bold text-[#fff8ee]">{item.name}</span>
            </div>
            {openAccordion === item.id ? <ChevronUp className="text-[#d4a050]" /> : <ChevronDown className="text-[#d4a050]" />}
          </button>
          
          {openAccordion === item.id && (
            <div className="p-4 space-y-4 animate-fadeIn">
              <div className="bg-[#1a0a00] rounded-[10px] p-4">
                <div className="flex items-center gap-2 mb-2 text-[#d4a050]">
                  <Search className="w-4 h-4" />
                  <span className="text-[0.75rem] font-bold uppercase tracking-[1px]">O que está acontecendo:</span>
                </div>
                <p className="font-body text-[0.9rem] text-[#f0e6d6] leading-[1.7]">{item.root}</p>
              </div>

              <div className="bg-[#d4a050]/5 border-l-4 border-[#d4a050] rounded-r-[10px] p-4">
                <div className="flex items-center gap-2 mb-3 text-[#d4a050]">
                  <Check className="w-4 h-4" />
                  <span className="text-[0.75rem] font-bold uppercase tracking-[1px]">O que fazer diferente:</span>
                </div>
                <ul className="space-y-2">
                  {item.actions.map((action: string, i: number) => (
                    <li key={i} className="font-body text-[0.9rem] text-[#f0e6d6] flex gap-2">
                      <span className="text-[#d4a050]">•</span> {action}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="bg-[#2c1a0e] border border-white/10 rounded-[10px] p-4">
                <div className="flex items-center gap-2 mb-1 text-[#d4a050]">
                  <Heart className="w-4 h-4" />
                  <span className="text-[0.75rem] font-bold uppercase tracking-[1px]">Lembre-se:</span>
                </div>
                <p className="font-body text-[0.95rem] text-[#fff8ee] italic">{item.remember}</p>
              </div>
            </div>
          )}
        </div>
      ))}
    </div>
  );

  const renderRoteiroConversa = () => (
    <div className="space-y-4">
      <p className="font-body text-[0.9rem] text-[#c9a88a] mb-6">{submodule.content.intro}</p>
      {submodule.content.items.map((item: any) => (
        <div key={item.id} className="bg-[#2c1a0e] rounded-[10px] overflow-hidden">
          <button 
            onClick={() => setOpenAccordion(openAccordion === item.id ? null : item.id)}
            className="w-full flex items-center justify-between p-4 text-left border-b border-white/5"
          >
            <div className="flex items-center gap-3">
              <span className="text-xl">💬</span>
              <span className="font-body font-bold text-[#fff8ee]">{item.name}</span>
            </div>
            {openAccordion === item.id ? <ChevronUp className="text-[#d4a050]" /> : <ChevronDown className="text-[#d4a050]" />}
          </button>

          {openAccordion === item.id && (
            <div className="p-4 space-y-3 animate-fadeIn">
              <div className="bg-[#1a0a00] rounded-[8px] p-3">
                <span className="block text-[0.7rem] font-bold text-[#d4a050] uppercase mb-1">📍 Quando usar:</span>
                <p className="font-body text-[#f0e6d6] text-[0.85rem] leading-[1.5]">{item.when}</p>
              </div>

              <div className="bg-[#d4a050]/10 border-l-4 border-[#d4a050] p-3 rounded-r-[8px]">
                <span className="block text-[0.7rem] font-bold text-[#d4a050] uppercase mb-1">💬 Como começar:</span>
                <p className="font-body italic text-[#fff8ee] text-[0.95rem] leading-[1.6]">{item.how}</p>
              </div>

              <div className="bg-[#225522]/15 rounded-[8px] p-3">
                <span className="block text-[0.7rem] font-bold text-[#81c784] uppercase mb-1">✅ O que ajuda:</span>
                <ul className="space-y-1">
                  {item.helps.map((help: string, i: number) => (
                    <li key={i} className="text-[0.85rem] text-[#f0e6d6] flex gap-2">
                      <Check className="w-3 h-3 mt-1 text-[#81c784]" /> {help}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="bg-[#8b0000]/12 rounded-[8px] p-3">
                <span className="block text-[0.7rem] font-bold text-[#ff6b6b] uppercase mb-1">🚫 O que evitar:</span>
                <ul className="space-y-1">
                  {item.avoid.map((av: string, i: number) => (
                    <li key={i} className="text-[0.85rem] text-[#f0e6d6] flex gap-2">
                      <XCircle className="w-3 h-3 mt-1 text-[#ff6b6b]" /> {av}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          )}
        </div>
      ))}
    </div>
  );

  const renderPlano7Dias = () => (
    <div className="space-y-4">
      <p className="font-body text-[0.9rem] text-[#c9a88a] mb-6">{submodule.content.intro}</p>
      {submodule.content.days.map((day: any) => {
        const isChecked = checklist.includes(day.day);
        return (
          <div key={day.day} className="bg-[#2c1a0e] rounded-[12px] p-5 flex gap-4 relative animate-fadeIn">
            <div className="w-10 h-10 rounded-full bg-[#d4a050] flex items-center justify-center flex-shrink-0 text-[#1a0a00] font-headline font-bold text-xl">
              {day.day}
            </div>
            <div className="flex-1">
              <h4 className="font-body font-bold text-[#d4a050] text-[0.9rem] mb-1">{day.title}</h4>
              <p className="font-body text-[#f0e6d6] text-[0.9rem] leading-[1.6] mb-3">{day.text}</p>
              <div className="bg-[#1a0a00] rounded-[6px] p-2 flex items-start gap-2">
                <Lightbulb className="w-4 h-4 text-[#d4a050] flex-shrink-0 mt-0.5" />
                <p className="text-[0.8rem] text-[#c9a88a] italic leading-relaxed">{day.tip}</p>
              </div>
            </div>
            <div 
              onClick={() => toggleCheck(day.day)}
              className={`w-6 h-6 rounded border-2 flex items-center justify-center cursor-pointer transition-all self-start mt-2 ${isChecked ? 'bg-[#d4a050] border-[#d4a050]' : 'border-[#d4a050]/40'}`}
            >
              {isChecked && <Check className="w-4 h-4 text-[#1a0a00]" />}
            </div>
          </div>
        );
      })}

      {checklist.length === submodule.content.days.length && (
        <div className="mt-8 bg-gradient-to-r from-[#d4a050] to-[#c47e20] rounded-[12px] p-6 text-center animate-fadeIn">
          <span className="text-[2rem] block mb-2">✨</span>
          <h4 className="font-headline text-[1.5rem] text-[#1a0a00] mb-1">Extraordinário!</h4>
          <p className="font-body text-[#1a0a00]/80 text-[0.9rem]">Sua constância está criando o seu novo caminho.</p>
        </div>
      )}
    </div>
  );

  const renderOracaoFinal = () => (
    <div className="relative py-8">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(212,160,80,0.06),transparent)]" />
      <div className="relative z-10 flex flex-col items-center">
        <svg width="52" height="52" viewBox="0 0 24 24" fill="none" stroke="#d4a050" strokeWidth="1.5" className="mb-4">
          <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path>
          <path d="M12 8v8"></path>
          <path d="M8 12h8"></path>
        </svg>
        <h3 className="font-headline text-[1.8rem] text-[#fff8ee] text-center mb-1">Oração para Desatar os Nós</h3>
        <div className="w-10 h-[2px] bg-[#d4a050] mx-auto my-4" />
        <p className="font-body text-[0.9rem] text-[#c9a88a] text-center max-w-[300px] mb-8">{submodule.content.intro}</p>
        
        <div className="bg-[#2c1a0e] rounded-[16px] p-8 border border-[#d4a050]/30 shadow-2xl text-center max-w-[440px] mx-auto">
          <p className="font-headline text-[1.15rem] italic text-[#f0e6d6] leading-[2] whitespace-pre-line">
            {submodule.content.text}
          </p>
        </div>

        <button 
          onClick={() => handleCopy(submodule.content.text)}
          className="mt-8 border border-[#d4a050] text-[#d4a050] px-8 py-3 rounded-[4px] font-body text-[0.9rem] flex items-center gap-2 hover:bg-[#d4a050] hover:text-[#1a0a00] transition-all"
        >
          {copied ? <Check className="w-4 h-4" /> : <Share2 className="w-4 h-4" />}
          {copied ? 'Oração copiada!' : 'Copiar Oração'}
        </button>
      </div>
    </div>
  );

  const renderTimelineBriga = () => (
    <div className="space-y-8">
      <p className="font-body text-[0.9rem] text-[#c9a88a] mb-6">{submodule.content.intro}</p>
      <div className="relative space-y-8 ml-6 border-l border-dashed border-[#d4a050]/30 pl-8">
        {submodule.content.timeline.map((item: any, idx: number) => (
          <div key={idx} className="bg-[#2c1a0e] rounded-[12px] p-5 relative animate-fadeIn">
            <div className="absolute -left-[45px] top-6 w-7 h-7 rounded-full bg-[#d4a050] flex items-center justify-center text-[#1a0a00] font-bold text-[0.7rem] border-[4px] border-[#1a0a00]">
              {idx + 1}
            </div>
            <div className="inline-block bg-[#d4a050]/15 text-[#d4a050] text-[11px] font-bold tracking-[1px] px-3 py-1 rounded-full mb-3">
              {item.time}
            </div>
            <h4 className="font-body font-bold text-[#fff8ee] mb-2">{item.title}</h4>
            <p className="font-body text-[0.9rem] text-[#f0e6d6] leading-[1.7]">{item.text}</p>
            <div className="mt-4 bg-[#1a0a00] rounded-[8px] p-3 border border-white/5">
              <span className="block text-[0.7rem] font-bold text-[#d4a050] uppercase mb-1">💬 Frase:</span>
              <p className="font-body italic text-[#fff8ee] text-[0.9rem] leading-[1.6]">{item.phrase}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-12 bg-[#1f0d03] rounded-[16px] p-6 border border-[#d4a050]/20">
        <h3 className="font-body font-bold text-[#fff8ee] mb-1 flex items-center gap-2">
          <Check className="w-5 h-5 text-[#81c784]" /> Checklist de Reconciliação
        </h3>
        <p className="text-[0.85rem] text-[#c9a88a] mb-6">Antes de considerar que a briga passou, confirme:</p>
        <div className="space-y-3">
          {submodule.content.checklist.map((item: string, idx: number) => {
            const isChecked = checklist.includes(idx);
            return (
              <div 
                key={idx} 
                onClick={() => toggleCheck(idx)}
                className="flex items-center gap-3 p-2 rounded-lg cursor-pointer group hover:bg-white/5"
              >
                <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all ${isChecked ? 'bg-[#d4a050] border-[#d4a050]' : 'border-[#d4a050]/30'}`}>
                  {isChecked && <Check className="w-4 h-4 text-[#1a0a00]" />}
                </div>
                <span className={`font-body text-[0.9rem] ${isChecked ? 'text-[#d4a050]' : 'text-[#f0e6d6]'}`}>{item}</span>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );

  const renderQuebrarGelo = () => (
    <div className="space-y-4">
      <p className="font-body text-[0.9rem] text-[#c9a88a] mb-6">{submodule.content.intro}</p>
      {submodule.content.items.map((item: any, idx: number) => (
        <div key={idx} className="bg-[#2c1a0e] border-l-4 border-[#d4a050] rounded-r-[12px] p-5 relative overflow-hidden animate-fadeIn">
          <span className="absolute -left-2 top-0 font-headline text-[3rem] text-[#d4a050]/15 leading-none">
            {idx + 1}
          </span>
          <div className="pl-4">
            <h4 className="font-body font-bold text-[#d4a050] text-[1rem] mb-1">{item.title}</h4>
            <p className="font-body text-[0.9rem] text-[#f0e6d6] leading-[1.6] mb-3">{item.text}</p>
            <div className="bg-[#1a0a00] rounded-[6px] p-3">
              <p className="text-[0.85rem] text-[#c9a88a] italic">Exemplo: {item.example}</p>
            </div>
          </div>
        </div>
      ))}

      <div className="mt-8 bg-[#8b0000]/10 border-l-4 border-[#8b0000] rounded-r-[10px] p-5">
        <div className="flex items-center gap-2 mb-4 text-[#ff6b6b]">
          <XCircle className="w-5 h-5" />
          <h4 className="font-body font-bold text-[0.85rem] uppercase tracking-[1px]">O que não fazer:</h4>
        </div>
        <ul className="space-y-2">
          {submodule.content.avoid.map((av: string, i: number) => (
            <li key={i} className="text-[0.85rem] text-[#f0e6d6] flex gap-2">
              <span className="text-[#ff6b6b]">•</span> {av}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );

  const renderDiagnosticoAproximacao = () => (
    <div className="space-y-4">
      <p className="font-body text-[0.9rem] text-[#c9a88a] mb-6">{submodule.content.intro}</p>
      {submodule.content.items.map((item: any) => (
        <div key={item.id} className="bg-[#2c1a0e] rounded-[12px] overflow-hidden border border-white/5 shadow-lg">
          <button 
            onClick={() => setOpenAccordion(openAccordion === item.id ? null : item.id)}
            className="w-full flex items-center justify-between p-5 text-left group"
          >
            <div className="flex items-center gap-4">
              <div className={`w-6 h-6 rounded border-2 transition-all ${openAccordion === item.id ? 'bg-[#d4a050] border-[#d4a050]' : 'border-[#d4a050]/30'}`}>
                {openAccordion === item.id && <Check className="w-5 h-5 text-[#1a0a00]" />}
              </div>
              <span className={`font-body text-[0.95rem] ${openAccordion === item.id ? 'text-[#d4a050]' : 'text-[#fff8ee]'}`}>{item.title}</span>
            </div>
            {openAccordion === item.id ? <ChevronUp className="text-[#d4a050]" /> : <ChevronDown className="text-[#d4a050]" />}
          </button>

          {openAccordion === item.id && (
            <div className="p-5 pt-0 animate-fadeIn">
              <div className="bg-[#1f0d03] border-l-4 border-[#d4a050] p-4 rounded-r-[10px]">
                <span className="block text-[0.75rem] font-bold text-[#d4a050] uppercase mb-2">O que fazer:</span>
                <p className="font-body text-[0.9rem] text-[#f0e6d6] leading-[1.7] mb-4">{item.action}</p>
                <div className="bg-[#1a0a00] rounded-[6px] p-3">
                  <span className="block text-[0.65rem] font-bold text-[#d4a050]/60 uppercase mb-1">Frase sugerida:</span>
                  <p className="font-body italic text-[#fff8ee] text-[0.9rem] leading-[1.6]">{item.phrase}</p>
                </div>
              </div>
            </div>
          )}
        </div>
      ))}
    </div>
  );

  const renderDesculpasV2 = () => (
    <div className="space-y-8">
      <p className="font-body text-[0.9rem] text-[#c9a88a] mb-6">{submodule.content.intro}</p>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="bg-[#8b0000]/12 border-t-4 border-[#8b0000] p-4 rounded-[12px]">
          <span className="block text-[0.8rem] font-bold text-[#ff6b6b] uppercase mb-2">❌ Não funciona:</span>
          <p className="font-body italic text-[#f0e6d6] text-[0.9rem] mb-3">{submodule.content.wrong}</p>
          <div className="flex gap-2 items-start text-[0.8rem] text-[#c9a88a]">
            <Info className="w-4 h-4 flex-shrink-0 mt-0.5" />
            <p>{submodule.content.wrong_why}</p>
          </div>
        </div>
        <div className="bg-[#225522]/12 border-t-4 border-[#4caf50] p-4 rounded-[12px]">
          <span className="block text-[0.8rem] font-bold text-[#81c784] uppercase mb-2">✅ Funciona:</span>
          <p className="font-body italic text-[#f0e6d6] text-[0.9rem] mb-3">{submodule.content.right}</p>
          <div className="flex gap-2 items-start text-[0.8rem] text-[#c9a88a]">
            <Info className="w-4 h-4 flex-shrink-0 mt-0.5" />
            <p>{submodule.content.right_why}</p>
          </div>
        </div>
      </div>

      <div className="mt-8">
        <h4 className="font-body font-bold text-[#fff8ee] text-center mb-6">O Roteiro em 4 Partes</h4>
        <div className="space-y-4">
          {submodule.content.steps.map((step: any, idx: number) => (
            <div key={idx} className="bg-[#2c1a0e] border-l-4 border-[#d4a050] rounded-r-[10px] p-4 flex gap-4 items-start animate-fadeIn">
              <span className="font-headline text-[1.8rem] text-[#d4a050] min-w-[28px] leading-none">
                {idx + 1}
              </span>
              <div>
                <h5 className="font-body font-bold text-[#fff8ee] text-[0.9rem] mb-1">{step.title}</h5>
                <p className="font-body text-[#f0e6d6] text-[0.85rem] leading-[1.6]">{step.text}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="bg-[#1f0d03] rounded-[16px] p-6 border border-[#d4a050]/20">
        <span className="block text-[0.8rem] font-bold text-[#d4a050] uppercase mb-3 tracking-[1px]">📖 Exemplo real:</span>
        <p className="font-body italic text-[#f0e6d6] text-[0.95rem] leading-[1.8]">{submodule.content.example}</p>
      </div>

      <div className="bg-[#1a0a00] p-6 rounded-[16px] border border-white/5">
        <h5 className="font-body font-bold text-[#fff8ee] mb-4">Antes de pedir desculpas:</h5>
        <div className="space-y-3">
          {submodule.content.checklist.map((item: string, idx: number) => {
            const isChecked = checklist.includes(idx + 100);
            return (
              <div 
                key={idx} 
                onClick={() => toggleCheck(idx + 100)}
                className="flex items-center gap-3 cursor-pointer group"
              >
                <div className={`w-5 h-5 rounded border flex items-center justify-center transition-all ${isChecked ? 'bg-[#d4a050] border-[#d4a050]' : 'border-[#d4a050]/30'}`}>
                  {isChecked && <Check className="w-3 h-3 text-[#1a0a00]" />}
                </div>
                <span className={`text-[0.9rem] font-body ${isChecked ? 'text-[#d4a050]' : 'text-[#f0e6d6]'}`}>{item}</span>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );

  const renderPedirNecessidade = () => (
    <div className="space-y-6">
      <p className="font-body text-[0.9rem] text-[#c9a88a] mb-6">{submodule.content.intro}</p>
      
      <div>
        <h4 className="font-body font-bold text-[#fff8ee] mb-1">Troque Acusação por Sentimento</h4>
        <p className="text-[0.85rem] text-[#c9a88a] mb-6">Pequena mudança de palavra, grande mudança no resultado.</p>
        
        <div className="space-y-4">
          {submodule.content.items.map((item: any, idx: number) => (
            <div key={idx} className="bg-[#2c1a0e] rounded-[12px] overflow-hidden shadow-xl animate-fadeIn">
              <div className="bg-[#8b0000]/12 p-4">
                <span className="block text-[0.75rem] font-bold text-[#ff6b6b] uppercase tracking-[0.5px] mb-1">❌ Em vez de:</span>
                <p className="font-body italic text-[#f0e6d6] text-[0.9rem]">{item.wrong}</p>
              </div>
              <div className="bg-[#225522]/12 p-4">
                <span className="block text-[0.75rem] font-bold text-[#81c784] uppercase tracking-[0.5px] mb-1">✅ Diga:</span>
                <p className="font-body italic text-[#fff8ee] text-[0.9rem]">{item.right}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-12 bg-gradient-to-br from-[#d4a050]/15 to-transparent rounded-[16px] p-6 border border-[#d4a050]/30 relative overflow-hidden">
        <div className="flex flex-col items-center relative z-10 text-center">
          <Star className="w-8 h-8 text-[#d4a050] mb-3" />
          <h4 className="font-body font-bold text-[#d4a050] text-[1.1rem] mb-3">Regra de Ouro</h4>
          <p className="font-body text-[#f0e6d6] text-[0.95rem] leading-[1.8]">
            {submodule.content.golden_rule}
          </p>
        </div>
      </div>
    </div>
  );

  const renderContent = () => {
    switch (submodule.type) {
      case 'nos_comuns': return renderNosComuns();
      case 'como_desatar': return renderComoDesatar();
      case 'roteiro_conversa': return renderRoteiroConversa();
      case 'plano_7_dias': return renderPlano7Dias();
      case 'oracao_final': return renderOracaoFinal();
      case 'timeline_briga': return renderTimelineBriga();
      case 'quebrar_gelo': return renderQuebrarGelo();
      case 'diagnostico_aproximacao': return renderDiagnosticoAproximacao();
      case 'desculpas_v2': return renderDesculpasV2();
      case 'pedir_necessidade': return renderPedirNecessidade();
      default: return null;
    }
  };

  return (
    <div className="animate-fadeIn pb-12">
      <button 
        onClick={onBack}
        className="flex items-center gap-2 p-4 text-[#d4a050] font-body text-[0.9rem] hover:opacity-80 transition-opacity"
      >
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <line x1="19" y1="12" x2="5" y2="12"></line>
          <polyline points="12 19 5 12 12 5"></polyline>
        </svg>
        Voltar para módulos
      </button>

      <div className="px-6 pt-4">
        <h1 className="font-headline text-[1.8rem] text-[#fff8ee] mb-1">{submodule.title}</h1>
        <div className="w-10 h-[2px] bg-[#d4a050] mb-8" />
        
        {renderContent()}
      </div>
    </div>
  );
}
