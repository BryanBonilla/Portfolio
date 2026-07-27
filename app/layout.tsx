import type { Metadata } from "next";

// Self-hosted fonts (no external network calls at build or runtime).
import "@fontsource/inter/400.css";
import "@fontsource/inter/500.css";
import "@fontsource/inter/600.css";
import "@fontsource/inter/700.css";
import "@fontsource/cinzel/400.css";
import "@fontsource/cinzel/600.css";
import "@fontsource/cinzel/700.css";
import "@fontsource/cinzel/900.css";
import "@fontsource/jetbrains-mono/400.css";
import "@fontsource/jetbrains-mono/500.css";
import "@fontsource/jetbrains-mono/600.css";

import "./globals.css";
import { themeInitScript } from "@/lib/themeScript";
import { Providers } from "@/components/Providers";

export const metadata: Metadata = {
  title: "Bryan Bonilla — Full-Stack Software Engineer",
  description:
    "Portfolio of Bryan Gersain Bonilla Nandayapa, Full-Stack Software Engineer based in Querétaro, México. Python, TypeScript, React/Next.js, AWS.",
  metadataBase: new URL("https://bryanbonilla.dev"),
  openGraph: {
    title: "Bryan Bonilla — Full-Stack Software Engineer",
    description:
      "4+ years building full-stack software. Python, TypeScript, React/Next.js, AWS.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        {/* Sets data-theme before hydration to avoid a flash of the wrong palette. */}
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body className="bg-ink font-body text-mist antialiased selection:bg-gold/30 selection:text-foam transition-colors duration-300">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
