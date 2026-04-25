'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { Container, Card, Button, Input } from '@/components';
import { useForm } from '@/hooks/useForm';
import { useToast } from '@/contexts/ToastContext';
import { api } from '@/lib/api';

const fields: { name: string; label: string; type: 'text' | 'email' | 'password' | 'number' | 'tel'; placeholder?: string; required?: boolean; autoComplete?: string; }[] = [
  { name: 'name', label: 'Full Name', type: 'text', placeholder: 'Enter your full name', required: true, autoComplete: 'name' },
  { name: 'email', label: 'Email', type: 'email', placeholder: 'you@example.com', required: true, autoComplete: 'email' },
  { name: 'password', label: 'Password', type: 'password', placeholder: 'Create a password', required: true, autoComplete: 'new-password' },
];

const validationRules = {
  name: {
    required: 'Name is required',
    minLength: { value: 2, message: 'Name must be at least 2 characters' },
  },
  email: {
    required: 'Email is required',
    email: 'Please enter a valid email address',
  },
  password: {
    required: 'Password is required',
    minLength: { value: 6, message: 'Password must be at least 6 characters' },
  },
};

export default function RegisterPage() {
  const router = useRouter();
  const { showToast } = useToast();
  const [registerError, setRegisterError] = useState('');

  const { errors, isSubmitting, handleChange, handleSubmit, values } = useForm({
    fields,
    validationRules,
    onSubmit: async (data: Record<string, string>) => {
      setRegisterError('');
      try {
        await api.register({
          name: data.name,
          email: data.email,
          password: data.password,
        });
        
        showToast('Registration successful! Welcome to MyYoga.', 'success');
        router.push('/teachers');
      } catch (error) {
        const message = error && typeof error === 'object' && 'message' in error 
          ? (error as { message: string }).message 
          : 'Registration failed. Please try again.';
        setRegisterError(message);
      }
    },
  });

  return (
    <Container size="sm">
      <div className="py-12">
        <Card>
          <div className="text-center mb-8">
            <h1 className="text-2xl font-bold text-[var(--color-text)]">Create an Account</h1>
            <p className="text-[var(--color-text-muted)] mt-2">Join us for a better yoga experience</p>
          </div>

          <form onSubmit={handleSubmit} noValidate>
            {registerError && (
              <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-lg text-red-700 text-sm" role="alert">
                {registerError}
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
              Create Account
            </Button>
          </form>

          <p className="text-center text-sm text-[var(--color-text-muted)] mt-6">
            Already have an account?{' '}
            <Link href="/login" className="text-[var(--color-primary)] hover:underline font-medium">
              Sign in
            </Link>
          </p>
        </Card>
      </div>
    </Container>
  );
}
