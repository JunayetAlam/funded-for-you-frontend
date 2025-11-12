import React from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { CheckCircle2 } from 'lucide-react';
import LinearBorder from '../Global/LinearBorder';
import SectionTitle from '../Global/SectionTitle';
import BatIcon from '../Global/Icons/BatIcon';

export default function HowItWorks() {
    const steps = [
        {
            number: "01",
            text: "Use our search and compare tools to find your preferred firm and challenge."
        },
        {
            number: "02",
            text: "Click \"Buy\" for your selected challenge."
        },
        {
            number: "03",
            text: "Provide your email address."
        },
        {
            number: "04",
            text: "Click Proceed to Checkout."
        },
        {
            number: "05",
            text: "Complete the purchase on the firm's page."
        },
        {
            number: "06",
            text: "To earn loyalty points, create an account or log in and upload your order confirmation. Points will be credited within 48 hours."
        }
    ];

    return (
        <div className="min-h-screen bg-background p-8">
            <div className="max-w-3xl mx-auto space-y-8">
                <SectionTitle
                    title='How It Works'
                    subtitle='Find the firm that matches your goals, with verified insights and easy comparisons'
                />

                <div className="relative">
                    {steps.map((step, index) => (
                        <div key={step.number} className="relative flex gap-3 pb-5 items-center">
                            {index < steps.length - 1 && (
                                <div className="absolute left-5 top-[30px] bottom-0 border-r-2 border-primary border-dashed bg-border h-full" />
                            )}

                            <LinearBorder className='max-h-max'>
                                <div className="relative flex h-10 w-10 shrink-0 items-center justify-center rounded-full border bg-background">
                                    <span className="text-sm font-semibold">{step.number}</span>
                                </div>
                            </LinearBorder>
                            <div className='flex gap-2 items-center'>
                                <BatIcon />
                                <div className="flex-1 ">
                                    <div className="flex items-center gap-1 ">
                                        {/* <CheckCircle2 className="h-4 w-4 text-primary" /> */}
                                        <p className="text-sm md:text-base leading-relaxed font-semibold">{step.text}</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}