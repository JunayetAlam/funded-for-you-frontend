'use client'
import { cn } from '@/lib/utils';
import React, { useEffect, useState } from 'react';

export default function FO_Sidebar() {
  const sidebarItems = [
    { label: "Firm Overview", value: "firm-overview" },
    { label: "Instruments and Assets", value: "instruments-and-assets" },
    { label: "Leverage", value: "leverage" },
    { label: "Commissions", value: "commissions" },
    { label: "Consistency Rules", value: "consistency-rules" },
    { label: "Firm Rules", value: "firm-rules" },
    { label: "Payout Policy", value: "payout-policy" },
    { label: "Restricted Countries", value: "restricted-countries" },
  ];

  const [activeId, setActiveId] = useState(sidebarItems[0].value);

  useEffect(() => {
    // Early return for server-side rendering
    if (typeof window === 'undefined' || typeof document === 'undefined') {
      return;
    }

    const handleScroll = () => {
      try {
        const screenHeight = window.innerHeight;
        const scrollPosition = window.scrollY + 1; // +1 to prevent boundary issue

        let currentSection = sidebarItems[0]?.value;

        for (let item of sidebarItems) {
          const section = document.getElementById(item.value);
          if (section) {
            const top = section.offsetTop + screenHeight - 380;
            if (scrollPosition >= top) {
              currentSection = item.value;
            }
          }
        }

        setActiveId(currentSection);
      } catch (error) {
        console.error('Error in scroll handler:', error);
      }
    };

    // Initial check
    handleScroll();

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [sidebarItems, setActiveId]);

  return (
    <aside className="w-64 space-y-2">
      {sidebarItems.map((item, index) => (
        <a
          key={index}
          href={`#${item.value}`}
          className={cn(
            'w-full block text-left px-4 py-2 rounded-sm transition-all duration-200 hover:bg-accent text-muted-foreground',
            activeId === item.value && 'bg-primary/20 border-l-4 border-primary hover:bg-primary/20 text-foreground'
          )}
        >
          {item.label}
        </a>
      ))}
    </aside>
  );
}
