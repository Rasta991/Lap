import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Fingerprint } from 'lucide-react';

const CHARS = '0123456789ABCDEF#$%&@!?';

function randomChars(n: number) {
  return Array.from({ length: n }, () => CHARS[Math.floor(Math.random() * CHARS.length)]).join('');
}

export function EncryptionOverlay({ active, onComplete }: { active: boolean; onComplete: () => void }) {
  const [progress, setProgress] = useState(0);
  const [matrix, setMatrix] = useState<string[]>([]);

  useEffect(() => {
    if (!active) return;
    const matrixTimer = setInterval(() => {
      setMatrix((prev) => [...prev.slice(-15), randomChars(30)]);
    }, 90);
    const progTimer = setInterval(() => {
      setProgress((p) => {
        if (p >= 100) {
          clearInterval(progTimer);
          clearInterval(matrixTimer);
          setTimeout(onComplete, 400);
          return 100;
        }
        return p + 2;
      });
    }, 60);
    return () => { clearInterval(matrixTimer); clearInterval(progTimer); };
  }, [active, onComplete]);

  return (
    <AnimatePresence>
      {active && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="absolute inset-0 z-30 bg-black/95 flex flex-col items-center justify-center px-6"
        >
          <motion.div
            animate={{ rotate: [0, 5, -5, 0] }}
            transition={{ duration: 1.4, repeat: Infinity }}
            className="mb-6"
          >
            <Fingerprint size={52} className="text-green-400" style={{ filter: 'drop-shadow(0 0 12px rgba(74,222,128,0.7))' }} />
          </motion.div>

          <div className="w-full max-w-xs border border-green-900/50 rounded overflow-hidden mb-5 bg-black/60">
            {matrix.map((row, i) => (
              <div key={i} className="font-mono-ui text-[8px] tracking-widest leading-4"
                style={{ color: i === matrix.length - 1 ? '#4ade80' : '#14532d' }}>
                {row}
              </div>
            ))}
          </div>

          <div className="w-full max-w-xs">
            <div className="flex justify-between font-mono-ui text-[10px] text-cyan-400 mb-1">
              <span>ENCRYPTING SESSION</span>
              <span>{Math.min(100, progress)}%</span>
            </div>
            <div className="w-full h-1.5 bg-green-950 rounded-full overflow-hidden">
              <div className="h-full bg-gradient-to-r from-green-500 to-cyan-400 transition-all duration-75"
                style={{ width: Math.min(100, progress) + '%', boxShadow: '0 0 10px rgba(34,211,238,0.6)' }} />
            </div>
            <div className="font-mono-ui text-[9px] text-green-700 mt-3 text-center tracking-widest">
              AES-256 / TLS 1.3 / ZERO-KNOWLEDGE TUNNEL
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
