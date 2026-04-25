'use client';

import Link from 'next/link';
import { Container, Card } from '@/components';

export default function Home() {
  return (
    <Container size="xl">
      <section className="relative py-24 px-8 rounded-[3rem] overflow-hidden mb-16 group">
        <div 
          className="absolute inset-0 bg-cover bg-center transition-transform duration-1000 group-hover:scale-105" 
          style={{ backgroundImage: 'url("/hero-bg.png")' }} 
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[var(--color-secondary)]/95 via-[var(--color-secondary)]/60 to-transparent" />
        
        <div className="relative z-10 max-w-2xl">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[var(--color-primary)]/10 text-[var(--color-primary)] text-sm font-bold mb-6 animate-fade-in">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[var(--color-primary)] opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-[var(--color-primary)]"></span>
            </span>
            Live 1-on-1 Sessions
          </div>
          
          <h1 className="text-5xl sm:text-7xl font-black mb-8 leading-[1.1] tracking-tight text-[var(--color-text)]">
            Find Your <span className="text-[var(--color-primary)]">Zen</span>,<br /> 
            Anywhere.
          </h1>
          
          <p className="text-xl text-[var(--color-text-muted)] mb-12 leading-relaxed max-w-lg">
            Connect with world-class instructors for personalized yoga sessions tailored to your body and mind.
          </p>
          
          <div className="flex gap-6 items-center flex-wrap">
            <Link 
              href="/teachers" 
              className="px-10 py-5 text-lg font-black rounded-2xl bg-[var(--color-primary)] text-white shadow-2xl shadow-[var(--color-primary)]/30 hover:bg-[var(--color-primary-dark)] hover:-translate-y-1 transition-all active:scale-95"
            >
              Start Practice
            </Link>
            <Link 
              href="/teachers/aaaaaaa1-aaaa-aaaa-aaaa-aaaaaaaaaaaa/coach" 
              className="group flex items-center gap-3 px-8 py-5 text-lg font-bold rounded-2xl border-2 border-[var(--color-primary)]/20 hover:border-[var(--color-primary)] text-[var(--color-text)] transition-all bg-white/40 glass"
            >
              <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-[var(--color-primary)] to-[var(--color-primary-light)] flex items-center justify-center text-white shadow-lg group-hover:rotate-12 transition-transform">
                ✨
              </div>
              Try AI Coach
            </Link>
          </div>
        </div>
      </section>

      <section className="py-16">
        <h2 className="text-2xl font-semibold text-center mb-8 text-[var(--color-text)]">
          How It Works
        </h2>
        <div className="grid md:grid-cols-3 gap-6">
          <Card className="text-center">
            <div className="w-12 h-12 mx-auto mb-4 rounded-full bg-[var(--color-primary)] text-white flex items-center justify-center text-xl font-bold">
              1
            </div>
            <h3 className="text-lg font-semibold mb-2 text-[var(--color-text)]">Find a Teacher</h3>
            <p className="text-[var(--color-text-muted)]">
              Browse our qualified teachers and find the perfect match for your practice.
            </p>
          </Card>
          <Card className="text-center">
            <div className="w-12 h-12 mx-auto mb-4 rounded-full bg-[var(--color-primary)] text-white flex items-center justify-center text-xl font-bold">
              2
            </div>
            <h3 className="text-lg font-semibold mb-2 text-[var(--color-text)]">Choose a Time</h3>
            <p className="text-[var(--color-text-muted)]">
              Select from available time slots that work with your schedule.
            </p>
          </Card>
          <Card className="text-center">
            <div className="w-12 h-12 mx-auto mb-4 rounded-full bg-[var(--color-primary)] text-white flex items-center justify-center text-xl font-bold">
              3
            </div>
            <h3 className="text-lg font-semibold mb-2 text-[var(--color-text)]">Book Session</h3>
            <p className="text-[var(--color-text-muted)]">
              Confirm your booking and get ready for your personalized yoga session.
            </p>
          </Card>
        </div>
      </section>

      <section className="py-16">
        <h2 className="text-2xl font-semibold text-center mb-8 text-[var(--color-text)]">
          Why Choose MyYoga
        </h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <Card className="text-center">
            <svg className="w-10 h-10 mx-auto mb-3 text-[var(--color-primary)]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
            <h3 className="font-semibold mb-1 text-[var(--color-text)]">Expert Teachers</h3>
            <p className="text-sm text-[var(--color-text-muted)]">Certified instructors with years of experience</p>
          </Card>
          <Card className="text-center">
            <svg className="w-10 h-10 mx-auto mb-3 text-[var(--color-primary)]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <h3 className="font-semibold mb-1 text-[var(--color-text)]">Flexible Scheduling</h3>
            <p className="text-sm text-[var(--color-text-muted)]">Book sessions at your convenience</p>
          </Card>
          <Card className="text-center">
            <svg className="w-10 h-10 mx-auto mb-3 text-[var(--color-primary)]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <h3 className="font-semibold mb-1 text-[var(--color-text)]">Global Access</h3>
            <p className="text-sm text-[var(--color-text-muted)]">Connect with teachers worldwide</p>
          </Card>
          <Card className="text-center">
            <svg className="w-10 h-10 mx-auto mb-3 text-[var(--color-primary)]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
            </svg>
            <h3 className="font-semibold mb-1 text-[var(--color-text)]">Personalized Care</h3>
            <p className="text-sm text-[var(--color-text-muted)]">One-on-one attention for your growth</p>
          </Card>
        </div>
      </section>
    </Container>
  );
}