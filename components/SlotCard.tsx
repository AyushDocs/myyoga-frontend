'use client';

import React from 'react';
import Link from 'next/link';
import { Card } from '@/components';
import { SessionSlot } from '@/lib/contracts';

interface SlotCardProps {
  slot: SessionSlot;
  teacherId: string;
}

export function SlotCard({ slot, teacherId }: SlotCardProps) {
  const startTime = new Date(slot.startTime);
  const endTime = new Date(slot.endTime);

  return (
    <Card className="flex flex-col justify-between hover:shadow-md transition-shadow">
      <div>
        <p className="font-medium text-[var(--color-text)]">
          {startTime.toLocaleDateString('en-US', {
            weekday: 'short',
            month: 'short',
            day: 'numeric',
          })}
        </p>
        <p className="text-sm text-[var(--color-text-muted)]">
          {startTime.toLocaleTimeString('en-US', {
            hour: '2-digit',
            minute: '2-digit',
          })}{' '}
          -{' '}
          {endTime.toLocaleTimeString('en-US', {
            hour: '2-digit',
            minute: '2-digit',
          })}
        </p>
      </div>
      <Link
        href={`/bookings/new?teacherId=${teacherId}&slotId=${slot.id}`}
        className="mt-4 inline-flex items-center justify-center px-4 py-2 text-sm font-bold rounded-lg bg-[var(--color-primary)] text-white hover:opacity-90 transition-opacity"
      >
        Book Now
      </Link>
    </Card>
  );
}
