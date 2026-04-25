'use client';

import React from 'react';
import Link from 'next/link';
import { Card, Button } from '@/components';
import { Teacher } from '@/lib/contracts';

interface TeacherCardProps {
  teacher: Teacher;
}

export function TeacherCard({ teacher }: TeacherCardProps) {
  return (
    <Card as="article" className="flex flex-col h-full hover:shadow-lg transition-shadow group">
      <div className="flex items-start gap-4 mb-4">
        <div className="w-16 h-16 rounded-full bg-[var(--color-secondary)] flex items-center justify-center text-2xl font-semibold text-[var(--color-text)] shrink-0">
          {teacher.name.charAt(0)}
        </div>
        <div className="min-w-0">
          <h3 className="font-bold text-[var(--color-text)] truncate">{teacher.name}</h3>
          <div className="flex flex-wrap gap-1 mt-1">
            {teacher.specialties.slice(0, 2).map((s) => (
              <span key={s} className="px-2 py-0.5 bg-[var(--color-secondary)] text-[var(--color-primary)] text-[10px] font-bold uppercase rounded">
                {s}
              </span>
            ))}
          </div>
        </div>
      </div>
      
      <p className="text-sm text-[var(--color-text-muted)] line-clamp-3 mb-6 flex-1">
        {teacher.bio}
      </p>

      <div className="flex items-center justify-between mt-auto pt-4 border-t border-[var(--color-border)]/50">
        <div className="flex items-center gap-1">
          <span className="text-[var(--color-warning)]">★</span>
          <span className="text-sm font-bold">{teacher.rating.toFixed(1)}</span>
        </div>
        <Link href={`/teachers/${teacher.id}`}>
          <Button size="sm" variant="secondary" className="glass group-hover:bg-[var(--color-primary)] group-hover:text-white transition-all">
            View Profile
          </Button>
        </Link>
      </div>
    </Card>
  );
}
