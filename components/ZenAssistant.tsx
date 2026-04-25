'use client';

import { useQuery } from '@tanstack/react-query';
import { useState } from 'react';
import { api } from '@/lib/api';
import { Button, Card, Loader } from '@/components';
import { useAuth } from '@/contexts/AuthContext';
import { AssistantSuggestion } from '@/lib/contracts';

export function ZenAssistant() {
  const { isAuthenticated } = useAuth();
  const [isOpen, setIsOpen] = useState(false);

  const { data: suggestions = [], isLoading } = useQuery({
    queryKey: ['assistant-suggestions'],
    queryFn: () => api.getSuggestions().then(res => res.data || []),
    enabled: isAuthenticated,
    refetchInterval: 60000,
  });

  if (!isAuthenticated || suggestions.length === 0) return null;

  return (
    <div className="fixed bottom-8 right-8 z-[100] flex flex-col items-end gap-4 animate-scale-in">
      {isOpen && (
        <Card className="glass w-80 p-6 mb-2 max-h-[500px] overflow-y-auto shadow-2xl border-[var(--color-primary-light)]/30 animate-scale-in">
          <div className="flex items-center justify-between mb-4 pb-4 border-b border-[var(--color-border)]/50">
            <h3 className="font-bold text-[var(--color-primary)] flex items-center gap-2">
              <span className="text-xl">✨</span> Zen Assistant
            </h3>
            <button onClick={() => setIsOpen(false)} className="text-[var(--color-text-muted)] hover:text-[var(--color-text)]">
              ✕
            </button>
          </div>
          
          <div className="space-y-4">
            {suggestions.map((s, i) => (
              <div key={i} className="bg-white/40 p-4 rounded-xl border border-white/50 hover:bg-white/60 transition-colors">
                <p className="text-sm text-[var(--color-text)] font-medium mb-2">{s.message}</p>
                <div className="flex flex-col gap-3">
                  <p className="text-[10px] text-[var(--color-primary)] font-bold uppercase tracking-wider">
                    Reason: {s.reason}
                  </p>
                  <div className="flex gap-2">
                    <Button size="sm" className="flex-1 text-[10px]">
                      {s.type === 'reschedule' ? 'Reschedule' : 'Explore'}
                    </Button>
                    <Button variant="secondary" size="sm" className="glass text-[10px]">
                      Dismiss
                    </Button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </Card>
      )}
      
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="w-16 h-16 rounded-full bg-[var(--color-primary)] text-white shadow-2xl flex items-center justify-center hover:scale-110 active:scale-95 transition-all group relative overflow-hidden"
      >
        <div className="absolute inset-0 bg-gradient-to-br from-white/20 to-transparent group-hover:rotate-12 transition-transform" />
        <span className="text-2xl relative z-10">{isOpen ? '🧘' : '✨'}</span>
        <div className="absolute -top-1 -right-1 w-6 h-6 bg-[var(--color-accent)] rounded-full flex items-center justify-center text-[10px] font-bold border-2 border-white">
          {suggestions.length}
        </div>
      </button>
    </div>
  );
}