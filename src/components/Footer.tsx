"use client";

import React from 'react';
import { Tab } from './MemberArea';

interface FooterProps {
  activeTab: Tab;
  onTabChange: (tab: Tab) => void;
}

export default function Footer({ activeTab, onTabChange }: FooterProps) {
  const tabs: Tab[] = ['ORAÇÕES', 'BÔNUS', 'SUPORTE'];

  const getIcon = (tab: Tab, isActive: boolean) => {
    const color = isActive ? '#d4a050' : '#6b4a30';
    switch (tab) {
      case 'ORAÇÕES':
        return (
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"></path>
            <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"></path>
          </svg>
        );
      case 'BÔNUS':
        return (
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="20 12 20 22 4 22 4 12"></polyline>
            <rect x="2" y="7" width="20" height="5"></rect>
            <line x1="12" y1="22" x2="12" y2="7"></line>
            <path d="M12 7H7.5a2.5 2.5 0 0 1 0-5C11 2 12 7 12 7z"></path>
            <path d="M12 7h4.5a2.5 2.5 0 0 0 0-5C13 2 12 7 12 7z"></path>
          </svg>
        );
      case 'SUPORTE':
        return (
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M3 18v-6a9 9 0 0 1 18 0v6"></path>
            <path d="M21 19a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3zM3 19a2 2 0 0 0 2 2h1a2 2 0 0 0 2-2v-3a2 2 0 0 0-2-2H3z"></path>
          </svg>
        );
    }
  };

  return (
    <footer className="fixed bottom-0 left-0 right-0 h-[64px] bg-[#0d0500] border-t border-[rgba(212,160,80,0.2)] z-50 flex justify-center items-center gap-12">
      {tabs.map((tab) => {
        const isActive = activeTab === tab;
        return (
          <button
            key={tab}
            onClick={() => onTabChange(tab)}
            className={`flex flex-col items-center gap-1 transition-colors ${isActive ? 'text-primary' : 'text-[#6b4a30]'}`}
          >
            {getIcon(tab, isActive)}
            <span className="text-[10px] tracking-[1px] font-body font-bold">{tab}</span>
          </button>
        );
      })}
    </footer>
  );
}
