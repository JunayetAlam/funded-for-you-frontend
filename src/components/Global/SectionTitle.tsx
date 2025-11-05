import React from 'react';

export default function SectionTitle({ title, subtitle }: { title: string, subtitle: string }) {
    return (
        <div className='text-center flex justify-center items-center flex-col gap-3'>
            <h1 className='font-bold text-3xl lg:text-4xl xl:text-5xl'>{title}</h1>
            <p className='text-sm md:text-sm text-foreground/80 max-w-3xl'>{subtitle}</p>
        </div>
    );
}