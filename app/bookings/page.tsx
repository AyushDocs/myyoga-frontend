'use client';

import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { api } from '@/lib/api';
import Link from 'next/link';
import { Container, Card, Button } from '@/components';
import { BookingCardSkeleton } from '@/components/Skeleton';
import { useToast } from '@/contexts/ToastContext';
import { Booking } from '@/lib/contracts';

export default function BookingsPage() {
  const queryClient = useQueryClient();
  const { showToast } = useToast();

  const { data: bookings = [], isLoading, error } = useQuery({
    queryKey: ['bookings'],
    queryFn: () => api.listBookings().then(res => res.data || []),
  });

  const cancelMutation = useMutation({
    mutationFn: (id: string) => api.cancelBooking(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['bookings'] });
      showToast('Booking cancelled', 'success');
    },
    onError: () => {
      showToast('Failed to cancel booking', 'error');
    }
  });

  const handleCancel = async (bookingId: string) => {
    if (!confirm('Are you sure you want to cancel this booking?')) return;
    cancelMutation.mutate(bookingId);
  };

  if (isLoading) {
    return (
      <Container>
        <section className="py-12">
          <h1 className="text-3xl font-bold mb-8 text-[var(--color-text)]">My Bookings</h1>
          <div className="space-y-4">
            {[1, 2, 3].map((i) => (
              <BookingCardSkeleton key={i} />
            ))}
          </div>
        </section>
      </Container>
    );
  }

  if (error) {
    return (
      <Container>
        <section className="py-12">
          <h1 className="text-3xl font-bold mb-8 text-[var(--color-text)]">My Bookings</h1>
          <Card>
            <div className="text-center py-8">
              <p className="text-[var(--color-text-muted)] mb-4">Failed to load bookings. Please try again.</p>
              <Button onClick={() => window.location.reload()}>Try Again</Button>
            </div>
          </Card>
        </section>
      </Container>
    );
  }

  return (
    <Container>
      <section className="py-12">
        <h1 className="text-3xl font-bold mb-8 text-[var(--color-text)]">My Bookings</h1>
        
        {bookings.length === 0 ? (
          <Card>
            <div className="text-center py-12">
              <svg className="w-16 h-16 mx-auto text-[var(--color-text-muted)] mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
              <p className="text-[var(--color-text-muted)] mb-4">
                You have not booked any sessions yet.
              </p>
              <Link href="/teachers">
                <Button>Find a Teacher</Button>
              </Link>
            </div>
          </Card>
        ) : (
          <div className="space-y-4">
            {bookings.map((booking) => (
              <Card key={booking.id} as="article" className="hover:shadow-md transition-shadow">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-medium text-[var(--color-text)]">
                      Booking #{booking.id}
                    </p>
                    <p className="text-sm text-[var(--color-text-muted)]">
                      Status: <span className="capitalize">{booking.status}</span>
                    </p>
                    <p className="text-sm text-[var(--color-text-muted)]">
                      Created: {new Date(booking.createdAt).toLocaleDateString()}
                    </p>
                  </div>
                  <div className="flex items-center gap-3">
                    <Link href={`/bookings/${booking.id}`}>
                      <Button variant="secondary" size="sm">View</Button>
                    </Link>
                    {booking.status === 'confirmed' && (
                      <Button variant="danger" size="sm" onClick={() => handleCancel(booking.id)}>
                        Cancel
                      </Button>
                    )}
                  </div>
                </div>
              </Card>
            ))}
          </div>
        )}
      </section>
    </Container>
  );
}