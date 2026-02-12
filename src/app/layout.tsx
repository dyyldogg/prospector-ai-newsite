import type { Metadata } from "next";
import { DM_Sans, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const dmSans = DM_Sans({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Prospector AI | AI-Powered Lead Enrichment for Real Estate",
  description: "Transform your real estate prospecting with AI-powered lead enrichment. Get verified property data, owner contact info, and equity insights for Los Angeles and beyond.",
  keywords: "real estate leads, lead enrichment, property data, Los Angeles real estate, prospecting software",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${dmSans.variable} ${jetbrainsMono.variable} antialiased bg-[#0c0f14] text-stone-100`}>
        <header className="fixed top-0 left-0 right-0 z-50 border-b border-[#1e293b]/50 bg-[#0c0f14]/95 backdrop-blur-md">
          <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
            <a href="/" className="text-xl font-bold tracking-tight">
              Prospector<span className="text-amber-500/90">AI</span>
            </a>
            <div className="hidden items-center gap-8 md:flex">
              <a href="/#features" className="text-sm text-stone-400 hover:text-amber-500/90 transition-colors">Features</a>
              <a href="/#pricing" className="text-sm text-stone-400 hover:text-amber-500/90 transition-colors">Pricing</a>
              <a href="/about" className="text-sm text-stone-400 hover:text-amber-500/90 transition-colors">About</a>
              <a href="/contact" className="text-sm text-stone-400 hover:text-amber-500/90 transition-colors">Contact</a>
              <a href="/contact" className="rounded-lg bg-amber-500/20 px-4 py-2 text-sm font-medium text-amber-400 hover:bg-amber-500/30 transition-colors">
                Get Started
              </a>
            </div>
          </nav>
        </header>
        <main>{children}</main>
        <footer className="border-t border-[#1e293b]/50 bg-[#0a0d12]">
          <div className="mx-auto max-w-6xl px-6 py-12">
            <div className="flex flex-col gap-8 md:flex-row md:items-start md:justify-between">
              <div>
                <span className="text-lg font-bold">Prospector<span className="text-amber-500/90">AI</span></span>
                <p className="mt-2 max-w-xs text-sm text-stone-500">
                  555 W 5th St, Suite 3400<br />
                  Los Angeles, CA 90013
                </p>
                <p className="mt-1 text-sm text-stone-500">
                  <a href="mailto:contact@prospector-ai.com" className="hover:text-amber-500/90 transition-colors">contact@prospector-ai.com</a>
                </p>
              </div>
              <div className="flex gap-12">
                <div>
                  <h4 className="text-xs font-semibold uppercase tracking-wider text-stone-500">Company</h4>
                  <ul className="mt-3 space-y-2">
                    <li><a href="/about" className="text-sm text-stone-400 hover:text-stone-200 transition-colors">About Us</a></li>
                    <li><a href="/contact" className="text-sm text-stone-400 hover:text-stone-200 transition-colors">Contact</a></li>
                    <li><a href="/#features" className="text-sm text-stone-400 hover:text-stone-200 transition-colors">Features</a></li>
                  </ul>
                </div>
                <div>
                  <h4 className="text-xs font-semibold uppercase tracking-wider text-stone-500">Legal</h4>
                  <ul className="mt-3 space-y-2">
                    <li><a href="/privacy" className="text-sm text-stone-400 hover:text-stone-200 transition-colors">Privacy Policy</a></li>
                    <li><a href="/terms" className="text-sm text-stone-400 hover:text-stone-200 transition-colors">Terms of Service</a></li>
                  </ul>
                </div>
              </div>
            </div>
            <p className="mt-12 border-t border-[#1e293b]/50 pt-8 text-center text-xs text-stone-600">
              © {new Date().getFullYear()} Prospector AI. All rights reserved.
            </p>
          </div>
        </footer>
      </body>
    </html>
  );
}
