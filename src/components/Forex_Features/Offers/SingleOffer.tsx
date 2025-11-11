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

export default function SingleOffer({ offer }: { offer: OfferCardData }) {
    const t = useTranslations('Offers');
    const isArabic = useIsArabic()
    const offerFirstData = offer.offer[0];
    const offersOtherData = offer.offer.slice(1);

    return (
        <Card className='border-foreground/30 p-4 lg:p-7 bg-foreground/10 flex flex-col gap-10 relative'>
            <div className={cn('absolute border-r-2 top-0  min-h-full border-foreground/20 border-dashed left-75 hidden lg:block w-0', isArabic && 'right-75')}>
                <div className='absolute -top-8 w-10 h-14 rounded-full  bg-background -left-5'>  </div>
                <div className='absolute -bottom-8 w-10 h-14 rounded-full  bg-background -left-5'>  </div>
            </div>
            <Accordion type='single' collapsible className='w-full'>
                <AccordionItem value='item-1'>
                    <OfferCard offer={offerFirstData} showTag showingNumber={offersOtherData.length} t={t} />
                    <AccordionContent>
                        <div className='flex flex-col gap-10 mt-10'>
                            {offersOtherData?.map((item, idx) => <OfferCard key={idx} offer={item} t={t} />)}
                        </div>
                    </AccordionContent>
                </AccordionItem>
            </Accordion>
        </Card>
    );
}


const OfferCard = ({ offer, showTag = false, showingNumber = 1, t }: { offer: Offer, showTag?: boolean, showingNumber?: number, t: any }) => {
    const isArabic = useIsArabic()
    const percantCard = (
        <Card className='h-14 sm:h-18 lg:h-24 aspect-5/2 flex flex-col justify-center items-center gap-y-1 bg-transparent relative rounded-2xl'>
            <Button className='rounded-bl-none! rounded-tr-none! rounded-tl-xl! rounded-br-2xl! absolute top-0 left-0 h-6 w-6 sm:w-8 sm:h-8'>
                <FaFire />
            </Button>
            <h1 className='text-xs sm:text-sm lg:text-lg font-bold uppercase'>
                <span className='text-primary font-medium'>{offer.discountPercentage}%</span> {t('off')}
            </h1>
            <div className='px-2.5 md:py-0.5 lg:py-1 bg-foreground/10 max-w-max rounded-full flex justify-center items-center gap-1 md:gap-2'>
                <GiftBox size={16} className='text-yellow-500' />
                +  <h1 className='text-xs lg:text-sm font-medium uppercase'>
                    <span className='text-primary'>{offer.discountPercentage}%</span> {t('off')}
                </h1>
                <IoMdInformationCircleOutline />
            </div>
        </Card>
    );

    const companyData = (
        <div className="flex items-center gap-2">
            <div className="bg-primary3 max-w-max p-2 rounded-full">
                <div className="w-5 md:w-8 xl:w-10 aspect-square relative">
                    <Image src={offer.companyImage || defaultCompanyImg} alt={t('companyImageAlt')} fill className="object-cover" />
                </div>
            </div>
            <h2 className="text-sm sm:text-base md:text-lg xl:text-xl font-semibold">{offer.companyName}</h2>
        </div>
    );

    return (
        <CardContent className={cn('px-0 flex gap-y-4 gap-x-16 flex-col lg:flex-row', !showTag && 'border-t border-white/20 pt-10')}>
            <div className='flex justify-between items-center'>
                <div className='block lg:hidden'>{companyData}</div>
                {percantCard}
            </div>
            <div className='w-full border-b border-white/20 block lg:hidden'></div>
            <div className='flex justify-between items-center w-full h-max'>
                <div className='hidden lg:block'>{companyData}</div>
                <div className='flex items-center gap-3 justify-end ml-auto lg:ml-0'>
                    {showTag && showingNumber > 0 && (
                        <AccordionTrigger hideArrow className='p-0'>
                            <Button variant={'outline'} linearClassName='max-w-max' className='px-1! gap-1'>
                                <TbTagFilled className='text-success rotate-y-180' />
                                {showingNumber}
                                <ChevronDown />
                            </Button>
                        </AccordionTrigger>
                    )}
                    <button className='flex justify-center items-center gap-2 border-2 border-primary px-2 md:px-3 py-1.5 md:py-2 rounded-full border-dashed text-sm md:text-base'>
                        <span className='text-primary font-normal'>{t('code')}</span>
                        <p className='h-7 border-r border-foreground/20'></p>
                        <span className='font-semibold uppercase'>{t('match')}</span>
                        <Copy size={16} />
                    </button>
                </div>
            </div>
        </CardContent>
    );
};
