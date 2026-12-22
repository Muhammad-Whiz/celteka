import type { Metadata } from "next";
import { Geist, Fraunces } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";
import { ThemeProvider } from "@/components/site/theme-provider";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
  display: "swap",
  axes: ["opsz", "SOFT"],
});

export const metadata: Metadata = {
  title: "Celteka — Where Latvia Connects | Market, Transport & Discovery",
  description:
    "Celteka is Latvia's local community, gathered in one place — a living market, shared journeys, and the slow art of exploring Latvia. Like the ceļteka plant that grows along every path, we connect what's near.",
  keywords: [
    "Celteka",
    "Ceļteka",
    "Latvia",
    "Latvija",
    "local community",
    "marketplace",
    "public transport Latvia",
    "ridesharing",
    "explore Latvia",
    "Latgale",
    "Rēzekne",
  ],
  authors: [{ name: "Celteka" }],
  openGraph: {
    title: "Celteka — Where Latvia Connects",
    description:
      "Local community in one place — market, shared journeys, and exploring Latvia.",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Celteka — Where Latvia Connects",
    description:
      "Local community in one place — market, shared journeys, and exploring Latvia.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${fraunces.variable} font-sans antialiased bg-background text-foreground`}
      >
        <ThemeProvider
          attribute="class"
          defaultTheme="light"
          enableSystem={false}
          disableTransitionOnChange
        >
          {children}
          <Toaster />
        </ThemeProvider>
      </body>
    </html>
  );
}
