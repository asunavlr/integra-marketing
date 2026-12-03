import type { Metadata } from "next";
import { Fraunces, Manrope } from "next/font/google";
import "./globals.css";

// Fraunces em eixo variável (sem `weight`): permite animar 'wght' via
// font-variation-settings no hover dos links do nav.
const display = Fraunces({
  variable: "--v2-display",
  subsets: ["latin"],
  style: ["normal", "italic"],
});

const corpo = Manrope({
  variable: "--v2-corpo",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://integra-marketing.vercel.app"),
  title: "Íntegra Consultoria de Marketing",
  description:
    "Não basta ser bom. O mercado precisa saber que você é bom. Captação de conteúdo, vídeos, tráfego pago e identidade visual.",
  openGraph: {
    title: "Íntegra Consultoria de Marketing",
    description:
      "Não basta ser bom. O mercado precisa saber que você é bom. Captação de conteúdo, vídeos, tráfego pago e identidade visual.",
    type: "website",
    locale: "pt_BR",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="pt-BR" className={`${display.variable} ${corpo.variable}`}>
      <body>{children}</body>
    </html>
  );
}
