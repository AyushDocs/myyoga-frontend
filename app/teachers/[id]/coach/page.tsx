'use client';

import dynamic from 'next/dynamic';
import { Loader } from '@/components';

const AiCoachView = dynamic(
  () => import('@/components/AiCoachView').then((mod) => mod.AiCoachView),
  { 
    ssr: false,
    loading: () => (
      <div className="min-h-screen flex items-center justify-center bg-[var(--color-background)]">
        <div className="text-center space-y-4">
          <Loader />
          <p className="text-[var(--color-text-muted)] animate-pulse">Initializing Zen Guru AI...</p>
        </div>
      </div>
    )
  }
);

export default function AiCoachSession() {
  return <AiCoachView />;
}
