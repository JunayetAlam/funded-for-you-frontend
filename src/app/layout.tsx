import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "../styles/globals.css";
import Navbar from "@/components/Global/Navbar";
import Footer from "@/components/Global/Footer";
import { Providers } from "./providers";
import { ThemeProvider } from "@/components/Global/them-provider";

const inter = Inter({
    variable: "--font-inter",
    weight: ['100', '300', '200', '400', '500', '600', '700', '800', '900'],
    subsets: ['latin']
});

export const metadata: Metadata = {
    title: "Junayet",
    description: "Template",
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="en">
            <body className={`${inter.variable} `}>
                <ThemeProvider>
                    <Providers>
                        {children}
                    </Providers>
                </ThemeProvider>

            </body>
        </html>
    );
}