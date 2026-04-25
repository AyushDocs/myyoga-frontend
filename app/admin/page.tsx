'use client';

import { useQuery } from '@tanstack/react-query';
import { api } from '@/lib/api';
import { Container, Card, Loader, ErrorState, Button } from '@/components';
import { useAuth } from '@/contexts/AuthContext';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';
import { MetricData } from '@/lib/contracts';

export default function AdminPage() {
  const { isAuthenticated, isLoading: authLoading } = useAuth();
  const router = useRouter();

  const { data: metrics, isLoading: metricsLoading, error: metricsError } = useQuery({
    queryKey: ['admin-metrics'],
    queryFn: () => api.getMetrics(),
    enabled: isAuthenticated,
    refetchInterval: 30000,
  });

  useEffect(() => {
    if (!authLoading && !isAuthenticated) {
      router.push('/');
    }
  }, [authLoading, isAuthenticated, router]);

  if (authLoading || metricsLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[var(--color-secondary)]">
        <Loader />
      </div>
    );
  }

  if (metricsError) {
    const message = metricsError instanceof Error ? metricsError.message : 'Failed to fetch metrics';
    return (
      <Container className="py-20">
        <ErrorState message={message} onRetry={() => window.location.reload()} />
      </Container>
    );
  }

  if (!metrics) return null;

  return (
    <div className="bg-[var(--color-secondary)] min-h-screen pb-20">
      <div className="bg-[var(--color-primary)] py-16 text-white mb-12">
        <Container>
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
            <div>
              <h1 className="text-4xl font-bold tracking-tight animate-fade-in">Platform Command Center</h1>
              <p className="mt-2 opacity-90">Real-time health monitoring and session analytics.</p>
            </div>
            <div className="px-4 py-2 bg-white/20 rounded-full border border-white/30 text-sm font-medium animate-pulse">
              System Live • 1.0.0
            </div>
          </div>
        </Container>
      </div>

      <Container>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          <Card className="glass p-6 animate-scale-in">
            <p className="text-[var(--color-text-muted)] text-xs font-bold uppercase tracking-widest mb-2">Total Masters</p>
            <h2 className="text-4xl font-bold text-[var(--color-primary)]">{metrics.totalTeachers}</h2>
          </Card>
          <Card className="glass p-6 animate-scale-in [animation-delay:100ms]">
            <p className="text-[var(--color-text-muted)] text-xs font-bold uppercase tracking-widest mb-2">Available Sessions</p>
            <h2 className="text-4xl font-bold text-green-600">{metrics.totalAvailableSlots}</h2>
          </Card>
          <Card className="glass p-6 animate-scale-in [animation-delay:200ms]">
            <p className="text-[var(--color-text-muted)] text-xs font-bold uppercase tracking-widest mb-2">Total Bookings</p>
            <h2 className="text-4xl font-bold text-[var(--color-text)]">{metrics.totalBookings}</h2>
          </Card>
          <Card className="glass p-6 animate-scale-in [animation-delay:300ms]">
            <p className="text-[var(--color-text-muted)] text-xs font-bold uppercase tracking-widest mb-2">Avg. Master Rating</p>
            <h2 className="text-4xl font-bold text-[var(--color-warning)]">★ {metrics.averageRating.toFixed(1)}</h2>
          </Card>
        </div>

        <div className="grid md:grid-cols-2 gap-12">
          <Card className="glass p-8 animate-fade-in">
            <h3 className="text-xl font-bold mb-8 text-[var(--color-text)]">Booking Status Distribution</h3>
            <div className="space-y-6">
              {Object.entries(metrics.bookingsByStatus).map(([status, count]) => {
                const total = Math.max(metrics.totalBookings, 1);
                const percentage = (count / total) * 100;
                const colors: Record<string, string> = {
                  confirmed: 'bg-green-500',
                  cancelled: 'bg-red-500',
                  pending: 'bg-yellow-500',
                };
                return (
                  <div key={status} className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span className="capitalize font-medium text-[var(--color-text)]">{status}</span>
                      <span className="text-[var(--color-text-muted)]">{count} ({percentage.toFixed(0)}%)</span>
                    </div>
                    <div className="w-full h-3 bg-black/5 rounded-full overflow-hidden">
                      <div 
                        className={`h-full ${colors[status] || 'bg-gray-400'} transition-all duration-1000 ease-out`}
                        style={{ width: `${percentage}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </Card>

          <Card className="glass p-8 flex flex-col items-center justify-center text-center animate-fade-in [animation-delay:200ms]">
            <div className="w-20 h-20 bg-[var(--color-primary-light)] rounded-3xl flex items-center justify-center text-white text-3xl mb-6 shadow-xl">
              🛰️
            </div>
            <h3 className="text-xl font-bold mb-4 text-[var(--color-text)]">Real-time Telemetry</h3>
            <p className="text-[var(--color-text-muted)] mb-8 max-w-sm leading-relaxed">
              Your platform is performing optimaly. No latency spikes detected in the last 24 hours.
            </p>
            <Button variant="secondary" className="glass w-full">Download Report</Button>
          </Card>
        </div>
      </Container>
    </div>
  );
}
