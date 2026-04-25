'use client';

import { useState } from 'react';
import { api } from '@/lib/api';
import { Button, Card, Loader } from '@/components';
import { useRouter } from 'next/navigation';

interface MatchResult {
  teacher: {
    id: string;
    name: string;
    avatarUrl?: string;
    specialties: string[];
    bio: string;
  };
  score: number;
  reasons: string[];
}

export function MatchingWizard({ onClose }: { onClose: () => void }) {
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [preferences, setPreferences] = useState({
    goal: '',
    experience: '',
    language: 'English',
  });
  const [result, setResult] = useState<MatchResult | null>(null);
  const router = useRouter();

  const handleNext = () => setStep(s => s + 1);

  const handleSubmit = async () => {
    setLoading(true);
    try {
      // Mapping goals to specialties
      const specialtyMap: Record<string, string[]> = {
        'Stress Relief': ['Meditation', 'Yin Yoga', 'Pranayama'],
        'Build Strength': ['Ashtanga', 'Power Yoga', 'Vinyasa Flow'],
        'Better Balance': ['Hatha', 'Vinyasa Flow'],
      };

      const response = await api.getMatching({
        specialties: specialtyMap[preferences.goal] || [],
        languages: [preferences.language],
      });
      
      if (response.matches && response.matches.length > 0) {
        setResult(response.matches[0]);
        setStep(4);
      } else {
        setStep(5); // No matches state
      }
    } catch (err) {
      console.error('Matching failed', err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-[110] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fade-in">
      <Card className="glass w-full max-w-lg overflow-hidden shadow-2xl animate-scale-in">
        <div className="p-8">
          {step < 4 && (
            <div className="flex justify-between items-center mb-8">
              <div className="flex gap-2">
                {[1, 2, 3].map(s => (
                  <div 
                    key={s} 
                    className={`h-1.5 w-12 rounded-full transition-colors ${
                      s <= step ? 'bg-[var(--color-primary)]' : 'bg-white/20'
                    }`} 
                  />
                ))}
              </div>
              <button onClick={onClose} className="text-[var(--color-text-muted)] hover:text-[var(--color-text)]">✕</button>
            </div>
          )}

          {step === 1 && (
            <div className="space-y-6">
              <h2 className="text-2xl font-bold text-[var(--color-primary)]">What is your primary goal?</h2>
              <div className="grid gap-4">
                {['Stress Relief', 'Build Strength', 'Better Balance'].map(goal => (
                  <button
                    key={goal}
                    onClick={() => { setPreferences({ ...preferences, goal }); handleNext(); }}
                    className="p-5 text-left rounded-2xl border-2 border-white/30 bg-white/40 hover:border-[var(--color-primary)] hover:bg-white/60 transition-all group"
                  >
                    <span className="font-bold text-[var(--color-text)]">{goal}</span>
                  </button>
                ))}
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="space-y-6">
              <h2 className="text-2xl font-bold text-[var(--color-primary)]">Your experience level?</h2>
              <div className="grid gap-4">
                {['Beginner', 'Intermediate', 'Advanced'].map(level => (
                  <button
                    key={level}
                    onClick={() => { setPreferences({ ...preferences, experience: level }); handleNext(); }}
                    className="p-5 text-left rounded-2xl border-2 border-white/30 bg-white/40 hover:border-[var(--color-primary)] hover:bg-white/60 transition-all"
                  >
                    <span className="font-bold text-[var(--color-text)]">{level}</span>
                  </button>
                ))}
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="space-y-6">
              <h2 className="text-2xl font-bold text-[var(--color-primary)]">Preferred learning language?</h2>
              <div className="grid gap-4">
                {['English', 'Hindi', 'Spanish'].map(lang => (
                  <button
                    key={lang}
                    onClick={() => setPreferences({ ...preferences, language: lang })}
                    className={`p-5 text-left rounded-2xl border-2 transition-all ${
                      preferences.language === lang ? 'border-[var(--color-primary)] bg-white/60' : 'border-white/30 bg-white/40'
                    }`}
                  >
                    <span className="font-bold text-[var(--color-text)]">{lang}</span>
                  </button>
                ))}
              </div>
              <Button className="w-full mt-4" onClick={handleSubmit} disabled={loading}>
                {loading ? <Loader /> : 'Find My Guru'}
              </Button>
            </div>
          )}

          {step === 4 && result && (
            <div className="text-center space-y-6 py-4">
              <div className="inline-block relative">
                <div className="w-32 h-32 rounded-full overflow-hidden border-4 border-[var(--color-primary)] shadow-2xl mx-auto mb-4">
                  <img src={result.teacher.avatarUrl || '/images/avatars/default.png'} alt={result.teacher.name} className="w-full h-full object-cover" />
                </div>
                <div className="absolute -bottom-2 -right-2 bg-[var(--color-accent)] text-white text-[10px] font-bold px-3 py-1 rounded-full shadow-lg animate-bounce">
                  98% Match
                </div>
              </div>
              
              <div>
                <h2 className="text-2xl font-bold text-[var(--color-text)]">Your Personal Master</h2>
                <p className="text-xl text-[var(--color-primary)] font-bold">{result.teacher.name}</p>
                <div className="flex flex-wrap justify-center gap-2 mt-3">
                  {result.teacher.specialties.map(s => (
                    <span key={s} className="px-3 py-1 bg-[var(--color-secondary)] text-[var(--color-primary)] text-[10px] font-bold uppercase rounded-full">
                      {s}
                    </span>
                  ))}
                </div>
              </div>

              <p className="text-[var(--color-text-muted)] text-sm leading-relaxed px-4">
                {result.teacher.bio}
              </p>

              <div className="flex gap-4 pt-4">
                <Button variant="secondary" className="flex-1 glass" onClick={onClose}>Maybe Later</Button>
                <Button className="flex-1" onClick={() => { router.push(`/teachers/${result.teacher.id}`); onClose(); }}>
                  Book a Session
                </Button>
              </div>
            </div>
          )}

          {step === 5 && (
            <div className="text-center py-8 space-y-4">
              <div className="text-5xl">🧘</div>
              <h2 className="text-2xl font-bold text-[var(--color-text)]">No immediate match found</h2>
              <p className="text-[var(--color-text-muted)]">
                Our masters are currently in deep meditation. Please try broader preferences.
              </p>
              <Button onClick={() => setStep(1)} className="w-full">Try Again</Button>
            </div>
          )}
        </div>
      </Card>
    </div>
  );
}
