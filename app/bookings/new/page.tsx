'use client';

import { useEffect, useState, Suspense } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import { Container, Card, Button, Loader } from '@/components';
import { useToast } from '@/contexts/ToastContext';
import { Teacher, SessionSlot } from '@/lib/contracts';

function NewBookingContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const { showToast } = useToast();
  
  const teacherId = searchParams.get('teacherId');
  const slotId = searchParams.get('slotId');

  const [teacher, setTeacher] = useState<Teacher | null>(null);
  const [slot, setSlot] = useState<SessionSlot | null>(null);
  const [loading, setLoading] = useState(true);
  const [isBooking, setIsBooking] = useState(false);

  useEffect(() => {
    if (!teacherId || !slotId) {
      showToast('Invalid booking parameters', 'error');
      router.push('/teachers');
      return;
    }

    async function fetchData() {
      try {
   const token = localStorage.getItem('auth_token');
   const headers: Record<string, string> = token ? { Authorization: `Bearer ${token}` } : {};

   const [teacherRes, slotRes] = await Promise.all([
     fetch(`${process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8080/api/v1'}/teachers/${teacherId}`, { headers }),
     fetch(`${process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8080/api/v1'}/teachers/${teacherId}/slots`, { headers }),
   ]);

        if (!teacherRes.ok) throw new Error('Failed to fetch teacher');
        
        const teacherData = await teacherRes.json();
        const slotsData = await slotRes.json();
        
        const foundSlot = slotsData.find((s: SessionSlot) => s.id === slotId);
        
        setTeacher(teacherData);
        setSlot(foundSlot || null);
      } catch {
        showToast('Failed to load booking details', 'error');
        router.push('/teachers');
      } finally {
        setLoading(false);
      }
    }

    fetchData();
  }, [teacherId, slotId, router, showToast]);

  const handleConfirm = async () => {
    const userId = localStorage.getItem('user_id');
    if (!userId) {
      showToast('Please log in to book', 'error');
      router.push('/login');
      return;
    }

    setIsBooking(true);
    try {
      const token = localStorage.getItem('auth_token');
      const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8080/api/v1'}/bookings`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ teacherId, slotId, userId }),
      });

      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.message || 'Booking failed');
      }

      const result = await response.json();
      showToast('Booking confirmed successfully!', 'success');
      router.push(`/bookings/${result.bookingId}`);
    } catch (error) {
      showToast(error instanceof Error ? error.message : 'Booking failed', 'error');
    } finally {
      setIsBooking(false);
    }
  };

  if (loading) {
    return (
      <Container>
        <div className="py-12 flex justify-center">
          <Loader />
        </div>
      </Container>
    );
  }

  if (!teacher || !slot) {
    return (
      <Container>
        <Card>
          <div className="text-center py-8">
            <p className="text-[var(--color-text-muted)] mb-4">Slot not found or no longer available.</p>
            <Link href="/teachers">
              <Button>Browse Teachers</Button>
            </Link>
          </div>
        </Card>
      </Container>
    );
  }

  const dateStr = new Date(slot.startTime).toLocaleDateString('en-US', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
  
  const timeStr = `${new Date(slot.startTime).toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })} - ${new Date(slot.endTime).toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })}`;

  return (
    <Container size="sm">
      <div className="py-12">
        <div className="mb-6">
          <Link href={`/teachers/${teacherId}`} className="text-[var(--color-primary)] hover:underline text-sm">
            ← Back to teacher
          </Link>
        </div>

        <Card>
          <h1 className="text-2xl font-bold text-[var(--color-text)] mb-6">Confirm Booking</h1>
          
          <div className="space-y-4 mb-6">
            <div className="flex items-center gap-4 p-4 bg-[var(--color-secondary)] rounded-lg">
              <div className="w-12 h-12 rounded-full bg-[var(--color-primary)] text-white flex items-center justify-center font-semibold">
                {teacher.name.charAt(0)}
              </div>
               <div>
                 <p className="font-semibold text-[var(--color-text)]">{teacher.name}</p>
                 <p className="text-sm text-[var(--color-text-muted)]">{teacher.specialties[0] || teacher.specialties.join(', ')}</p>
               </div>
            </div>

            <div className="p-4 border border-[var(--color-border)] rounded-lg">
              <p className="text-sm text-[var(--color-text-muted)] mb-1">Date</p>
              <p className="font-medium text-[var(--color-text)]">{dateStr}</p>
            </div>

            <div className="p-4 border border-[var(--color-border)] rounded-lg">
              <p className="text-sm text-[var(--color-text-muted)] mb-1">Time</p>
              <p className="font-medium text-[var(--color-text)]">{timeStr}</p>
            </div>

            <div className="p-4 border border-[var(--color-border)] rounded-lg">
              <p className="text-sm text-[var(--color-text-muted)] mb-1">Timezone</p>
              <p className="font-medium text-[var(--color-text)]">{teacher.timezone}</p>
            </div>
          </div>

          <div className="flex gap-4">
            <Button
              variant="secondary"
              className="flex-1"
              onClick={() => router.back()}
              disabled={isBooking}
            >
              Cancel
            </Button>
            <Button
              className="flex-1"
              onClick={handleConfirm}
              loading={isBooking}
              disabled={isBooking}
            >
              Confirm Booking
            </Button>
          </div>
        </Card>
      </div>
    </Container>
  );
}

function LoadingFallback() {
  return (
    <Container>
      <div className="py-12 flex justify-center">
        <Loader />
      </div>
    </Container>
  );
}

export default function NewBookingPage() {
  return (
    <Suspense fallback={<LoadingFallback />}>
      <NewBookingContent />
    </Suspense>
  );
}