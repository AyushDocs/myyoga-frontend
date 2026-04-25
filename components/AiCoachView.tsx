'use client';

import { useEffect, useRef, useState } from 'react';
import { useRouter } from 'next/navigation';
import { Container, Button, Card, Loader } from '@/components';
import { ZenGuru3D } from '@/components/ZenGuru3D';
import { initPoseDetection, Pose } from '@/lib/poseDetection';
import { validatePose, PoseFeedback } from '@/lib/poseCorrection';
import * as poseDetection from '@tensorflow-models/pose-detection';

export function AiCoachView() {
  const router = useRouter();
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [detector, setDetector] = useState<poseDetection.PoseDetector | null>(null);
  const [currentPose, setCurrentPose] = useState('Tree Pose');
  const [feedback, setFeedback] = useState<PoseFeedback>({ isCorrect: false, message: 'Initializing AI Guru...', score: 0 });
  const [isCameraReady, setIsCameraReady] = useState(false);
  const lastSoundTime = useRef(0);

  // Initialize Detector
  useEffect(() => {
    async function setup() {
      const d = await initPoseDetection();
      setDetector(d);
    }
    setup();
  }, []);

  // Setup Camera
  useEffect(() => {
    async function setupCamera() {
      if (!videoRef.current) return;
      try {
        const stream = await navigator.mediaDevices.getUserMedia({
          video: { width: 640, height: 480 },
          audio: false,
        });
        videoRef.current.srcObject = stream;
        videoRef.current.onloadedmetadata = () => {
          setIsCameraReady(true);
          videoRef.current?.play();
        };
      } catch (err) {
        console.error('Camera access denied', err);
        setFeedback({ isCorrect: false, message: 'Camera access denied. Please enable it.', score: 0 });
      }
    }
    setupCamera();
  }, []);

  // Detection Loop
  useEffect(() => {
    let animationId: number;
    
    const playFeedbackSound = (type: 'success' | 'correction') => {
      const now = Date.now();
      if (now - lastSoundTime.current < 3000) return;
      lastSoundTime.current = now;

      const audio = new Audio(
        type === 'success' 
          ? 'https://assets.mixkit.co/active_storage/sfx/2013/2013-preview.mp3'
          : 'https://assets.mixkit.co/active_storage/sfx/2568/2568-preview.mp3'
      );
      audio.volume = 0.2;
      audio.play().catch(() => {});
    };

    const drawPose = (pose: Pose) => {
      const ctx = canvasRef.current?.getContext('2d');
      if (!ctx || !canvasRef.current) return;
      ctx.clearRect(0, 0, canvasRef.current.width, canvasRef.current.height);

      pose.keypoints.filter(kp => (kp.score || 0) > 0.5).forEach(kp => {
        ctx.beginPath();
        ctx.arc(kp.x, kp.y, 4, 0, 2 * Math.PI);
        ctx.fillStyle = feedback.isCorrect ? '#4a6741' : '#d4a373';
        ctx.fill();
      });
    };

    const runDetection = async () => {
      if (detector && videoRef.current && canvasRef.current && isCameraReady) {
        const poses = await detector.estimatePoses(videoRef.current);
        
        if (poses.length > 0) {
          const result = validatePose(currentPose, poses[0].keypoints);
          setFeedback(result);
          drawPose(poses[0]);

          if (result.isCorrect && result.score > 90) {
            playFeedbackSound('success');
          }
        }
        animationId = requestAnimationFrame(runDetection);
      }
    };

    runDetection();
    return () => cancelAnimationFrame(animationId);
  }, [detector, currentPose, isCameraReady, feedback.isCorrect]);

  return (
    <Container size="xl" className="py-8">
      <div className="flex flex-col lg:flex-row gap-8 min-h-[80vh]">
        
        {/* Left Side: Live Feed */}
        <div className="flex-1 space-y-6">
          <Card className="relative overflow-hidden aspect-video bg-black rounded-3xl shadow-2xl border-4 border-[var(--color-primary)]/20">
            {!isCameraReady && (
              <div className="absolute inset-0 flex items-center justify-center bg-gray-900 z-10">
                <Loader />
              </div>
            )}
            <video
              ref={videoRef}
              className="absolute inset-0 w-full h-full object-cover scale-x-[-1]"
              playsInline
              muted
            />
            <canvas
              ref={canvasRef}
              width={640}
              height={480}
              className="absolute inset-0 w-full h-full object-cover scale-x-[-1] z-10"
            />
            
            {/* HUD Overlay */}
            <div className="absolute top-6 left-6 z-20">
              <div className={`px-4 py-2 rounded-full glass font-bold text-sm ${feedback.isCorrect ? 'text-[var(--color-primary)]' : 'text-[var(--color-accent)]'}`}>
                {currentPose} Mode
              </div>
            </div>

            <div className="absolute bottom-6 right-6 z-20 flex gap-2">
              <div className="px-6 py-3 glass rounded-2xl">
                <div className="text-[10px] uppercase font-bold text-[var(--color-text-muted)]">Accuracy</div>
                <div className="text-2xl font-black text-[var(--color-primary)]">{feedback.score}%</div>
              </div>
            </div>
          </Card>

          <Card className={`p-8 border-l-8 transition-all ${feedback.isCorrect ? 'border-[var(--color-primary)] bg-green-50/10' : 'border-[var(--color-accent)] bg-orange-50/10'}`}>
            <h3 className="text-xl font-bold mb-2 flex items-center gap-3">
              <span className="text-2xl">{feedback.isCorrect ? '✨' : '🧘'}</span>
              AI Guru Instructions
            </h3>
            <p className="text-lg text-[var(--color-text)] font-medium">
              {feedback.message}
            </p>
          </Card>
        </div>

        {/* Right Side: 3D Guidance & Controls */}
        <div className="w-full lg:w-96 flex flex-col gap-6">
          <div className="h-96">
            <ZenGuru3D poseName={currentPose} />
          </div>

          <Card className="p-6 space-y-4">
            <h4 className="font-bold text-[var(--color-text)]">Switch Pose</h4>
            <div className="grid grid-cols-1 gap-2">
              {['Tree Pose', 'Warrior II'].map(p => (
                <button
                  key={p}
                  onClick={() => setCurrentPose(p)}
                  className={`p-4 rounded-xl border-2 transition-all text-left font-bold ${
                    currentPose === p ? 'border-[var(--color-primary)] bg-[var(--color-secondary)]' : 'border-transparent bg-white/50 hover:bg-white/80'
                  }`}
                >
                  {p}
                </button>
              ))}
            </div>
          </Card>

          <Button variant="secondary" className="w-full glass" onClick={() => router.back()}>
            End Session
          </Button>
        </div>
      </div>
    </Container>
  );
}
