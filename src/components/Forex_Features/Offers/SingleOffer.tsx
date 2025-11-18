'use client'

import GiftBox from '@/components/Global/Icons/GiftBox';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import Image from 'next/image';
import { FaFire } from 'react-icons/fa';
import defaultCompanyImg from '@/assets/companyIcon.png';
import { IoMdInformationCircleOutline } from "react-icons/io";
import { TbTagFilled } from "react-icons/tb";
import { ChevronDown, Copy } from 'lucide-react';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { OfferCardData, Offer } from '@/data';
import { cn } from '@/lib/utils';
import { useTranslations } from 'next-intl';
import useIsArabic from '@/hooks/useIsArabic';
import NumberByLanguage from '@/components/Global/NumberByLanguage';

export default function SingleOffer({ offer, onlyShowMatch, hideBlackHoles }: { offer: OfferCardData, onlyShowMatch?: boolean, hideBlackHoles?: boolean }) {
    const t = useTranslations('Offers');
    const isArabic = useIsArabic();
    const offerFirstData = offer.offer[0];
    const offersOtherData = offer.offer.slice(1);

    return (
        <Card className={cn('border-foreground/30 p-3 lg:p-6 bg-foreground/10 flex flex-col gap-8 relative', onlyShowMatch && 'border-none rounded-none bg-background')}>
            {
                !hideBlackHoles && <div className={cn('absolute border-r-2 top-0 min-h-full border-foreground/20 border-dashed left-75 hidden lg:block w-0', isArabic && 'right-75')}>
                    <div className='absolute -top-6 w-9 h-12 rounded-full bg-background -left-4'></div>
                    <div className='absolute -bottom-6 w-9 h-12 rounded-full bg-background -left-4'></div>
                </div>
            }
            <Accordion type='single' collapsible className='w-full'>
                <AccordionItem value='item-1'>
                    <OfferCard offer={offerFirstData} showTag showingNumber={offersOtherData.length} t={t} onlyShowMatch={onlyShowMatch} />
                    <AccordionContent>
                        <div className='flex flex-col gap-8 mt-8'>
                            {offersOtherData?.map((item, idx) => <OfferCard key={idx} offer={item} t={t} />)}
                        </div>
                    </AccordionContent>
                </AccordionItem>
            </Accordion>
        </Card>
    );
}


const OfferCard = ({ offer, showTag = false, showingNumber = 1, t, onlyShowMatch }: { offer: Offer, showTag?: boolean, showingNumber?: number, t: any, onlyShowMatch?: boolean }) => {
    const isArabic = useIsArabic();
    const percantCard = (
        <Card className='h-12 sm:h-16 lg:h-20 aspect-5/2 flex flex-col justify-center items-center gap-y-1 bg-transparent relative rounded-2xl'>
            <Button className='rounded-bl-none! rounded-tr-none! rounded-tl-xl! rounded-br-2xl! absolute top-0 left-0 h-5 w-5 sm:w-7 sm:h-7'>
                <FaFire className='text-sm sm:text-base' />
            </Button>
            <h1 className='text-[11px] sm:text-[13px] lg:text-sm font-bold uppercase'>
                <span className='text-primary font-medium'><NumberByLanguage>{offer.discountPercentage}</NumberByLanguage>%</span> {t('off')}
            </h1>
            <div className='px-2 md:py-0.5 lg:py-1 bg-foreground/10 max-w-max rounded-full flex justify-center items-center gap-1 md:gap-1.5'>
                <GiftBox size={14} className='text-yellow-500' />
                + <h1 className='text-[11px] lg:text-[13px] font-medium uppercase'>
                    <span className='text-primary'><NumberByLanguage>{offer.discountPercentage}</NumberByLanguage>%</span> {t('off')}
                </h1>
                <IoMdInformationCircleOutline className='text-sm lg:text-base' />
            </div>
        </Card>
    );

    const companyData = (
        <div className="flex items-center gap-1.5 md:gap-2.5">
            <div className="bg-primary3 max-w-max p-1.5 md:p-2.5 rounded-full">
                <div className="w-4 md:w-7 xl:w-9 aspect-square relative">
                    <Image src={offer.companyImage || defaultCompanyImg} alt={t('companyImageAlt')} fill className="object-cover" />
                </div>
            </div>
            <h2 className="text-[12px] sm:text-sm md:text-base xl:text-lg font-semibold">{offer.companyName}</h2>
        </div>
    );

    return (
        <CardContent className={cn('px-0 flex gap-y-3 gap-x-12 flex-col lg:flex-row', !showTag && 'border-t border-white/20 pt-8')}>
            <div className='flex justify-between items-center'>
                <div className='block lg:hidden'>{companyData}</div>
                {onlyShowMatch ? <button className='flex justify-center items-center gap-2 border-2 border-primary px-2 md:px-2.5 py-1 md:py-1.5 rounded-full border-dashed text-[11px] sm:text-sm'>
                    <span className='text-primary font-normal'>{t('code')}</span>
                    <p className='h-6 border-r border-foreground/20'></p>
                    <span className='font-semibold uppercase'>{t('match')}</span>
                    <Copy size={14} />
                </button> : percantCard}
            </div>
            {
                !onlyShowMatch && <>
                    <div className='w-full border-b border-white/20 block lg:hidden'></div>
                    <div className='flex justify-between items-center w-full h-max'>
                        <div className='hidden lg:block'>{companyData}</div>
                        <div className='flex items-center gap-2.5 justify-end ml-auto lg:ml-0'>
                            {showTag && showingNumber > 0 && (
                                <AccordionTrigger hideArrow className='p-0'>
                                    <Button variant={'outline'} linearClassName='max-w-max' className='px-1! gap-1'>
                                        <TbTagFilled className='text-success rotate-y-180 text-sm' />
                                        <NumberByLanguage>{showingNumber}</NumberByLanguage>
                                        <ChevronDown className='text-sm' />
                                    </Button>
                                </AccordionTrigger>
                            )}
                            <button className='flex justify-center items-center gap-2 border-2 border-primary px-2 md:px-2.5 py-1 md:py-1.5 rounded-full border-dashed text-[11px] sm:text-sm'>
                                <span className='text-primary font-normal'>{t('code')}</span>
                                <p className='h-6 border-r border-foreground/20'></p>
                                <span className='font-semibold uppercase'>{t('match')}</span>
                                <Copy size={14} />
                            </button>
                        </div>
                    </div>
                </>
            }
        </CardContent>
    );
};
