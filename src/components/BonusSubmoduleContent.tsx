"use client";

import React, { useState } from 'react';
import { Check } from 'lucide-react';

interface BonusSubmoduleContentProps {
  submodule: any;
  onBack: () => void;
}

export default function BonusSubmoduleContent({ submodule, onBack }: BonusSubmoduleContentProps) {
  const [checklist, setChecklist] = useState<number[]>([]);
  const [openAccordion, setOpenAccordion] = useState<number | null>(null);
  const [revealId, setRevealId] = useState<number | null>(null);

  const toggleCheck = (id: number) => {
    setChecklist(prev => prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id]);
  };

  const handleShare = async (text: string) => {
    if (navigator.share) {
      try {
        await navigator.share({ text });
      } catch (err) {}
    } else {
      navigator.clipboard.writeText(text);
      alert("Oração copiada!");
    }
  };

  const renderChecklistReflexao = () => (
    <div className="space-y-6">
      <h2 className="font-headline text-[1.8rem] text-[#fff8ee] mb-1">{submodule.content.title}</h2>
      <p className="font-body text-[0.9rem] text-[#c9a88a] mb-6">{submodule.content.subtitle}</p>
      
      <div className="space-y-4">
        {submodule.content.items.map((item: any) => {
          const isChecked = checklist.includes(item.id);
          return (
            <div key={item.id} className="cursor-pointer" onClick={() => toggleCheck(item.id)}>
              <div className="flex items-center gap-3 mb-2">
                <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all ${isChecked ? 'bg-primary border-primary' : 'border-primary/40'}`}>
                  {isChecked && <Check className="w-4 h-4 text-background" />}
                </div>
                <span className={`font-body font-bold text-[0.95rem] ${isChecked ? 'text-primary' : 'text-[#fff8ee]'}`}>
                  {item.name}
                </span>
              </div>
              <div className="bg-[#1f0d03] border-l-[3px] border-primary p-3 rounded-r-lg">
                <p className="font-body text-[0.85rem] text-[#c9a88a] italic">Reflexão: {item.reflection}</p>
              </div>
            </div>
          );
        })}
      </div>

      {checklist.length === submodule.content.items.length && (
        <div className="animate-fadeIn mt-8 bg-gradient-to-r from-[#d4a050] to-[#c47e20] rounded-[12px] p-6 text-center">
          <span className="text-[2rem] block mb-2">✨</span>
          <h3 className="font-headline text-[1.5rem] text-[#1a0a00] mb-2">Incrível!</h3>
          <p className="font-body text-[#2c1a0e] text-[0.9rem]">Você identificou seus nós. Agora você tem clareza para trabalhar cada um deles.</p>
        </div>
      )}
    </div>
  );

  const renderStepsInteractive = () => (
    <div className="space-y-4">
      {submodule.content.steps.map((step: any, idx: number) => (
        <div key={idx} className="relative bg-[#2c1a0e] rounded-[12px] p-5 border-l-4 border-primary overflow-hidden">
          <span className="absolute top-2 right-2 font-headline text-[4rem] text-[rgba(212,160,80,0.15)] leading-none pointer-events-none">
            {step.number}
          </span>
          <h4 className="font-body font-bold text-[1rem] text-primary mb-2">{step.title}</h4>
          <p className="font-body text-[0.9rem] text-[#f0e6d6] leading-[1.7] mb-4">{step.text}</p>
          <div className="bg-[#1a0a00] rounded-[8px] p-4">
            <label className="block text-[0.75rem] font-bold text-primary uppercase tracking-[1px] mb-2">
              ✏️ Sua vez:
            </label>
            <textarea 
              placeholder={step.action}
              className="w-full bg-transparent border-b border-[rgba(212,160,80,0.4)] text-[#fff8ee] font-body text-[0.9rem] p-2 focus:outline-none focus:border-primary resize-none h-[60px]"
            />
          </div>
        </div>
      ))}
    </div>
  );

  const renderRoteirosAccordion = () => (
    <div className="space-y-2">
      {submodule.content.items.map((item: any) => (
        <div key={item.id} className="bg-[#2c1a0e] rounded-[10px] overflow-hidden">
          <button 
            onClick={() => setOpenAccordion(openAccordion === item.id ? null : item.id)}
            className="w-full flex items-center justify-between p-4 text-left"
          >
            <span className="font-body font-bold text-[#fff8ee]">{item.name}</span>
            <svg 
              width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#d4a050" strokeWidth="2"
              className={`transition-transform ${openAccordion === item.id ? 'rotate-180' : ''}`}
            >
              <polyline points="6 9 12 15 18 9"></polyline>
            </svg>
          </button>
          {openAccordion === item.id && (
            <div className="p-4 pt-0 space-y-3 animate-fadeIn">
              <div className="bg-[#0f2d0f] rounded-[8px] p-3">
                <span className="block text-[0.7rem] font-bold text-[#81c784] uppercase mb-1">💬 Frase para usar:</span>
                <p className="font-body italic text-[#fff8ee] text-[0.9rem]">{item.frase}</p>
              </div>
              <div className="bg-[#2d0f0f] rounded-[8px] p-3">
                <span className="block text-[0.7rem] font-bold text-[#ff6b6b] uppercase mb-1">🚫 O que evitar:</span>
                <p className="font-body text-[#f0e6d6] text-[0.85rem]">{item.evitar}</p>
              </div>
            </div>
          )}
        </div>
      ))}
    </div>
  );

  const renderPlanoDiario = () => (
    <div className="space-y-3">
      {submodule.content.days.map((day: any) => {
        const isChecked = checklist.includes(day.day);
        return (
          <div key={day.day} className="bg-[#2c1a0e] rounded-[10px] p-4 flex gap-4 items-start">
            <div className="w-9 h-9 rounded-full bg-primary flex items-center justify-center flex-shrink-0 text-[#1a0a00] font-bold">
              {day.day}
            </div>
            <div className="flex-1">
              <h4 className="font-body font-bold text-[0.9rem] text-primary mb-1">{day.title}</h4>
              <p className="font-body text-[0.85rem] text-[#f0e6d6] leading-[1.6]">{day.text}</p>
            </div>
            <div 
              onClick={() => toggleCheck(day.day)}
              className={`w-6 h-6 rounded border-2 flex items-center justify-center cursor-pointer transition-all ${isChecked ? 'bg-primary border-primary' : 'border-primary/40'}`}
            >
              {isChecked && <Check className="w-4 h-4 text-background" />}
            </div>
          </div>
        );
      })}
      {checklist.length === submodule.content.days.length && (
        <div className="animate-fadeIn mt-8 bg-gradient-to-r from-[#d4a050] to-[#c47e20] rounded-[12px] p-6 text-center">
          <span className="text-[2rem] block mb-2">✨</span>
          <h3 className="font-headline text-[1.5rem] text-[#1a0a00] mb-2">Extraordinário!</h3>
          <p className="font-body text-[#2c1a0e] text-[0.9rem]">Você concluiu o plano de 7 dias. Seu casamento está sendo transformado um passo por vez.</p>
        </div>
      )}
    </div>
  );

  const renderOracaoEspecial = () => (
    <div className="py-6 px-2">
      <div className="relative bg-[#2c1a0e] rounded-[12px] border border-[rgba(212,160,80,0.3)] p-8 text-center overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(212,160,80,0.08),transparent)]" />
        <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="#d4a050" strokeWidth="1.5" className="mx-auto mb-4">
          <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path>
          <path d="M12 8v8"></path>
          <path d="M8 12h8"></path>
        </svg>
        <h3 className="font-headline text-[1.6rem] text-[#fff8ee] mb-4">Oração para Desatar os Nós</h3>
        <div className="w-10 h-[1px] bg-primary mx-auto mb-6" />
        <p className="font-headline text-[1.1rem] italic text-[#f0e6d6] leading-[2] whitespace-pre-line">
          {submodule.content.text}
        </p>
      </div>
      <button 
        onClick={() => handleShare(submodule.content.text)}
        className="w-full mt-6 border border-primary text-primary py-4 rounded-[4px] font-body flex items-center justify-center gap-2 hover:bg-primary hover:text-background transition-all"
      >
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <circle cx="18" cy="5" r="3"></circle>
          <circle cx="6" cy="12" r="3"></circle>
          <circle cx="18" cy="19" r="3"></circle>
          <line x1="8.59" y1="13.51" x2="15.42" y2="17.49"></line>
          <line x1="15.41" y1="6.51" x2="8.59" y2="10.49"></line>
        </svg>
        Compartilhar oração
      </button>
    </div>
  );

  const renderTimelineReconciliacao = () => (
    <div className="space-y-8">
      <div className="relative pl-6 space-y-8 before:absolute before:left-0 before:top-2 before:bottom-2 before:w-[2px] before:bg-primary/20 before:border-l before:border-dotted before:border-primary">
        {submodule.content.timeline.map((item: any, idx: number) => (
          <div key={idx} className="relative bg-[#2c1a0e] rounded-[12px] p-5 border-l-4 border-primary animate-fadeIn">
            <div className="absolute -left-[31px] top-6 w-4 h-4 rounded-full bg-primary border-[3px] border-background" />
            <div className="inline-block bg-primary/15 text-primary text-[10px] font-bold tracking-[1px] uppercase px-3 py-1 rounded-full mb-3">
              {item.time}
            </div>
            <h4 className="font-body font-bold text-[#fff8ee] mb-2">{item.title}</h4>
            <p className="font-body text-[0.9rem] text-[#f0e6d6] mb-4">{item.text}</p>
            {item.phrase && (
              <div className="bg-[#1a0a00] p-3 rounded-lg border border-primary/20">
                <span className="block text-[0.7rem] text-primary font-bold uppercase mb-1">💬 Frase permitida:</span>
                <p className="font-body italic text-[#fff8ee] text-[0.85rem]">{item.phrase}</p>
              </div>
            )}
          </div>
        ))}
      </div>

      <div className="bg-[#1f0d03] rounded-[12px] p-5 border border-primary/20">
        <h3 className="font-body font-bold text-primary mb-4 flex items-center gap-2">
          <Check className="w-5 h-5" /> Checklist de Reconciliação
        </h3>
        <div className="space-y-3">
          {submodule.content.checklist.map((item: string, idx: number) => {
            const isChecked = checklist.includes(idx);
            return (
              <div 
                key={idx} 
                onClick={() => toggleCheck(idx)}
                className="flex items-center gap-3 cursor-pointer group"
              >
                <div className={`w-5 h-5 rounded border flex items-center justify-center transition-all ${isChecked ? 'bg-primary border-primary' : 'border-primary/40'}`}>
                  {isChecked && <Check className="w-3 h-3 text-background" />}
                </div>
                <span className={`text-[0.9rem] font-body ${isChecked ? 'text-primary/70 line-through' : 'text-[#f0e6d6]'}`}>
                  {item}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );

  const renderNumberedCards = () => (
    <div className="space-y-4">
      {submodule.content.cards.map((card: any, idx: number) => (
        <div key={idx} className="bg-[#2c1a0e] rounded-[12px] p-5 overflow-hidden flex gap-4">
          <span className="font-headline text-[2.5rem] text-[rgba(212,160,80,0.2)] leading-none flex-shrink-0">
            {idx + 1}
          </span>
          <div>
            <h4 className="font-body font-bold text-primary text-[0.95rem] mb-1">{card.title}</h4>
            <p className="font-body text-[0.9rem] text-[#f0e6d6] leading-[1.6]">{card.text}</p>
          </div>
        </div>
      ))}
      <div className="bg-[#2d0f0f] border-l-4 border-[#8b0000] p-4 rounded-r-lg mt-8">
        <h4 className="font-body font-bold text-[#ff6b6b] mb-2">🚫 O que não fazer:</h4>
        <ul className="space-y-2 text-[0.85rem] text-[#f0e6d6] font-body">
          {submodule.content.evitar.map((item: string, idx: number) => (
            <li key={idx} className="flex gap-2">
              <span className="text-[#ff6b6b]">•</span> {item}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );

  const renderDiagnosticoReveal = () => (
    <div className="space-y-4">
      <p className="font-body text-[0.9rem] text-[#c9a88a] mb-6">Marque a que mais combina com você agora.</p>
      {submodule.content.items.map((item: any) => (
        <div key={item.id} className="space-y-2">
          <div 
            onClick={() => setRevealId(revealId === item.id ? null : item.id)}
            className={`bg-[#2c1a0e] rounded-[10px] p-4 border-[0.5px] cursor-pointer transition-all ${revealId === item.id ? 'border-primary' : 'border-primary/20'}`}
          >
            <div className="flex items-center gap-3">
              <div className={`w-5 h-5 rounded-full border flex items-center justify-center ${revealId === item.id ? 'bg-primary border-primary' : 'border-primary/40'}`}>
                {revealId === item.id && <div className="w-2 h-2 rounded-full bg-background" />}
              </div>
              <span className="font-body text-[0.95rem] text-[#f0e6d6]">{item.name}</span>
            </div>
          </div>
          {revealId === item.id && (
            <div className="animate-fadeIn bg-[#1a0a00] p-4 rounded-[10px] border-l-4 border-primary">
              <h5 className="text-[0.7rem] font-bold text-primary uppercase mb-1">O que fazer:</h5>
              <p className="font-body text-[#f0e6d6] text-[0.9rem] leading-[1.6]">{item.action}</p>
            </div>
          )}
        </div>
      ))}
    </div>
  );

  const renderDesculpasFull = () => (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="bg-[#2d0f0f] border-t-4 border-[#8b0000] p-4 rounded-[12px]">
          <span className="block text-[0.7rem] font-bold text-[#ff6b6b] uppercase mb-2">❌ Não funciona</span>
          <p className="font-body italic text-[#f0e6d6] text-[0.9rem]">{submodule.content.comparativo.errado}</p>
        </div>
        <div className="bg-[#0f2d0f] border-t-4 border-[#4caf50] p-4 rounded-[12px]">
          <span className="block text-[0.7rem] font-bold text-[#81c784] uppercase mb-2">✅ Funciona</span>
          <p className="font-body italic text-[#f0e6d6] text-[0.9rem]">{submodule.content.comparativo.certo}</p>
        </div>
      </div>

      <div className="space-y-3">
        {submodule.content.estrutura.map((step: any, idx: number) => (
          <div key={idx} className="bg-[#2c1a0e] rounded-[10px] p-4 flex gap-4">
            <span className="text-primary font-bold text-[1.1rem]">{step.number}.</span>
            <div>
              <h5 className="font-body font-bold text-[#fff8ee] text-[0.9rem]">{step.title}</h5>
              <p className="font-body text-[#c9a88a] text-[0.85rem]">{step.text}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="bg-[#1f0d03] p-5 rounded-[12px] border border-primary/30">
        <span className="block text-[0.75rem] font-bold text-primary uppercase mb-2">📖 Exemplo real:</span>
        <p className="font-body italic text-[#f0e6d6] text-[0.95rem] leading-[1.7]">{submodule.content.exemplo}</p>
      </div>

      <div className="bg-[#2c1a0e] p-5 rounded-[12px]">
        <h5 className="font-body font-bold text-primary mb-4">Antes de pedir desculpas:</h5>
        <div className="space-y-3">
          {submodule.content.checklist.map((item: string, idx: number) => (
            <div key={idx} className="flex gap-3 items-center">
              <Check className="w-4 h-4 text-primary" />
              <span className="text-[0.9rem] text-[#f0e6d6]">{item}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  const renderTrocaSentimento = () => (
    <div className="space-y-6">
      <div className="space-y-4">
        {submodule.content.items.map((item: any, idx: number) => (
          <div key={idx} className="bg-[#2c1a0e] rounded-[12px] p-5 space-y-3">
            <div className="bg-[#2d0f0f] p-3 rounded-[8px]">
              <span className="block text-[0.7rem] font-bold text-[#ff6b6b] uppercase mb-1">❌ Em vez de:</span>
              <p className="font-body italic text-[#f0e6d6] text-[0.9rem]">{item.errado}</p>
            </div>
            <div className="bg-[#0f2d0f] p-3 rounded-[8px]">
              <span className="block text-[0.7rem] font-bold text-[#81c784] uppercase mb-1">✅ Diga:</span>
              <p className="font-body italic text-[#fff8ee] text-[0.9rem]">{item.certo}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="bg-gradient-to-r from-primary/10 to-transparent p-5 rounded-[12px] border border-primary/40">
        <h4 className="font-body font-bold text-primary flex items-center gap-2 mb-2">⭐ Regra de Ouro</h4>
        <p className="font-body text-[#f0e6d6] text-[0.95rem]">{submodule.content.regra}</p>
      </div>

      <div className="bg-[#1f0d03] p-5 rounded-[12px]">
        <h4 className="font-body font-bold text-primary mb-4">✏️ Exercício Prático</h4>
        <p className="text-[0.8rem] text-[#c9a88a] mb-4 italic">Escreva abaixo uma coisa que você precisa e nunca falou. Depois reescreva usando "Eu preciso" ou "Eu sinto".</p>
        <textarea 
          placeholder="Minha necessidade..."
          className="w-full bg-[#1a0a00] border border-primary/30 rounded-lg p-4 text-[#fff8ee] font-body text-[0.9rem] focus:border-primary focus:outline-none h-[100px] mb-4"
        />
        <textarea 
          placeholder="Reescrevendo com 'Eu sinto/preciso'..."
          className="w-full bg-[#1a0a00] border border-primary/30 rounded-lg p-4 text-[#fff8ee] font-body text-[0.9rem] focus:border-primary focus:outline-none h-[100px]"
        />
      </div>
    </div>
  );

  const renderContent = () => {
    switch (submodule.type) {
      case 'checklist_reflexao': return renderChecklistReflexao();
      case 'steps_interactive': return renderStepsInteractive();
      case 'roteiros_accordion': return renderRoteirosAccordion();
      case 'plano_diario': return renderPlanoDiario();
      case 'oracao_especial': return renderOracaoEspecial();
      case 'timeline_reconciliacao': return renderTimelineReconciliacao();
      case 'numbered_cards': return renderNumberedCards();
      case 'diagnostico_reveal': return renderDiagnosticoReveal();
      case 'desculpas_full': return renderDesculpasFull();
      case 'troca_sentimento': return renderTrocaSentimento();
      default: return null;
    }
  };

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
        Voltar para módulos
      </button>

      <div className="px-6 pt-4">
        <h1 className="font-headline text-[1.8rem] text-[#fff8ee] mb-1">{submodule.title}</h1>
        <div className="w-10 h-[2px] bg-primary mb-6" />
        
        {renderContent()}
      </div>
    </div>
  );
}
