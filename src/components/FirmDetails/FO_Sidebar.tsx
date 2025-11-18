'use client'
import { cn } from '@/lib/utils';
import React, { useEffect, useState } from 'react';
import SingleOffer from '../Forex_Features/Offers/SingleOffer';
import { dummyOffers } from '@/data';
import { useTranslations } from 'next-intl';

export default function FO_Sidebar() {
  const t = useTranslations('FOSidebar');
  
  const sidebarItems = [
    { label: t('items.firmOverview'), value: "firm-overview" },
    { label: t('items.instrumentsAndAssets'), value: "instruments-and-assets" },
    { label: t('items.leverage'), value: "leverage" },
    { label: t('items.commissions'), value: "commissions" },
    { label: t('items.consistencyRules'), value: "consistency-rules" },
    { label: t('items.firmRules'), value: "firm-rules" },
    { label: t('items.payoutPolicy'), value: "payout-policy" },
    { label: t('items.restrictedCountries'), value: "restricted-countries" },
  ];

  const [activeId, setActiveId] = useState(sidebarItems[0].value);

  useEffect(() => {
    if (typeof window === 'undefined') return;

    const handleScroll = () => {
      const scrollPosition = window.scrollY;

      let currentSection = sidebarItems[0]?.value;
      const screenHeight = window.innerHeight;

      for (let item of sidebarItems) {
        const section = document.getElementById(item.value);
        if (section) {
          const top = section.offsetTop + screenHeight - 465;
          if (scrollPosition >= top) {
            currentSection = item.value;
          }
        }
      }
      setActiveId(currentSection);
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll(); // initial check
    return () => window.removeEventListener('scroll', handleScroll);
  }, [sidebarItems]);

  return (
    <aside className="w-full lg:w-64 space-y-2 flex flex-row lg:flex-col overflow-auto">
      {sidebarItems.map((item, index) => (
        <a
          key={index}
          href={`#${item.value}`}
          className={cn(
            'w-full block text-[13px] text-left px-4 py-2 lg:rounded-sm transition-all duration-200 hover:bg-accent text-muted-foreground min-w-max',
            activeId === item.value && 'border-b-2 lg:border-b-0 lg:bg-primary/20 lg:border-l-4 border-primary hover:bg-primary/20 text-foreground'
          )}
        >
          {item.label}
        </a>
      ))}
    </aside>
  );
}