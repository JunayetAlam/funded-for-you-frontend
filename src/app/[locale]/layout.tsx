import { NextIntlClientProvider, hasLocale } from 'next-intl';
import { notFound } from 'next/navigation';
import { routing } from '@/i18n/routing';
import type { Metadata } from "next";
import { Montserrat } from "next/font/google";
import "@/styles/globals.css";
import Footer from "@/components/Global/Footer";
import { Providers } from "./providers";
import { ThemeProvider } from "@/components/Global/them-provider";
import SetTheme from "@/components/Global/SetTheme";
import TopGradient from "@/components/Global/TopGradient";
import { getMessages } from 'next-intl/server';
const montserrat = Montserrat({
    variable: "--font-montserrat",
    weight: ['100', '300', '200', '400', '500', '600', '700', '800', '900'],
    subsets: ['latin']
});
type Props = {
    children: React.ReactNode;
    params: Promise<{ locale: string }>;
};
export const metadata: Metadata = {
    title: "Funded ",
    description: "Template",
};

export default async function RootLayout({ children, params }: Props) {
    const { locale } = await params;
 
    if (!hasLocale(routing.locales, locale)) {
        notFound();
    }
    return (
        <html dir={locale === 'ar' ? 'rtl' : 'ltr'} lang={locale}>
            <body className={`${montserrat.variable} relative`}>
                <TopGradient
                    className='absolute top-0 left-0 w-full flex justify-center items-center z-10'
                />
                <ThemeProvider>
                    <Providers>

                        <NextIntlClientProvider>
                            {children}
                        </NextIntlClientProvider>
                        <Footer />
                        <SetTheme />
                    </Providers>
                </ThemeProvider>

            </body>
        </html>
    );
}