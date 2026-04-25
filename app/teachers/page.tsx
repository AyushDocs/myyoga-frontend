'use client';

import { useQuery } from '@tanstack/react-query';
import { api } from '@/lib/api';
import Link from 'next/link';
import { Container, Card, Button, TeacherCard } from '@/components';
import { TeacherCardSkeleton } from '@/components/Skeleton';
import { Teacher } from '@/lib/contracts';

export default function TeachersPage() {
  const { data: teachers = [], isLoading, error } = useQuery({
    queryKey: ['teachers'],
    queryFn: () => api.getTeachers().then(res => res.data),
  });

  if (isLoading) {
    return (
      <Container>
        <section className="py-12">
          <h1 className="text-3xl font-bold mb-8 text-[var(--color-text)]">Our Teachers</h1>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <TeacherCardSkeleton key={i} />
            ))}
          </div>
        </section>
      </Container>
    );
  }

  if (error) {
    const message = error instanceof Error ? error.message : 'Failed to load teachers. Please try again.';
    return (
      <Container>
        <section className="py-12">
          <h1 className="text-3xl font-bold mb-8 text-[var(--color-text)]">Our Teachers</h1>
          <Card>
            <div className="text-center py-8">
              <p className="text-[var(--color-text-muted)] mb-4">{message}</p>
              <Button onClick={() => window.location.reload()}>Try Again</Button>
            </div>
          </Card>
        </section>
      </Container>
    );
  }

  if (teachers.length === 0) {
    return (
      <Container>
        <section className="py-12">
          <h1 className="text-3xl font-bold mb-8 text-[var(--color-text)]">Our Teachers</h1>
          <Card>
            <div className="text-center py-8">
              <p className="text-[var(--color-text-muted)] mb-4">
                No teachers available at the moment.
              </p>
              <Link href="/" className="text-[var(--color-primary)] hover:underline">
                Go Home
              </Link>
            </div>
          </Card>
        </section>
      </Container>
    );
  }

  return (
    <Container>
      <section className="py-12">
        <h1 className="text-3xl font-bold mb-8 text-[var(--color-text)]">Our Teachers</h1>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {teachers.map((teacher) => (
            <TeacherCard key={teacher.id} teacher={teacher} />
          ))}
        </div>
      </section>
    </Container>
  );
}