import React from 'react';
import SectionTitle from '../Global/SectionTitle';
import {
    Accordion,
    AccordionContent,
    AccordionItem,
    AccordionTrigger,
} from '@/components/ui/accordion';
import LinearBorder from '../Global/LinearBorder';
export default function FAQ() {
    const questions = [
        {
            id: 'item-1',
            question: 'How do I upload documents to the site to receive loyalty points?',
            answer: 'To upload documents and earn loyalty points, navigate to your account dashboard and look for the "Upload Documents" section. Select the files you wish to upload, ensure they meet the required format and size specifications, and submit them for review. Once approved, your loyalty points will be credited to your account.'
        },
        {
            id: 'item-2',
            question: 'Are you a Prop Firm?',
            answer: 'Yes, we are a proprietary trading firm that provides funding to qualified traders. We offer evaluation programs where traders can demonstrate their skills and, upon successful completion, receive capital to trade with while sharing in the profits.'
        },
        {
            id: 'item-3',
            question: 'How do I use and apply the promo codes on the site?',
            answer: 'To use a promo code, proceed to the checkout page when making a purchase or signing up for a service. Look for the "Promo Code" or "Discount Code" field, enter your code exactly as provided, and click "Apply". The discount will be reflected in your total before you complete the transaction.'
        },
        {
            id: 'item-4',
            question: "I'm a firm, how do I get listed on Propfirmmatch.com?",
            answer: 'To get your firm listed on Propfirmmatch.com, please visit our "List Your Firm" page or contact our partnerships team directly. You will need to provide information about your firm, including your evaluation programs, profit splits, and trading rules. Our team will review your application and guide you through the listing process.'
        },
        {
            id: 'item-5',
            question: 'How do I redeem an account if I have a specific amount of loyalty points?',
            answer: 'To redeem your loyalty points, go to your account dashboard and navigate to the "Loyalty Points" or "Rewards" section. Browse the available redemption options, select the account or reward you wish to claim, and confirm that you have sufficient points. The redemption will be processed and you will receive confirmation details.'
        },
        {
            id: 'item-6',
            question: 'How do I become an affiliate?',
            answer: 'To join our affiliate program, visit the "Affiliate Program" page on our website and complete the registration form. Provide information about how you plan to promote our services. Once approved, you will receive a unique affiliate link and access to marketing materials. You will earn commissions for each referral that completes a qualifying action.'
        },
        {
            id: 'item-7',
            question: 'Do you have a firm that accepting HFT?',
            answer: 'Yes, we have several prop firms in our network that accept High-Frequency Trading (HFT) strategies. Please use our search filters to find firms that specifically allow HFT, or contact our support team for personalized recommendations based on your trading style and requirements.'
        },
        {
            id: 'item-8',
            question: 'Are all the prop firms listed on your site reliable?',
            answer: 'We conduct thorough due diligence on all firms before listing them on our platform. However, we recommend that users conduct their own research as well. Read reviews, check the firm\'s track record, understand their terms and conditions, and start with smaller accounts if you\'re uncertain. While we strive to list only reputable firms, trading always carries risk.'
        }
    ];
    return (
        <div className=' space-y-12'>
            <SectionTitle
                title="FAQ"
                subtitle=" Need help or more information? Check out these frequently asked questions to get quick and useful answers."
                subtitleClass='max-w-xl'

            />
            <LinearBorder
                className='rounded-xl w-full max-w-3xl mx-auto overflow-visible'
                className2='rounded-xl  relative overflow-visible'
            >

                <div className="p-5 bg-background relative rounded-xl">
                    <div className='absolute w-50 aspect-square bg-primary/40 blur-[80px] -left-10 -top-30 '></div>
                    <h2 className="text-2xl font-bold mb-6 relative">Common Questions</h2>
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