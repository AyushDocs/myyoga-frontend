'use client';

import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import { Container, Card, Button, SlotCard } from '@/components';
import { SlotCardSkeleton } from '@/components/Skeleton';
import { useToast } from '@/contexts/ToastContext';
import { Teacher, SessionSlot } from '@/lib/contracts';

export default function TeacherDetailPage() {
  const params = useParams();
  const router = useRouter();
  const { showToast } = useToast();
  const [teacher, setTeacher] = useState<Teacher | null>(null);
  const [slots, setSlots] = useState<SessionSlot[]>([]);
  const [loading, setLoading] = useState(true);

  const teacherId = params.id as string;

  useEffect(() => {
    async function fetchData() {
      try {
        const [teacherRes, slotsRes] = await Promise.all([
          fetch(
            `${process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8080/api/v1'}/teachers/${teacherId}`,
            { cache: 'no-store' }
          ),
          fetch(
            `${process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8080/api/v1'}/teachers/${teacherId}/slots`,
            { cache: 'no-store' }
          ),
        ]);

        if (!teacherRes.ok) throw new Error('Teacher not found');
        
        const [teacherData, slotsData] = await Promise.all([
          teacherRes.json(),
          slotsRes.json(),
        ]);
        
        setTeacher(teacherData);
        setSlots(slotsData);
      } catch {
        showToast('Failed to load teacher details', 'error');
        router.push('/teachers');
      } finally {
        setLoading(false);
      }
    }

    fetchData();
  }, [teacherId, router, showToast]);

  if (loading) {
    return (
      <Container>
        <section className="py-12">
          <div className="mb-8">
            <div className="h-4 w-24 bg-[var(--color-secondary)] rounded animate-pulse" />
          </div>
          <Card className="mb-8">
            <div className="flex items-start gap-6">
              <div className="w-24 h-24 rounded-full bg-[var(--color-secondary)] animate-pulse" />
              <div className="flex-1 space-y-3">
                <div className="h-6 w-48 bg-[var(--color-secondary)] rounded animate-pulse" />
                <div className="h-4 w-32 bg-[var(--color-secondary)] rounded animate-pulse" />
                <div className="h-4 w-64 bg-[var(--color-secondary)] rounded animate-pulse" />
              </div>
            </div>
          </Card>
          <h2 className="text-xl font-semibold mb-6 text-[var(--color-text)]">Available Slots</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <SlotCardSkeleton key={i} />
            ))}
          </div>
        </section>
      </Container>
    );
  }

  if (!teacher) {
    return (
      <Container>
        <Card>
          <div className="text-center py-8">
            <p className="text-[var(--color-text-muted)] mb-4">Teacher not found.</p>
            <Link href="/teachers">
              <Button>Browse Teachers</Button>
            </Link>
          </div>
        </Card>
      </Container>
    );
  }

  const availableSlots = slots.filter((s) => s.available);

  return (
    <Container>
      <section className="py-12">
        <div className="mb-8">
          <Link href="/teachers" className="text-[var(--color-primary)] hover:underline text-sm">
            ← Back to Teachers
          </Link>
        </div>

        <Card className="mb-8">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div className="flex items-start gap-6">
              <div className="w-24 h-24 rounded-full bg-[var(--color-secondary)] flex items-center justify-center text-3xl font-semibold text-[var(--color-text)]">
                {teacher.name.charAt(0)}
              </div>
              <div>
                <h1 className="text-2xl font-bold text-[var(--color-text)]">{teacher.name}</h1>
                <p className="text-[var(--color-text-muted)]">{teacher.specialties[0]}</p>
                <div className="flex items-center gap-3 mt-2">
                  <span className="text-[var(--color-warning)]">★ {teacher.rating.toFixed(1)}</span>
                  <span className="text-[var(--color-text-muted)]">•</span>
                  <span className="text-[var(--color-text-muted)]">{teacher.languages[0]}</span>
                  <span className="text-[var(--color-text-muted)]">•</span>
                  <span className="text-[var(--color-text-muted)]">{teacher.timezone}</span>
                </div>
              </div>
            </div>

            <Link 
              href={`/teachers/${teacherId}/coach`}
              className="w-full md:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 rounded-2xl bg-gradient-to-br from-[var(--color-primary)] to-[var(--color-primary-light)] text-white font-bold shadow-lg shadow-[var(--color-primary)]/20 hover:scale-105 active:scale-95 transition-all group"
            >
              <span className="text-xl group-hover:rotate-12 transition-transform">🧘</span>
              Start AI Guru Coach
            </Link>
          </div>
        </Card>

        <h2 className="text-xl font-semibold mb-6 text-[var(--color-text)]">Available Slots</h2>
        {availableSlots.length === 0 ? (
          <Card>
            <p className="text-[var(--color-text-muted)] text-center py-8">
              No available slots at the moment. Check back later.
            </p>
          </Card>
        ) : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {availableSlots.map((slot) => (
              <SlotCard key={slot.id} slot={slot} teacherId={teacher.id} />
            ))}
          </div>
        )}
      </section>
    </Container>
  );
}