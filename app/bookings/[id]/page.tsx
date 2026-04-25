'use client';

import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import { Container, Card, Button, Loader } from '@/components';
import { useToast } from '@/contexts/ToastContext';
import { Booking, Teacher, SessionSlot } from '@/lib/contracts';

interface BookingDetails extends Booking {
  teacher?: Teacher;
  slot?: SessionSlot;
}

export default function BookingDetailPage() {
  const params = useParams();
  const router = useRouter();
  const { showToast } = useToast();
  const [booking, setBooking] = useState<BookingDetails | null>(null);
  const [loading, setLoading] = useState(true);

  const bookingId = params.id as string;

  useEffect(() => {
    async function fetchBooking() {
      try {
        const token = localStorage.getItem('auth_token');
        const response = await fetch(
          `${process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8080/api/v1'}/bookings/${bookingId}`,
          {
            headers: token ? { Authorization: `Bearer ${token}` } : {},
          }
        );

        if (!response.ok) {
          throw new Error('Booking not found');
        }

        const data = await response.json();
        setBooking(data);
      } catch {
        showToast('Failed to load booking', 'error');
        router.push('/bookings');
      } finally {
        setLoading(false);
      }
    }

    fetchBooking();
  }, [bookingId, router, showToast]);

  const handleCancel = async () => {
    if (!confirm('Are you sure you want to cancel this booking?')) return;

    try {
      const token = localStorage.getItem('auth_token');
      const response = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8080/api/v1'}/bookings/${bookingId}`,
        {
          method: 'DELETE',
          headers: token ? { Authorization: `Bearer ${token}` } : {},
        }
      );

      if (!response.ok) throw new Error('Failed to cancel');

      showToast('Booking cancelled', 'success');
      router.push('/bookings');
    } catch {
      showToast('Failed to cancel booking', 'error');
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

  if (!booking) {
    return (
      <Container>
        <Card>
          <div className="text-center py-8">
            <p className="text-[var(--color-text-muted)] mb-4">Booking not found.</p>
            <Link href="/bookings">
              <Button>View All Bookings</Button>
            </Link>
          </div>
        </Card>
      </Container>
    );
  }

  const dateStr = booking.slot
    ? new Date(booking.slot.startTime).toLocaleDateString('en-US', {
        weekday: 'long',
        year: 'numeric',
        month: 'long',
        day: 'numeric',
      })
    : 'N/A';

  const timeStr = booking.slot
    ? `${new Date(booking.slot.startTime).toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })} - ${new Date(booking.slot.endTime).toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })}`
    : 'N/A';

  const statusColors: Record<string, string> = {
    confirmed: 'bg-green-100 text-green-800',
    cancelled: 'bg-red-100 text-red-800',
    completed: 'bg-blue-100 text-blue-800',
    pending: 'bg-yellow-100 text-yellow-800',
  };

  return (
    <Container size="sm">
      <div className="py-12">
        <div className="mb-6">
          <Link href="/bookings" className="text-[var(--color-primary)] hover:underline text-sm">
            ← Back to bookings
          </Link>
        </div>

        <Card>
          <div className="text-center mb-6">
            <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-green-100 flex items-center justify-center">
              <svg className="w-8 h-8 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <h1 className="text-2xl font-bold text-[var(--color-text)]">Booking Confirmed!</h1>
            <p className="text-[var(--color-text-muted)] mt-1">Booking #{booking.id}</p>
          </div>

          <div className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium mb-6 ${statusColors[booking.status]}`}>
            {booking.status.charAt(0).toUpperCase() + booking.status.slice(1)}
          </div>

          <div className="space-y-4 mb-6">
            {booking.teacher && (
              <div className="flex items-center gap-4 p-4 bg-[var(--color-secondary)] rounded-lg">
                <div className="w-12 h-12 rounded-full bg-[var(--color-primary)] text-white flex items-center justify-center font-semibold">
                  {booking.teacher.name.charAt(0)}
                </div>
                <div>
                  <p className="font-semibold text-[var(--color-text)]">{booking.teacher.name}</p>
                   <p className="text-sm text-[var(--color-text-muted)]">{booking.teacher.specialties[0] || booking.teacher.specialties.join(', ')}</p>
                </div>
              </div>
            )}

            <div className="p-4 border border-[var(--color-border)] rounded-lg">
              <p className="text-sm text-[var(--color-text-muted)] mb-1">Date</p>
              <p className="font-medium text-[var(--color-text)]">{dateStr}</p>
            </div>

            <div className="p-4 border border-[var(--color-border)] rounded-lg">
              <p className="text-sm text-[var(--color-text-muted)] mb-1">Time</p>
              <p className="font-medium text-[var(--color-text)]">{timeStr}</p>
            </div>

            <div className="p-4 border border-[var(--color-border)] rounded-lg">
              <p className="text-sm text-[var(--color-text-muted)] mb-1">Booked On</p>
              <p className="font-medium text-[var(--color-text)]">
                {new Date(booking.createdAt).toLocaleDateString('en-US', {
                  year: 'numeric',
                  month: 'long',
                  day: 'numeric',
                })}
              </p>
            </div>
          </div>

          {booking.status === 'confirmed' && (
            <div className="flex gap-4">
              <Button variant="danger" className="flex-1" onClick={handleCancel}>
                Cancel Booking
              </Button>
            </div>
          )}

          <div className="mt-6 text-center">
            <Link href="/teachers" className="text-[var(--color-primary)] hover:underline text-sm">
              Book another session
            </Link>
          </div>
        </Card>
      </div>
    </Container>
  );
}