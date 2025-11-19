'use client'
import { TableCell } from '@/components/ui/table';
import { TDummyCompany } from '@/data';
import useIsArabic from '@/hooks/useIsArabic';
import { cn } from '@/lib/utils';
import Image, { StaticImageData } from 'next/image';
import Link from 'next/link';
import React from 'react';

export default function FirmCell({ company }: { company: { slug: string; image: string | StaticImageData; name: string } }) {
    const isArabic = useIsArabic();
    return (
        <TableCell className={cn('sticky left-0 bg-background z-10', isArabic && 'right-0')}>
            <Link href={`/firms/${company.slug}`} className="flex items-center gap-2">
                <div className="bg-primary3 max-w-max p-2 rounded-full">
                    <div className="w-5 xl:w-6 aspect-square relative">
                        <Image src={company.image} alt="image" fill className="object-cover" />
                    </div>
                </div>
                <h2 className="text-base md:text-lg xl:text-xl font-semibold">{company.name}</h2>
            </Link>
        </TableCell>
    );
}