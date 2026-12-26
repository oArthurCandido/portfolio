import type { Metadata } from "next";
import Header from "@/components/Header";
import "./globals.css";
import { Fraunces, Inter } from "next/font/google";
import Footer from "@/components/Footer";
import { ThemeProvider } from "@/components/providers/theme-provider";
import { Analytics } from "@vercel/analytics/react";
import { i18n } from "@/lib/i18n-config";
import { getDictionary } from "@/lib/get-dictionary";
import { Locale } from "@/lib/i18n-config";
import GoogleAnalytics from "@/lib/GoogleAnalytics";
import HotJar from "@/lib/HotJar";

export async function generateStaticParams() {
  return i18n.locales.map((locale) => ({ lang: locale }));
}

const fraunces = Fraunces({
  subsets: ["latin"],
  style: ["normal", "italic"],
  variable: "--font-fraunces",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const SITE_URL = "https://www.arthurcandido.dev";

export async function generateMetadata(
  props: {
    params: Promise<{ lang: string }>;
  }
): Promise<Metadata> {
  const params = await props.params;
  const lang = params.lang as Locale;
  const dictionary = await getDictionary(lang);
  const ogLocale = lang === "pt" ? "pt_BR" : lang === "fr" ? "fr_FR" : "en_US";

  return {
    metadataBase: new URL(SITE_URL),
    title: dictionary.metadata.title,
    description: dictionary.metadata.description,
    alternates: {
      canonical: `/${lang}`,
      languages: {
        "pt-BR": "/pt",
        en: "/en",
        fr: "/fr",
      },
    },
    openGraph: {
      type: "website",
      url: `${SITE_URL}/${lang}`,
      siteName: "Arthur Candido",
      title: dictionary.metadata.title,
      description: dictionary.metadata.description,
      locale: ogLocale,
    },
    twitter: {
      card: "summary",
      title: dictionary.metadata.title,
      description: dictionary.metadata.description,
    },
  };
}

export default async function RootLayout(
  props: {
    children: React.ReactNode;
    params: Promise<{ lang: string }>;
  }
) {
  const params = await props.params;
  const { children } = props;
  const lang = params.lang as Locale;
  const dictionary = await getDictionary(lang);

  return (
    <html lang={lang === "pt" ? "pt-BR" : lang} suppressHydrationWarning>
      {process.env.GA_TRACKING_ID && (
        <GoogleAnalytics
          GA_TRACKING_ID={process.env.GA_TRACKING_ID as string}
        />
      )}
      <HotJar />
      <body className={`${fraunces.variable} ${inter.variable}`}>
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
          <Header dictionary={dictionary.nav} lang={lang} />
          <main>{children}</main>
          <Footer dictionary={dictionary.footer} />
        </ThemeProvider>
        <Analytics />
      </body>
    </html>
  );
}
