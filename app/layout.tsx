import type { Metadata } from "next";
import { headers } from "next/headers";
import "./globals.css";

export async function generateMetadata(): Promise<Metadata> {
  const requestHeaders = await headers();
  const host = requestHeaders.get("x-forwarded-host") ?? requestHeaders.get("host") ?? "localhost:3000";
  const protocol = requestHeaders.get("x-forwarded-proto") ?? (host.includes("localhost") ? "http" : "https");
  const origin = `${protocol}://${host}`;
  const basePath = host.endsWith("github.io") ? "/cfo-on-landing" : "";
  const title = "CFO.ON — финансовый директор на аутсорсе";
  const description =
    "Финансовый директор на вашей стороне: управленческий учёт, финансовая модель, cash-flow и решения для роста бизнеса.";

  return {
    title,
    description,
    icons: {
      icon: `${basePath}/favicon.svg`,
      shortcut: `${basePath}/favicon.svg`,
    },
    openGraph: {
      title,
      description,
      type: "website",
      url: `${origin}${basePath}/`,
      images: [{ url: `${origin}${basePath}/og.png`, width: 1734, height: 910, alt: title }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [`${origin}${basePath}/og.png`],
    },
  };
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ru">
      <body>{children}</body>
    </html>
  );
}
