import React from 'react';
import { ArrowLeft } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Card } from '@/components/ui/card';
import companyImg from '@/assets/companyIcon.png'
import { countries } from '@/data';
import Image from 'next/image';
export default function FirmHeader() {
    const country = countries[0]
    return (
        <div className='space-y-10'>
            <div className='flex items-center gap-2'>
                <Button variant="outline2" size="icon" className="rounded-full">
                    <ArrowLeft className="h-5 w-5" />
                </Button>
                <Button variant="outline" size="default" className="rounded-full"
                    linearClassName='w-max'
                >
                    <Avatar className="w-5 h-5 aspect-square cursor-pointer border-primary/60 border bg-primary">
                        <AvatarImage
                            className="object-cover"
                            src={companyImg.src}
                            alt="Profile"
                        />
                        <AvatarFallback>
                            <p> NA</p>
                        </AvatarFallback>
                    </Avatar>
                    Alpha Futures
                </Button>
            </div>
            <div className="flex items-center justify-between">

                <div className="flex items-center gap-6">


                    <div className="flex gap-4">
                        <Avatar className="w-14 lg:w-20 h-14 lg:h-20 aspect-square cursor-pointer border-primary/60 border p-2 bg-primary">
                            <AvatarImage
                                className="object-cover"
                                src={companyImg.src}
                                alt="Profile"
                            />
                            <AvatarFallback>
                                <p> NA</p>
                            </AvatarFallback>
                        </Avatar>
                        <div className="flex flex-col gap-3">
                            <div>
                                <h1 className="text-3xl font-bold">Alpha Futures</h1>
                            </div>

                            <div className="flex items-center gap-6 text-sm">
                                <div className="flex flex-col">
                                    <span className="text-muted-foreground">CEO</span>
                                    <span className="font-medium">Saul Lokier</span>
                                </div>

                                <div className="h-8 w-px bg-border" />

                                <div className="flex flex-col">
                                    <span className="text-muted-foreground">Country</span>
                                    <div className="flex  gap-1 items-center">
                                          
                                        <div className="w-5 h-3.5 relative">
                                            <Image
                                                src={country.flag || ''}
                                                alt="image"
                                                fill
                                                className="object-cover"
                                            />
                                        </div>
                                        <span className="font-medium">{country.code}</span>
                                    </div>
                                </div>

                                <div className="h-8 w-px bg-border" />

                                <div className="flex flex-col">
                                    <span className="text-muted-foreground">Date Created</span>
                                    <span className="font-medium">Jan 2016</span>
                                </div>

                                <div className="h-8 w-px bg-border" />

                                <div className="flex flex-col">
                                    <span className="text-muted-foreground">Years in Operation</span>
                                    <span className="font-medium">2</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                <Button
                    size={'lg'}
                    className='px-8!'
                >
                    Buy
                </Button>
            </div>
        </div>
    );
}