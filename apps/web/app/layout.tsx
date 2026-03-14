import type { Metadata } from "next";
import { Instrument_Sans, JetBrains_Mono, Space_Grotesk } from "next/font/google";

import { AppProviders } from "@/components/providers/app-providers";
import { env } from "@/lib/env";
import { getServerI18n } from "@/lib/i18n/server";

import "./globals.css";

const display = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"]
});

const sans = Instrument_Sans({
  variable: "--font-instrument-sans",
  subsets: ["latin"]
});

const mono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"]
});

export async function generateMetadata(): Promise<Metadata> {
  const { messages } = await getServerI18n();

  return {
    metadataBase: new URL(env.APP_URL),
    title: {
      default: messages.meta.titleDefault,
      template: messages.meta.titleTemplate
    },
    description: messages.meta.description,
    openGraph: {
      title: messages.meta.titleDefault,
      description: messages.meta.description,
      type: "website"
    },
    twitter: {
      card: "summary_large_image",
      title: messages.meta.titleDefault,
      description: messages.meta.description
    }
  };
}

export default async function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const { locale, messages } = await getServerI18n();

  return (
    <html lang={locale} suppressHydrationWarning>
      <body className={`${display.variable} ${sans.variable} ${mono.variable} font-sans antialiased`}>
        <AppProviders locale={locale} messages={messages}>
          {children}
        </AppProviders>
      </body>
    </html>
  );
}
