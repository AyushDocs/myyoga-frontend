import type { Metadata } from "next";
import Link from "next/link";
import { Geist, Geist_Mono } from "next/font/google";
import { AuthProvider } from "@/contexts/AuthContext";
import { ToastProvider } from "@/contexts/ToastContext";
import { QueryProvider } from "@/providers/QueryProvider";
import { ToastContainer, Button, ZenAssistant } from "@/components";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "MyYoga - Book 1-on-1 Yoga Sessions",
  description: "Book live 1-on-1 yoga sessions with experienced teachers worldwide",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable}`}>
      <body className="min-h-screen flex flex-col bg-[var(--color-background)] text-[var(--color-text)]">
        <a 
          href="#main-content" 
          className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 z-[100] bg-[var(--color-primary)] text-white px-4 py-2 rounded-lg"
        >
          Skip to main content
        </a>
        <AuthProvider>
          <QueryProvider>
            <ToastProvider>
              <header className="fixed top-0 left-0 right-0 z-50 glass">
                <nav className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between" role="navigation" aria-label="Main navigation">
                  <Link href="/" className="text-2xl font-bold tracking-tighter flex items-center gap-2" aria-label="MyYoga Home">
                    <span className="text-[var(--color-primary)]">My</span>Yoga
                  </Link>
                  <div className="flex items-center gap-4 sm:gap-8">
                    <Link href="/teachers" className="hidden sm:block text-sm font-semibold text-[var(--color-text-muted)] hover:text-[var(--color-primary)] transition-colors">
                      Teachers
                    </Link>
                    <Link href="/bookings" className="hidden sm:block text-sm font-semibold text-[var(--color-text-muted)] hover:text-[var(--color-primary)] transition-colors">
                      My Bookings
                    </Link>
                    <Link href="/admin" className="hidden lg:block text-sm font-semibold text-[var(--color-text-muted)] hover:text-[var(--color-primary)] transition-colors">
                      Admin
                    </Link>
                    <Link href="/login">
                      <Button size="sm" className="shadow-md">Sign In</Button>
                    </Link>
                  </div>
                </nav>
              </header>
              <main id="main-content" className="flex-1 pt-20">{children}</main>
              <footer className="bg-[var(--color-secondary)] border-t border-[var(--color-border)] py-12">
                <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
                  <div className="flex flex-col md:flex-row justify-between items-center gap-8">
                    <div className="text-xl font-bold tracking-tighter">
                      <span className="text-[var(--color-primary)]">My</span>Yoga
                    </div>
                    <div className="flex gap-8 text-sm text-[var(--color-text-muted)]">
                      <Link href="#" className="hover:text-[var(--color-primary)]">About</Link>
                      <Link href="#" className="hover:text-[var(--color-primary)]">Privacy</Link>
                      <Link href="#" className="hover:text-[var(--color-primary)]">Terms</Link>
                      <Link href="#" className="hover:text-[var(--color-primary)]">Contact</Link>
                    </div>
                    <div className="text-sm text-[var(--color-text-muted)]">
                      © 2026 MyYoga. All rights reserved.
                    </div>
                  </div>
                </div>
              </footer>
              <ToastContainer />
              <ZenAssistant />
            </ToastProvider>
          </QueryProvider>
        </AuthProvider>
      </body>
    </html>
  );
}