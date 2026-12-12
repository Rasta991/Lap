import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Terminal, Wifi, Battery, Volume2, Search, Folder, Globe, Settings, Shield } from 'lucide-react';
import { useAppStore } from '@/lib/store';

const APPS = [
  { id: "explorer", name: "Files", icon: Folder, color: "from-amber-400 to-yellow-600" },
  { id: "browser", name: "Browser", icon: Globe, color: "from-sky-400 to-blue-600" },
  { id: "settings", name: "Settings", icon: Settings, color: "from-gray-400 to-gray-600" },
];

export function Desktop() {
  const setPhase = useAppStore((s) => s.setPhase);
  const [clock, setClock] = useState(new Date());
  const [startOpen, setStartOpen] = useState(false);
  const [hackingOpen, setHackingOpen] = useState(false);

  useEffect(() => {
    const t = setInterval(() => setClock(new Date()), 1000);
    return () => clearInterval(t);
  }, []);

  useEffect(() => {
    if (!hackingOpen) return;
    const t = setTimeout(() => setPhase('terminal'), 1400);
    return () => clearTimeout(t);
  }, [hackingOpen, setPhase]);

  const timeStr = clock.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
  const dateStr = clock.toLocaleDateString([], { day: "numeric", month: "short", year: "numeric" });

  return (
    <div className="relative w-full h-full overflow-hidden select-none" style={{
      background: "radial-gradient(120% 100% at 20% 10%, #0e1630 0%, #060a16 45%, #030509 100%)",
    }}>
      {/* wallpaper */}
      <div className="absolute inset-0" style={{
        backgroundImage: "radial-gradient(circle at 75% 25%, rgba(59,130,246,0.12) 0%, transparent 55%), radial-gradient(circle at 15% 80%, rgba(16,185,129,0.08) 0%, transparent 50%)",
      }} />
      <svg className="absolute inset-0 w-full h-full opacity-[0.06]" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <pattern id="grid" width="48" height="48" patternUnits="userSpaceOnUse">
            <path d="M 48 0 L 0 0 0 48" fill="none" stroke="white" strokeWidth="0.5" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#grid)" />
      </svg>

      {/* desktop icons */}
      <div className="absolute top-4 left-3 flex flex-col gap-1">
        <motion.button
          whileTap={{ scale: 0.92 }}
          onClick={() => setHackingOpen(true)}
          className="flex flex-col items-center gap-1.5 p-2 rounded-lg focus:outline-none active:bg-white/10"
        >
          <div className="relative w-12 h-12 rounded-xl flex items-center justify-center" style={{
            background: "linear-gradient(135deg, #0d3b2a 0%, #06120d 100%)",
            boxShadow: "0 0 0 1px rgba(74,222,128,0.5), 0 0 18px rgba(74,222,128,0.35)",
          }}>
            <Terminal size={24} className="text-green-400" strokeWidth={2.2} />
            <div className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-green-400 flex items-center justify-center">
              <Shield size={9} className="text-black" strokeWidth={3} />
            </div>
          </div>
          <span className="text-white text-[10px] font-medium tracking-wide" style={{ textShadow: "0 1px 3px rgba(0,0,0,0.9)" }}>HACKING</span>
        </motion.button>
        {APPS.map((app) => (
          <motion.div key={app.id} whileTap={{ scale: 0.92 }} className="flex flex-col items-center gap-1.5 p-2 rounded-lg active:bg-white/10">
            <div className={"w-12 h-12 rounded-xl flex items-center justify-center bg-gradient-to-br " + app.color}>
              <app.icon size={24} className="text-white/95" strokeWidth={2} />
            </div>
            <span className="text-white text-[10px] font-medium" style={{ textShadow: "0 1px 3px rgba(0,0,0,0.9)" }}>{app.name}</span>
          </motion.div>
        ))}
      </div>

      {/* taskbar */}
      <div className="absolute bottom-0 inset-x-0 h-11 bg-black/55 backdrop-blur-2xl border-t border-white/10 flex items-center justify-between px-3 z-30">
        <div className="flex items-center gap-3">
          <motion.button
            whileTap={{ scale: 0.88 }}
            onClick={() => setStartOpen((v) => !v)}
            className="w-8 h-8 rounded-md flex items-center justify-center hover:bg-white/10"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
              <rect x="3" y="3" width="8" height="8" rx="1" fill="#4db2ff" />
              <rect x="13" y="3" width="8" height="8" rx="1" fill="#4db2ff" opacity="0.75" />
              <rect x="3" y="13" width="8" height="8" rx="1" fill="#4db2ff" opacity="0.75" />
              <rect x="13" y="13" width="8" height="8" rx="1" fill="#4db2ff" opacity="0.5" />
            </svg>
          </motion.button>
          <Search size={17} className="text-white/70" />
        </div>
        <div className="flex items-center gap-2.5 text-white/85">
          <Wifi size={14} />
          <Volume2 size={14} />
          <Battery size={16} />
          <div className="text-right leading-tight ml-1">
            <div className="text-[11px]">{timeStr}</div>
            <div className="text-[8px] text-white/60">{dateStr}</div>
          </div>
        </div>
      </div>

      {/* start menu */}
      <AnimatePresence>
        {startOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.96 }}
            transition={{ duration: 0.18 }}
            className="absolute bottom-12 left-2 right-2 bg-[#0c1220]/95 backdrop-blur-2xl rounded-xl border border-white/10 p-4 z-40"
            style={{ boxShadow: "0 20px 60px rgba(0,0,0,0.7)" }}
          >
            <div className="text-white/50 text-[10px] uppercase tracking-widest mb-3">Pinned</div>
            <div className="grid grid-cols-3 gap-3 mb-4">
              <button onClick={() => { setStartOpen(false); setHackingOpen(true); }} className="flex flex-col items-center gap-2 p-2 rounded-lg active:bg-white/10">
                <div className="w-11 h-11 rounded-lg flex items-center justify-center" style={{
                  background: "linear-gradient(135deg, #0d3b2a 0%, #06120d 100%)",
                  boxShadow: "0 0 0 1px rgba(74,222,128,0.5)",
                }}>
                  <Terminal size={20} className="text-green-400" />
                </div>
                <span className="text-white text-[9px]">HACKING</span>
              </button>
              {APPS.map((a) => (
                <div key={a.id} className="flex flex-col items-center gap-2 p-2 rounded-lg opacity-90">
                  <div className={"w-11 h-11 rounded-lg flex items-center justify-center bg-gradient-to-br " + a.color}>
                    <a.icon size={20} className="text-white/95" />
                  </div>
                  <span className="text-white text-[9px]">{a.name}</span>
                </div>
              ))}
            </div>
            <div className="h-px bg-white/10 mb-3" />
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="w-7 h-7 rounded-full bg-gradient-to-br from-emerald-400 to-teal-600 flex items-center justify-center text-[10px] font-bold text-white">M</div>
                <span className="text-white text-xs">Mustafa</span>
              </div>
              <span className="text-white/40 text-[10px]">Power</span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* HACKING app opening animation */}
      <AnimatePresence>
        {hackingOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.1, borderRadius: 32 }}
            animate={{ opacity: 1, scale: 1, borderRadius: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="absolute inset-0 z-50 bg-black flex items-center justify-center"
          >
            <div className="text-center">
              <motion.div
                animate={{ scale: [1, 1.15, 1] }}
                transition={{ duration: 1.2, repeat: Infinity }}
                className="w-20 h-20 mx-auto rounded-2xl flex items-center justify-center mb-4"
                style={{
                  background: "linear-gradient(135deg, #0d3b2a 0%, #06120d 100%)",
                  boxShadow: "0 0 0 1px rgba(74,222,128,0.6), 0 0 40px rgba(74,222,128,0.4)",
                }}
              >
                <Terminal size={40} className="text-green-400" />
              </motion.div>
              <div className="text-green-400 font-mono-ui text-sm tracking-widest crt-glow">HACKING</div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="scanlines pointer-events-none absolute inset-0 z-20 opacity-40" />
    </div>
  );
}