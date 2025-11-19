'use client'
import { useState } from "react";
import { useTranslations } from "next-intl";
import AuthContainer from "../Auth/AuthContainer";
import SelectCountry from "../Global/SelectCountry";
import { countriesByCode } from "@/data";
import { Button } from "../ui/button";
import Image from "next/image";
import { ChevronLeft, CircleQuestionMark } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { Label } from "../ui/label";
import { cn } from "@/lib/utils";
import { toast } from "sonner";
import { useRouter } from "next/navigation";

const tradingExperienceTimes = [
    { value: '0-3 months', name: '0-3months' },
    { value: '4-12 months', name: '4-12months' },
    { value: '1-2 years', name: '1-2years' },
    { value: '3-5 years', name: '3-5years' },
    { value: '5+ years', name: '5plus' },
];

const assetsTraded = [
    { value: 'Forex', name: 'forex' },
    { value: 'Futures', name: 'futures' },
    { value: 'Crypto', name: 'crypto' },
    { value: 'Stocks', name: 'stocks' },
];

const tookChallenge = [
    { value: 'Never', name: 'never' },
    { value: '1-3', name: '1-3' },
    { value: '4-9', name: '4-9' },
    { value: '10*', name: '10plus' },
];

const defaultCountries = countriesByCode(['US', 'UK', 'AE', 'KW', 'BD', 'CA']);

