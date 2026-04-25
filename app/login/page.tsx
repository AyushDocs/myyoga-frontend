'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { Container, Card, Button, Input } from '@/components';
import { useForm } from '@/hooks/useForm';
import { useToast } from '@/contexts/ToastContext';
import { api } from '@/lib/api';

const fields: { name: string; label: string; type: 'text' | 'email' | 'password' | 'number' | 'tel'; placeholder?: string; required?: boolean; autoComplete?: string; }[] = [
  { name: 'email', label: 'Email', type: 'email', placeholder: 'you@example.com', required: true, autoComplete: 'email' },
  { name: 'password', label: 'Password', type: 'password', placeholder: 'Enter your password', required: true, autoComplete: 'current-password' },
];

const validationRules = {
  email: {
    required: 'Email is required',
    email: 'Please enter a valid email address',
  },
  password: {
    required: 'Password is required',
    minLength: { value: 6, message: 'Password must be at least 6 characters' },
  },
};

export default function LoginPage() {
  const router = useRouter();
  const { showToast } = useToast();
  const [loginError, setLoginError] = useState('');

  const { errors, isSubmitting, handleChange, handleSubmit, values } = useForm({
    fields,
    validationRules,
    onSubmit: async (data) => {
      setLoginError('');
      try {
        const result = await api.login({ email: data.email, password: data.password });
        void result;
        
        showToast('Login successful!', 'success');
        router.push('/teachers');
      } catch (error) {
        const message = error && typeof error === 'object' && 'message' in error 
          ? (error as { message: string }).message 
          : 'Login failed. Please try again.';
        setLoginError(message);
      }
    },
  });

  return (
    <Container size="sm">
      <div className="py-12">
        <Card>
          <div className="text-center mb-8">
            <h1 className="text-2xl font-bold text-[var(--color-text)]">Welcome Back</h1>
            <p className="text-[var(--color-text-muted)] mt-2">Sign in to book your yoga sessions</p>
          </div>

          <form onSubmit={handleSubmit} noValidate>
            {loginError && (
              <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-lg text-red-700 text-sm" role="alert">
                {loginError}
              </div>
            )}

            {errors.form && (
              <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-lg text-red-700 text-sm" role="alert">
                {errors.form}
              </div>
            )}

            <div className="space-y-4">
              {fields.map((field) => (
                <Input
                  key={field.name}
                  {...field}
                  id={field.name}
                  value={values[field.name]}
                  onChange={handleChange}
                  error={errors[field.name]}
                  autoComplete={field.autoComplete}
                />
              ))}
            </div>

            <Button type="submit" className="w-full mt-6" loading={isSubmitting} disabled={isSubmitting}>
              Sign In
            </Button>
          </form>

          <p className="text-center text-sm text-[var(--color-text-muted)] mt-6">
            Do not have an account?{' '}
            <Link href="/register" className="text-[var(--color-primary)] hover:underline font-medium">
              Sign up
            </Link>
          </p>
        </Card>
      </div>
    </Container>
  );
}