"use client";

import React, { useState } from 'react';
import Header from './Header';
import Footer from './Footer';
import PrayerList from './PrayerList';
import BonusSection from './BonusSection';
import SupportSection from './SupportSection';
import PrayerDetail from './PrayerDetail';
import BonusDetail from './BonusDetail';
import { prayers, BonusContent } from '@/lib/content-data';

export type Tab = 'ORAÇÕES' | 'BÔNUS' | 'SUPORTE';

export default function MemberArea() {
  const [activeTab, setActiveTab] = useState<Tab>('ORAÇÕES');
  const [selectedPrayer, setSelectedPrayer] = useState<number | null>(null);
  const [selectedBonus, setSelectedBonus] = useState<number | null>(null);

  const handlePrayerSelect = (day: number) => {
    setSelectedPrayer(day);
  };

  const handleBonusSelect = (id: number) => {
    setSelectedBonus(id);
  };

  const renderContent = () => {
    if (selectedPrayer !== null) {
      const prayer = prayers.find(p => p.day === selectedPrayer);
      if (prayer) {
        return <PrayerDetail prayer={prayer} onBack={() => setSelectedPrayer(null)} />;
      }
    }

    if (selectedBonus !== null) {
      const bonus = BonusContent.find(b => b.id === selectedBonus);
      if (bonus) {
        return <BonusDetail bonus={bonus} onBack={() => setSelectedBonus(null)} />;
      }
    }

    switch (activeTab) {
      case 'ORAÇÕES':
        return <PrayerList onSelectPrayer={handlePrayerSelect} />;
      case 'BÔNUS':
        return <BonusSection onSelectBonus={handleBonusSelect} />;
      case 'SUPORTE':
        return <SupportSection />;
      default:
        return null;
    }
  };

  return (
    <div className="flex flex-col min-h-screen bg-background">
      <Header />
      <div className="flex-1 pt-[70px] pb-[80px] overflow-y-auto overflow-x-hidden">
        {renderContent()}
      </div>
      <Footer activeTab={activeTab} onTabChange={(tab) => {
        setActiveTab(tab);
        setSelectedPrayer(null);
        setSelectedBonus(null);
      }} />
    </div>
  );
}
