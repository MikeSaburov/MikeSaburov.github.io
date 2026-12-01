import type { Metadata, Viewport } from "next";
import "@fontsource-variable/inter";
import "@fontsource-variable/jetbrains-mono";
import "./globals.css";
import { BackgroundGrid } from "@/components/BackgroundGrid";
import { site } from "@/lib/content";

/** Адрес сайта. Меняется в одном месте — здесь. */
const SITE_URL = "https://mikesaburov.github.io";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${site.name} — ${site.title}`,
    template: `%s — ${site.name}`,
  },
  description:
    "Инженер с опытом защиты корпоративной инфраструктуры (152-ФЗ, СКУД, видеонаблюдение), администрирования Linux-серверов, настройки сетей и контейнеризации. Строю отказоустойчивые системы и автоматизирую рутину.",
  authors: [{ name: site.name, url: site.github }],
  creator: site.name,
  keywords: [
    "DevOps",
    "системный администратор",
    "информационная безопасность",
    "Linux",
    "Docker",
    "Nginx",
    "Zabbix",
    "MikroTik",
    "152-ФЗ",
    "Южно-Сахалинск",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    type: "profile",
    locale: "ru_RU",
    url: "/",
    siteName: site.name,
    title: `${site.name} — ${site.title}`,
    description: site.tagline,
    images: [
      {
        url: "/og.png",
        width: 1200,
        height: 630,
        alt: `${site.name} — ${site.title}`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${site.name} — ${site.title}`,
    description: site.tagline,
    images: ["/og.png"],
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f3f6fa" },
    { media: "(prefers-color-scheme: dark)", color: "#090d16" },
  ],
  width: "device-width",
  initialScale: 1,
};

/**
 * Скрипт выполняется до отрисовки страницы (в <head>), поэтому тема
 * применяется сразу и без белой вспышки. Если выбора ещё нет — берём
 * системную настройку, при её отсутствии считаем тёмную темой по умолчанию.
 */
const themeInitScript = `(function(){try{var s=localStorage.getItem("theme");if(s!=="light"&&s!=="dark"){s=window.matchMedia("(prefers-color-scheme: light)").matches?"light":"dark";}document.documentElement.dataset.theme=s;}catch(e){document.documentElement.dataset.theme="dark";}})();`;

/** Структурированные данные: поисковик понимает, чья это страница. */
const personSchema = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: site.name,
  jobTitle: site.title,
  description: site.tagline,
  url: `${SITE_URL}/`,
  email: `mailto:${site.email}`,
  sameAs: [site.github],
  address: {
    "@type": "PostalAddress",
    addressLocality: "Южно-Сахалинск",
    addressCountry: "RU",
  },
  knowsAbout: [
    "Информационная безопасность",
    "Linux",
    "Docker",
    "Nginx",
    "Сети",
    "152-ФЗ",
    "DevOps",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    // suppressHydrationWarning: атрибут data-theme выставляет скрипт до React,
    // иначе React ругается на расхождение разметки.
    <html lang="ru" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(personSchema).replace(/</g, "\\u003c"),
          }}
        />
        {/* Без JavaScript анимации появления не запустятся и блоки остались бы
            прозрачными. Этот стиль возвращает их в видимое состояние. */}
        <noscript>
          <style>{`[data-reveal]{opacity:1!important;transform:none!important}`}</style>
        </noscript>
      </head>
      <body className="min-h-dvh antialiased">
        <BackgroundGrid />
        <a className="skip-link" href="#profile">
          Перейти к содержимому
        </a>
        {children}
      </body>
    </html>
  );
}
