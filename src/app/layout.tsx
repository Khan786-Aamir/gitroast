import type { Metadata } from "next";
import { Inter, JetBrains_Mono, Lora } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import { ToastProvider } from "@/components/ToastProvider";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const lora = Lora({
  subsets: ["latin"],
  variable: "--font-lora",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

function resolveAppUrl(): string {
  const configured =
    process.env.NEXT_PUBLIC_APP_URL?.trim() ||
    process.env.VERCEL_PROJECT_PRODUCTION_URL?.trim() ||
    process.env.VERCEL_URL?.trim();

  if (!configured) return "http://localhost:3000";
  if (/^https?:\/\//i.test(configured)) return configured;
  return `https://${configured}`;
}

const appUrl = resolveAppUrl();

export const metadata: Metadata = {
  metadataBase: new URL(appUrl),
  title: {
    default: "GitRoast — AI-Powered GitHub Profile Roast & Developer Analysis",
    template: "%s | GitRoast",
  },
  description:
    "Enter any GitHub username and get a brutally honest, hilarious AI roast based on public repositories, languages, README quality, and commit habits.",
  keywords: [
    "GitHub roast",
    "GitRoast",
    "AI GitHub profile analyzer",
    "developer roast",
    "GitHub stats",
    "commit habits",
  ],
  openGraph: {
    type: "website",
    locale: "en_US",
    url: appUrl,
    siteName: "GitRoast",
    title: "GitRoast — Your GitHub Profile Deserves A Roast 🔥",
    description:
      "AI analyzes your coding habits and gives you a brutally honest developer roast.",
    images: [
      {
        url: "/api/og?username=torvalds&score=94&headline=Writes%20an%20entire%20OS%20because%20nobody%20else%20could%20be%20trusted&personality=Kernel%20Overlord&mode=savage",
        width: 1200,
        height: 630,
        alt: "GitRoast AI GitHub Profile Roast",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "GitRoast — Your GitHub Profile Deserves A Roast 🔥",
    description:
      "AI analyzes your coding habits and gives you a brutally honest developer roast.",
    images: [
      "/api/og?username=torvalds&score=94&headline=Writes%20an%20entire%20OS%20because%20nobody%20else%20could%20be%20trusted&personality=Kernel%20Overlord&mode=savage",
    ],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${lora.variable} ${jetbrainsMono.variable}`}
    >
      <body className="min-h-screen bg-cream-100 font-sans text-ink-900 antialiased selection:bg-cream-200 selection:text-saffron-700">
        {/* Warm Subtle Background Accents */}
        <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
          <div className="bg-warm-dots absolute inset-0 opacity-60" />
          <div className="absolute -top-36 left-1/2 h-[440px] w-[760px] -translate-x-1/2 rounded-full bg-[#fef0db]/90 blur-[110px]" />
          <div className="absolute bottom-[-140px] right-[-100px] h-[360px] w-[360px] rounded-full bg-amber-100/70 blur-[110px]" />
        </div>

        <ToastProvider>{children}</ToastProvider>
        <Analytics />
      </body>
    </html>
  );
}
