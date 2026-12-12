import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { BIOS_LINES, BOOT_MESSAGES } from '@/lib/bootScripts';
import { useAppStore } from '@/lib/store';

export function BootScreen() {
  const setPhase = useAppStore((s) => s.setPhase);
  const [biosLines, setBiosLines] = useState<string[]>([]);
  const [showLogo, setShowLogo] = useState(false);
  const [msgIdx, setMsgIdx] = useState(0);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let i = 0;
    const biosTimer = setInterval(() => {
      i++;
      setBiosLines(BIOS_LINES.slice(0, i));
      if (i >= BIOS_LINES.length) {
        clearInterval(biosTimer);
        setTimeout(() => setShowLogo(true), 500);
      }
    }, 420);
    return () => clearInterval(biosTimer);
  }, []);

  useEffect(() => {
    if (!showLogo) return;
    const msgTimer = setInterval(() => {
      setMsgIdx((v) => {
        if (v < BOOT_MESSAGES.length - 1) return v + 1;
        return v;
      });
    }, 900);
    const progTimer = setInterval(() => {
      setProgress((v) => {
        if (v >= 100) {
          clearInterval(progTimer);
          setTimeout(() => setPhase("desktop"), 600);
          return 100;
        }
        return Math.min(100, v + 4);
      });
    }, 130);
    return () => {
      clearInterval(msgTimer);
      clearInterval(progTimer);
    };
  }, [showLogo, setPhase]);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="w-full h-full bg-black font-mono-ui text-[11px] leading-relaxed text-gray-300 p-4 relative overflow-hidden"
    >
      {biosLines.map((line, i) => (
        <motion.div key={i} initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="whitespace-pre">
          {line}
        </motion.div>
      ))}
      {showLogo && (
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6 }}
          className="absolute inset-0 flex flex-col items-center justify-center bg-black"
        >
          <div className="relative mb-8">
            <motion.div
              animate={{ boxShadow: ["0 0 20px rgba(59,130,246,0.6)", "0 0 45px rgba(59,130,246,0.9)", "0 0 20px rgba(59,130,246,0.6)"] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="w-16 h-16 rounded-2xl bg-gradient-to-br from-sky-400 to-blue-600 flex items-center justify-center"
            >
              <svg width="36" height="36" viewBox="0 0 24 24" fill="none">
                <rect x="3" y="3" width="8" height="8" rx="1.5" fill="white" />
                <rect x="13" y="3" width="8" height="8" rx="1.5" fill="white" opacity="0.7" />
                <rect x="3" y="13" width="8" height="8" rx="1.5" fill="white" opacity="0.7" />
                <rect x="13" y="13" width="8" height="8" rx="1.5" fill="white" opacity="0.45" />
              </svg>
            </motion.div>
          </div>
          <div className="text-white/90 text-sm tracking-wide mb-6">{BOOT_MESSAGES[msgIdx]}</div>
          <div className="w-40 h-[3px] bg-white/10 rounded-full overflow-hidden">
            <div className="h-full bg-sky-400 transition-all duration-150" style={{ width: progress + "%" }} />
          </div>
          <div className="text-white/40 text-[10px] mt-3 font-lcd">{progress}%</div>
        </motion.div>
      )}
      <div className="absolute bottom-3 right-4 text-white/25 text-[9px]">AXION BIOS (C) 2026</div>
    </motion.div>
  );
}