import React from 'react';
import { Card } from '@/components/ui/card';
import { Tooltip, TooltipContent, TooltipTrigger } from '../ui/tooltip';
import { Button } from '../ui/button';
import { Info } from 'lucide-react';
import NumberByLanguage from './NumberByLanguage';
import { getTranslations } from 'next-intl/server';

interface BatteryIndicatorProps {
    percentage?: number;
}

const BatteryIndicator: React.FC<BatteryIndicatorProps> = async ({ percentage = 80 }) => {
    const t = await getTranslations('BatteryIndicator');
    const level: number = Math.min(Math.max(percentage, 0), 100);

    // Determine color based on battery level
    const getColor = (): string => {
        if (level <= 20) return 'bg-red-500';
        if (level <= 50) return 'bg-yellow-500';
        return 'bg-emerald-400';
    };

    const filledBars: number = Math.ceil((level / 100) * 10);

    return (
        <div className="flex items-center gap-2">
            {/* Percentage Display */}
            <div className="text-sm font-bold">
                <NumberByLanguage percent >{level}</NumberByLanguage>
            </div>

            <Tooltip>
                <TooltipTrigger asChild>
                    <Info size={16} />
                </TooltipTrigger>
                <TooltipContent className=''>
                    <p className='font-semibold text-sm max-w-sm'>{t('tooltip')}</p>
                </TooltipContent>
            </Tooltip>

            {/* Battery Bars */}
            <div className="flex gap-1">
                {Array.from({ length: 10 }).map((_, index) => (
                    <div
                        key={index}
                        className={`w-1 h-6.5 rounded-sm transition-all duration-300 ${index < filledBars
                            ? getColor()
                            : 'bg-secondary'
                            }`}
                    />
                ))}
            </div>
        </div>
    );
};

export default BatteryIndicator;