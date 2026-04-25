import Link from 'next/link';
import { Container, Button, Card } from '@/components';

export default function NotFound() {
  return (
    <Container className="py-20">
      <Card className="max-w-2xl mx-auto text-center p-12">
        <div className="text-6xl mb-6">🏜️</div>
        <h2 className="text-3xl font-bold text-[var(--color-text)] mb-4">404 - Path Not Found</h2>
        <p className="text-[var(--color-text-muted)] mb-8">
          The path you are seeking is currently obscured. Let us guide you back to the sanctuary.
        </p>
        <Link href="/">
          <Button>Return to Sanctuary</Button>
        </Link>
      </Card>
    </Container>
  );
}
