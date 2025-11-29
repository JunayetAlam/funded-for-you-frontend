<<<<<<< HEAD
=======
import { NextIntlClientProvider, hasLocale } from "next-intl";
import { notFound } from "next/navigation";
import { routing } from "@/i18n/routing";
import type { Metadata } from "next";
import { Montserrat } from "next/font/google";
import "@/styles/globals.css";
import Footer from "@/components/Global/Footer";
import { Providers } from "./providers";
import { ThemeProvider } from "@/components/Global/them-provider";
>>>>>>> bee5716531f238b8ba89fa976e0836b8653408a9
import SetTheme from "@/components/Global/SetTheme";
import { ThemeProvider } from "@/components/Global/them-provider";
import TopGradient from "@/components/Global/TopGradient";
<<<<<<< HEAD
import { routing } from "@/i18n/routing";
import "@/styles/globals.css";
import type { Metadata } from "next";
import { NextIntlClientProvider, hasLocale } from "next-intl";
import { getMessages } from "next-intl/server";
import { Montserrat } from "next/font/google";
import { notFound } from "next/navigation";
import { Providers } from "./providers";
=======
import { getMessages } from "next-intl/server";
import NotificationToast from "@/components/Global/Toast/NotificationToast";
>>>>>>> bee5716531f238b8ba89fa976e0836b8653408a9

const montserrat = Montserrat({
  variable: "--font-montserrat",
  weight: ["100", "200", "300", "400", "500", "600", "700", "800", "900"],
  subsets: ["latin"],
});

type Props = {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
};

export const metadata: Metadata = {
  title: "Funded",
  description: "Template",
};

export default async function RootLayout({ children, params }: Props) {
  const { locale } = await params;

  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }

  // Load messages for the current locale
  const messages = await getMessages({ locale });

  return (
    <html
      dir={locale === "ar" ? "rtl" : "ltr"}
      lang={locale}
<<<<<<< HEAD
      suppressHydrationWarning>
=======
      suppressHydrationWarning
    >
>>>>>>> bee5716531f238b8ba89fa976e0836b8653408a9
      <body className={`${montserrat.variable} relative`}>
        <TopGradient className="absolute top-0 left-0 w-full flex justify-center items-center z-10" />
        <ThemeProvider>
          <Providers>
            {/* Provide locale and messages */}
            <NextIntlClientProvider locale={locale} messages={messages}>
              {children}
            </NextIntlClientProvider>
            <SetTheme />
          </Providers>
        </ThemeProvider>
      </body>
    </html>
  );
}
