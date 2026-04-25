'use client';

import { useEffect } from 'react';
import { Container, Button, Card } from '@/components';

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    // Log the error to an error reporting service
    console.error(error);
  }, [error]);

  return (
    <Container className="py-20">
      <Card className="max-w-2xl mx-auto text-center p-12">
        <div className="text-6xl mb-6">🧘‍♂️</div>
        <h2 className="text-3xl font-bold text-[var(--color-text)] mb-4">Something went wrong</h2>
        <p className="text-[var(--color-text-muted)] mb-8">
          Our systems are currently in a state of flux. Please try to reset your session or return home.
        </p>
        <div className="flex gap-4 justify-center">
          <Button onClick={() => reset()}>Try Again</Button>
          <Button variant="secondary" onClick={() => window.location.href = '/'}>
            Return Home
          </Button>
        </div>
      </Card>
    </Container>
  );
}