export default function Onboarding() {
    const router = useRouter();
    const t = useTranslations("Onboarding");
    
    const [formData, setFormData] = useState<{
        country: string;
        tradingExperience: string;
        assetsTraded: string[];
        tookChallenge: string;
    }>({
        country: '',
        tradingExperience: '',
        assetsTraded: [],
        tookChallenge: ''
    });
    
    const [step, setStep] = useState<'country' | 'about'>('country');
    const [direction, setDirection] = useState<1 | -1>(-1);
    
    const setCountryValue = (value: string) => {
        setFormData(prev => ({ ...prev, country: value }));
    }
    
    const handleNext = () => {
        if (!formData.country) return;
        setDirection(1);
        setStep('about');
    }
    
    const handlePrev = () => {
        setDirection(-1);
        setStep('country');
    }
    
    const handleSetTradeExperience = (value: string) => {
        setFormData({
            ...formData,
            tradingExperience: value
        })
    };
    
    const handleSetTookChallenge = (value: string) => {
        setFormData({
            ...formData,
            tookChallenge: value
        })
    };
    
    const handleAssetsTraded = (value: string) => {
        const newAssets = formData.assetsTraded.includes(value) 
            ? formData.assetsTraded.filter(item => item !== value) 
            : [...formData.assetsTraded, value]
        setFormData({
            ...formData,
            assetsTraded: newAssets
        })
    };
    
    const handleComplete = () => {
        if (formData.tookChallenge && formData.tradingExperience && formData.assetsTraded.length) {
            toast.success(t('success'))
            router.push('/#top')
        }
    }
    
    return (
        <div className="w-full max-w-xl">
            <AnimatePresence mode="wait">
                {step === 'country' && (
                    <motion.div
                        key="country"
                        initial={{ x: 300 * direction, opacity: 0 }}
                        animate={{ x: 0, opacity: 1 }}
                        exit={{ x: 300 * direction, opacity: 0 }}
                        transition={{ duration: 0.4 }}
                    >
                        <AuthContainer
                            title={t('country.title')}
                            subtitle={t('country.subtitle')}
                            className="w-full"
                        >
                            <div className="space-y-8">
                                <SelectCountry state={{
                                    setValue: setCountryValue,
                                    value: formData.country
                                }} />
                                <div className="grid grid-cols-2 gap-5">
                                    {defaultCountries?.map(item => (
                                        <Button
                                            key={item.country}
                                            size={'lg'}
                                            variant={formData.country === item.country ? 'outline' : 'outline2'}
                                            className="overflow-hidden w-full"
                                            onClick={() => setCountryValue(item.country)}
                                        >
                                            <div className="flex gap-2 items-center w-full">
                                                <div className="w-5 min-w- h-3.5 relative">
                                                    <Image
                                                        src={item.flag || ''}
                                                        alt={item.country}
                                                        fill
                                                        className="object-cover"
                                                    />
                                                </div>
                                                <p className="truncate">{item.country}</p>
                                            </div>
                                        </Button>
                                    ))}
                                </div>
                                <Button
                                    variant={'outline2'}
                                    type="button"
                                    className="w-full justify-start text-primary hover:text-primary cursor-default!"
                                >
                                    <CircleQuestionMark />
                                    {t('country.info')}
                                </Button>
                                <Button
                                    size={'lg'}
                                    onClick={handleNext}
                                    className="w-full"
                                >
                                    {t('country.next')}
                                </Button>
                            </div>
                        </AuthContainer>
                    </motion.div>
                )}
                {step === 'about' && (
                    <motion.div
                        key="about"
                        initial={{ x: 300 * direction, opacity: 0 }}
                        animate={{ x: 0, opacity: 1 }}
                        exit={{ x: 300 * direction, opacity: 0 }}
                        transition={{ duration: 0.4 }}
                    >
                        <AuthContainer
                            title={t('about.title')}
                            subtitle={t('about.subtitle')}
                            className="w-full"
                        >
                            <div className="space-y-10">
                                <OptionButtons
                                    label={t('about.tradingExperience.label')}
                                    points={tradingExperienceTimes}
                                    action={handleSetTradeExperience}
                                    singleValue={formData.tradingExperience}
                                    translationKey="about.tradingExperience.options"
                                />
                                <OptionButtons
                                    label={t('about.assetsTraded.label')}
                                    points={assetsTraded}
                                    action={handleAssetsTraded}
                                    values={formData.assetsTraded}
                                    multiple
                                    translationKey="about.assetsTraded.options"
                                />
                                <OptionButtons
                                    label={t('about.tookChallenge.label')}
                                    points={tookChallenge}
                                    action={handleSetTookChallenge}
                                    singleValue={formData.tookChallenge}
                                    translationKey="about.tookChallenge.options"
                                />
                                <Button
                                    variant={'outline2'}
                                    type="button"
                                    className="w-full justify-start text-primary hover:text-primary cursor-default!"
                                >
                                    <CircleQuestionMark />
                                    {t('about.info')}
                                </Button>
                                <div className="flex gap-3 ">
                                    <Button
                                        size={'icon'}
                                        variant={'outline2'}
                                        onClick={handlePrev}
                                    >
                                        <ChevronLeft />
                                    </Button>
                                    <Button
                                        size={'lg'}
                                        className="flex-1"
                                        onClick={handleComplete}
                                    >
                                        {t('about.complete')}
                                    </Button>
                                </div>
                            </div>
                        </AuthContainer>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    )
}

const OptionButtons = ({ 
    label, 
    points, 
    values = [], 
    singleValue = '', 
    multiple, 
    action,
    translationKey
}: { 
    label: string, 
    points: Array<{ value: string, name: string }>, 
    singleValue?: string, 
    values?: string[], 
    multiple?: boolean, 
    action: (value: string) => void,
    translationKey: string
}) => {
    const t = useTranslations("Onboarding");
    const pointsLength = points.length;
    
    return (
        <div className="space-y-3">
            <Label>{label}</Label>
            <div className={cn('grid grid-cols-6 gap-3', pointsLength < 5 && 'grid-cols-4')}>
                {points.map((item, index) => {
                    const isSelected = multiple ? values?.includes(item.value) : item.value === singleValue;
                    return (
                        <div 
                            key={item.value}
                            className={cn(
                                'col-span-2 w-full',
                                pointsLength > 4
                                &&
                                (pointsLength % 3)
                                && (
                                    (index === (Number(Math.ceil(pointsLength / 3)) * 3) - 3)
                                    ||
                                    (index === (Number(Math.ceil(pointsLength / 3)) * 3) - 2)
                                ) && 'col-span-3'
                            )}
                        >
                            <Button
                                variant={isSelected ? 'outline' : 'outline2'}
                                onClick={() => action(item.value)}
                                size={'lg'}
                                linearClassName="max-w-full!"
                                className="w-full"
                            >
                                {t(`${translationKey}.${item.name}`)}
                            </Button>
                        </div>
                    )
                })}
            </div>
        </div>
    )
}