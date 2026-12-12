import { useEffect, useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { LaptopScene } from '@/three/LaptopScene';
import { BootScreen } from '@/components/BootScreen';
import { Desktop } from '@/components/Desktop';
import { Terminal } from '@/components/Terminal';
import { useAppStore } from '@/lib/store';
import type { ExperienceProps } from '@/lib/types';

type ScreenStage = 'scene' | 'boot' | 'boot-active' | 'desktop' | 'terminal' | 'enter' | 'done';

export default function App({ onComplete }: ExperienceProps) {
  const phase = useAppStore((s) => s.phase);
  const lidOpen = useAppStore((s) => s.lidOpen);
  const setPhase = useAppStore((s) => s.setPhase);
  const setLidOpen = useAppStore((s) => s.setLidOpen);
  const [screen, setScreen] = useState<ScreenStage>('scene');
  const [enterProgress, setEnterProgress] = useState(0);

  const handleTap = useCallback(() => {
    if (screen !== 'scene') return;
    setScreen('boot');
    let val = 0;
    const t = setInterval(() => {
      val += 0.04;
      setLidOpen(Math.min(1, val));
      if (val >= 1) {
        clearInterval(t);
        setTimeout(() => setScreen('boot-active'), 1200);
      }
    }, 40);
  }, [screen, setLidOpen]);

  useEffect(() => {
    if (phase === 'desktop') setScreen('desktop');
    if (phase === 'terminal') setScreen('terminal');
  }, [phase]);

  useEffect(() => {
    if (screen !== 'enter') return;
    let p = 0;
    const t = setInterval(() => {
      p += 2;
      setEnterProgress(Math.min(100, p));
      if (p >= 100) {
        clearInterval(t);
        setTimeout(() => {
          setScreen('done');
          if (onComplete) onComplete();
        }, 500);
      }
    }, 50);
    return () => clearInterval(t);
  }, [screen, onComplete]);

  return (
    <div className="fixed inset-0 bg-[#05070a] overflow-hidden">
      {/* 3D laptop scene */}
      <AnimatePresence>
        {(screen === 'scene' || screen === 'boot') && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1 }}
            className="absolute inset-0"
          >
            <LaptopScene openAmount={lidOpen} focus={screen === 'boot'} onTap={handleTap} />
          </motion.div>
        )}
      </AnimatePresence>

      {/* "Touch to begin" instruction */}
      {screen === 'scene' && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.2, duration: 0.8 }}
          className="absolute bottom-20 inset-x-0 flex flex-col items-center pointer-events-none z-10"
        >
          <motion.div
            animate={{ opacity: [0.5, 1, 0.5] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="px-5 py-2.5 rounded-full border border-white/15 bg-black/40 backdrop-blur-md"
          >
            <span className="text-white/85 text-[11px] tracking-[0.3em] font-mono-ui">TOUCH THE LAPTOP TO BEGIN</span>
          </motion.div>
        </motion.div>
      )}

      {/* Laptop screen content (boot + desktop + terminal) */}
      <AnimatePresence mode="wait">
        {(screen === 'boot-active' || screen === 'desktop' || screen === 'terminal' || screen === 'enter') && (
          <motion.div
            key="laptop-screen"
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: screen === 'enter' ? 1.3 : 0.9, filter: 'blur(8px)' }}
            transition={{ duration: screen === 'enter' ? 1.2 : 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="absolute inset-0 z-20"
            style={{ perspective: 1200 }}
          >
            <div className="w-full h-full" style={{ transform: 'rotateX(2deg)' }}>
              {screen === 'boot-active' && <BootScreen />}
              {screen === 'desktop' && <Desktop />}
              {screen === 'terminal' && <Terminal onComplete={() => setScreen('enter')} />}
              {screen === 'enter' && <EnterTransition progress={enterProgress} />}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Final zoom into screen overlay */}
      {screen === 'enter' && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="absolute inset-0 pointer-events-none z-40"
          style={{ background: 'radial-gradient(circle at center, transparent 30%, rgba(0,0,0,0.9) 100%)' }}
        />
      )}

      {screen === 'done' && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="absolute inset-0 flex items-center justify-center bg-[#05070a] z-50"
        >
          <div className="text-center px-6">
            <motion.div
              animate={{ scale: [1, 1.05, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="w-16 h-16 mx-auto mb-6 rounded-full border-2 border-green-400/60 flex items-center justify-center"
              style={{ boxShadow: '0 0 30px rgba(74,222,128,0.3)' }}
            >
              <div className="w-8 h-8 rounded-full bg-green-400/80" />
            </motion.div>
            <div className="font-mono-ui text-green-400 text-sm tracking-[0.3em] crt-glow mb-3">CONNECTION COMPLETE</div>
            <div className="text-white/50 text-xs max-w-xs leading-relaxed">
              The real website would now load here. This is where your site takes over.
            </div>
          </div>
        </motion.div>
      )}
    </div>
  );
}

function EnterTransition({ progress }: { progress: number }) {
  return (
    <div className="w-full h-full bg-black flex flex-col items-center justify-center font-mono-ui">
      <div className="text-cyan-400 text-xs tracking-[0.3em] mb-6 crt-glow-cyan">ENTERING TARGET</div>
      <div className="w-56 h-1 bg-cyan-950 rounded-full overflow-hidden">
        <div className="h-full bg-gradient-to-r from-green-400 to-cyan-400" style={{ width: progress + '%', boxShadow: '0 0 12px rgba(34,211,238,0.7)' }} />
      </div>
      <div className="font-lcd text-cyan-300 text-2xl mt-4">{progress}%</div>
      <div className="text-green-800 text-[9px] mt-4 tracking-widest">DECRYPTING LANDING PAGE</div>
    </div>
  );
}
