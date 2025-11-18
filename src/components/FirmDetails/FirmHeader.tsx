import React from "react";
import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import Image from "next/image";
import companyImg from "@/assets/companyIcon.png";
import { countries } from "@/data";
import { getTranslations } from "next-intl/server";

export default async function FirmHeader() {
    const t = await getTranslations('FirmHeader');
    const country = countries[20];

    return (
        <div className="space-y-8">
            {/* Top Row */}
            <div className="flex items-center gap-2">
                <Button variant="outline2" size="icon" className="rounded-full">
                    <ArrowLeft className="h-5 w-5" />
                </Button>

                <Button
                    variant="outline"
                    size="default"
                    className="rounded-full flex items-center gap-2"
                    linearClassName="w-max"
                >
                    <Avatar className="w-5 h-5 aspect-square cursor-pointer border border-primary/60 bg-primary">
                        <AvatarImage src={companyImg.src} alt="Profile" />
                        <AvatarFallback>NA</AvatarFallback>
                    </Avatar>
                    {t('companyName')}
                </Button>
            </div>

            {/* Main Content */}
            <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
                {/* Left Section */}
                <div className="flex items-start flex-col sm:flex-row gap-4 sm:gap-6">
                    {/* Company Avatar */}
                    <div className="flex gap-2 items-center">
                        <Avatar className="w-10 h-10 sm:w-16 sm:h-16 lg:w-20 lg:h-20 border border-primary/60 bg-primary p-2">
                            <AvatarImage src={companyImg.src} alt="Profile" />
                            <AvatarFallback>NA</AvatarFallback>
                        </Avatar>
                         <h1 className="text-2xl sm:text-3xl font-bold block sm:hidden">{t('companyName')}</h1>
                    </div>

                    {/* Company Info */}
                    <div className="flex flex-col gap-3">
                        <h1 className="text-2xl sm:text-3xl font-bold hidden sm:block">{t('companyName')}</h1>

                        {/* Details */}
                        <div className="flex flex-wrap items-center gap-6 text-sm">
                            {/* CEO */}
                            <div className="flex flex-col">
                                <span className="text-muted-foreground">{t('labels.ceo')}</span>
                                <span className="font-medium">{t('ceoName')}</span>
                            </div>

                            <div className="hidden sm:block h-8 w-px bg-border" />

                            {/* Country */}
                            <div className="flex flex-col">
                                <span className="text-muted-foreground">{t('labels.country')}</span>
                                <div className="flex items-center gap-1">
                                    <div className="w-5 h-3.5 relative">
                                        <Image
                                            src={country.flag || ''}
                                            alt="flag"
                                            fill
                                            className="object-cover rounded-sm"
                                        />
                                    </div>
                                    <span className="font-medium">{country.code}</span>
                                </div>
                            </div>

                            <div className="hidden sm:block h-8 w-px bg-border" />

                            {/* Date Created */}
                            <div className="flex flex-col">
                                <span className="text-muted-foreground">{t('labels.dateCreated')}</span>
                                <span className="font-medium">{t('creationDate')}</span>
                            </div>

                            <div className="hidden sm:block h-8 w-px bg-border" />

                            {/* Years in Operation */}
                            <div className="flex flex-col">
                                <span className="text-muted-foreground">
                                    {t('labels.yearsInOperation')}
                                </span>
                                <span className="font-medium">{t('yearsOperation')}</span>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Right Button */}
                <Button size="lg" className="px-8">
                    {t('buyButton')}
                </Button>
            </div>
        </div>
    );
}