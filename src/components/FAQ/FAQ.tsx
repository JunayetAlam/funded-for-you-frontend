import { getTranslations } from "next-intl/server";
import SectionTitle from '../Global/SectionTitle';
import {
    Accordion,
    AccordionContent,
    AccordionItem,
    AccordionTrigger,
} from '@/components/ui/accordion';
import LinearBorder from '../Global/LinearBorder';

export default async function FAQ() {
    const t = await getTranslations('FAQ');

    // Prepare data from translations
    const questions = [
        {
            id: 'item-1',
            question: t('q1.question'),
            answer: t('q1.answer'),
        },
        {
            id: 'item-2',
            question: t('q2.question'),
            answer: t('q2.answer'),
        },
        {
            id: 'item-3',
            question: t('q3.question'),
            answer: t('q3.answer'),
        },
        {
            id: 'item-4',
            question: t('q4.question'),
            answer: t('q4.answer'),
        },
        {
            id: 'item-5',
            question: t('q5.question'),
            answer: t('q5.answer'),
        },
        {
            id: 'item-6',
            question: t('q6.question'),
            answer: t('q6.answer'),
        },
        {
            id: 'item-7',
            question: t('q7.question'),
            answer: t('q7.answer'),
        },
        {
            id: 'item-8',
            question: t('q8.question'),
            answer: t('q8.answer'),
        },
    ];

    return (
        <div className='space-y-12'>
            <SectionTitle
                title={t('title')}
                subtitle={t('subtitle')}
                subtitleClass='max-w-xl'
            />

            <LinearBorder
                className='rounded-xl w-full max-w-3xl mx-auto overflow-visible'
                className2='rounded-xl relative overflow-visible'
            >
                <div className="p-5 bg-background relative rounded-xl">
                    <div className='absolute w-50 aspect-square bg-primary/40 blur-[80px] -left-10 -top-30'></div>

                    <h2 className="text-2xl font-bold mb-6 relative">
                        {t('commonQuestions')}
                    </h2>

                    <Accordion type="single" collapsible className="w-full space-y-3">
                        {questions.map((item) => (
                            <AccordionItem key={item.id} value={item.id}>
                                <AccordionTrigger className="text-left">
                                    {item.question}
                                </AccordionTrigger>
                                <AccordionContent>
                                    {item.answer}
                                </AccordionContent>
                            </AccordionItem>
                        ))}
                    </Accordion>
                </div>
            </LinearBorder>
        </div>
    );
}
