import type { Metadata } from "next";
import { notFound } from "next/navigation";
import "@fontsource/be-vietnam-pro/400.css";
import "@fontsource/be-vietnam-pro/500.css";
import "@fontsource/be-vietnam-pro/600.css";
import "@fontsource/be-vietnam-pro/700.css";
import { dictionaries, isLocale, locales, profile } from "@/lib/content";
import "../globals.css";

export const dynamicParams = false;

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export async function generateMetadata({ params }: LayoutProps<"/[locale]">): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();

  return {
    title: `${profile.name} · ${dictionaries[locale].hero.role}`,
    description: dictionaries[locale].meta,
    icons: {
      icon: { url: "/nimbus-mark.png", type: "image/png", sizes: "192x192" },
      apple: { url: "/nimbus-mark.png", sizes: "192x192" },
    },
    alternates: { languages: { en: "/en", vi: "/vi", "x-default": "/en" } },
  };
}

export default async function LocaleLayout({ children, params }: LayoutProps<"/[locale]">) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();

  return (
    <html lang={locale} data-scroll-behavior="smooth">
      <body>{children}</body>
    </html>
  );
}
