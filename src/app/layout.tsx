import type { Metadata } from "next";
import { Montserrat } from "next/font/google";
import "../styles/globals.css";
import Navbar from "@/components/Global/Navbar/Navbar";
import Footer from "@/components/Global/Footer";
import { Providers } from "./providers";
import { ThemeProvider } from "@/components/Global/them-provider";
import SetTheme from "@/components/Global/SetTheme";
import TopGradient from "@/components/Global/TopGradient";

const montserrat = Montserrat({
    variable: "--font-montserrat",
    weight: ['100', '300', '200', '400', '500', '600', '700', '800', '900'],
    subsets: ['latin']
});

export const metadata: Metadata = {
    title: "Funded ",
    description: "Template",
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="en">
            <body className={`${montserrat.variable} relative`}>
                <TopGradient
                    className='absolute top-0 left-0 w-full flex justify-center items-center z-10'
                />
                <ThemeProvider>
                    <Providers>

                        {children}
                        <Footer />
                        <SetTheme />
                    </Providers>
                </ThemeProvider>

            </body>
        </html>
    );
}