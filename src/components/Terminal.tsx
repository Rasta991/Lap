import { useEffect, useRef, useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Shield, Radar, FileSearch, Lock, LogIn, Wifi, Cpu, Activity, ChevronRight } from 'lucide-react';
import { useAppStore } from '@/lib/store';
import type { TerminalStage } from '@/lib/types';
import { TERMINAL_WELCOME, SCAN_LINES, ANALYZE_LINES } from '@/lib/bootScripts';
import { EncryptionOverlay } from './EncryptionOverlay';

const HEX = '0123456789ABCDEF';
const randomHex = (n: number) =>
  Array.from({ length: n }, () => HEX[Math.floor(Math.random() * 16)]).join('');

function useLineReveal(lines: string[], ms: number, onDone?: () => void) {
  const [shown, setShown] = useState(0);
  useEffect(() => {
    setShown(0);
    let i = 0;
    const t = setInterval(() => {
      i++;
      setShown(i);
      if (i >= lines.length) {
        clearInterval(t);
        if (onDone) setTimeout(onDone, 700);
      }
    }, ms);
    return () => clearInterval(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [lines]);
  return shown;
}

function Progress({ label }: { label: string }) {
  const [p, setP] = useState(0);
  useEffect(() => {
    const t = setInterval(() => {
      setP((v) => {
        if (v >= 100) { clearInterval(t); return 100; }
        return v + Math.ceil(Math.random() * 5);
      });
    }, 90);
    return () => clearInterval(t);
  }, []);
  return (
    <div className="font-mono-ui text-[11px] text-green-400/80 crt-glow">
      {label} [{p.toString().padStart(3, ' ')}%]
      <div className="w-full h-1 bg-green-900/50 mt-1 rounded-full overflow-hidden">
        <div className="h-full bg-green-400 transition-all duration-100" style={{ width: Math.min(100, p) + '%' }} />
      </div>
    </div>
  );
}

function ActionButtons({ onAction, disabled }: { onAction: (id: string) => void; disabled: boolean }) {
  const actions = [
    { id: 'scan', label: 'SCAN WEBSITE', icon: Radar, num: '01' },
    { id: 'analyze', label: 'ANALYZE WEBSITE', icon: FileSearch, num: '02' },
    { id: 'encrypt-sim', label: 'ENCRYPTION SIMULATION', icon: Lock, num: '03' },
  ];
  return (
    <div className="grid grid-cols-1 gap-2.5 py-3">
      {actions.map((a) => (
        <motion.button
          key={a.id}
          whileTap={{ scale: 0.97 }}
          disabled={disabled}
          onClick={() => onAction(a.id)}
          className="group flex items-center gap-3 px-4 py-3.5 rounded-lg border border-green-500/30 bg-green-950/20 active:bg-green-900/30 disabled:opacity-40 text-left transition-colors"
        >
          <span className="font-lcd text-[10px] text-green-600">{a.num}</span>
          <a.icon size={18} className="text-cyan-400" />
          <span className="font-mono-ui text-xs tracking-wider text-green-300 flex-1">{a.label}</span>
          <ChevronRight size={15} className="text-green-600 group-active:translate-x-1 transition-transform" />
        </motion.button>
      ))}
      <motion.button
        whileTap={{ scale: 0.97 }}
        onClick={() => onAction('access')}
        className="flex items-center justify-center gap-2 px-4 py-4 rounded-lg border border-cyan-400/60 bg-cyan-950/30 active:bg-cyan-900/40 text-cyan-300 font-mono-ui text-sm tracking-[0.2em]"
        style={{ boxShadow: '0 0 24px rgba(34,211,238,0.15), inset 0 0 12px rgba(34,211,238,0.05)' }}
      >
        <LogIn size={17} />
        ACCESS WEBSITE
      </motion.button>
    </div>
  );
}

export function Terminal({ onComplete }: { onComplete: () => void }) {
  const setLidOpen = useAppStore((s) => s.setLidOpen);
  const [stage, setStage] = useState<TerminalStage>('password');
  const [password, setPassword] = useState('');
  const [scramble, setScramble] = useState('');
  const [history, setHistory] = useState<string[]>([]);
  const [finalCount, setFinalCount] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const onCompleteRef = useRef(onComplete);
  onCompleteRef.current = onComplete;
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => { setLidOpen(1); }, [setLidOpen]);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: 'smooth' });
  }, [history, stage]);

  useEffect(() => {
    if (stage !== 'password') return;
    const t = setInterval(() => setScramble(randomHex(24)), 80);
    return () => clearInterval(t);
  }, [stage]);

  const submitPassword = useCallback(() => {
    if (!password.trim()) return;
    setStage('encrypting');
    setTimeout(() => setStage('granted'), 3200);
  }, [password]);

  const runAction = useCallback((id: string) => {
    if (id === 'scan') {
      setStage('scan');
    } else if (id === 'analyze') {
      setStage('analyze');
    } else if (id === 'encrypt-sim') {
      setStage('encrypt-sim');
    } else if (id === 'access') {
      setStage('final');
      setFinalCount(5);
    }
  }, []);

  useEffect(() => {
    if (stage !== 'final') return;
    const t = setInterval(() => {
      setFinalCount((v) => {
        if (v <= 1) {
          clearInterval(t);
          setTimeout(() => onCompleteRef.current(), 600);
          return 0;
        }
        return v - 1;
      });
    }, 900);
    return () => clearInterval(t);
  }, [stage]);

  const targetDone = useLineReveal(
    ['> TARGET WEBSITE IDENTIFIED', '> TARGET: MUSTAFAS WEBSITE', '> PROTOCOL: SIMULATED / EDUCATIONAL'],
    700,
    () => setStage('target'),
  );
  void targetDone;

  return (
    <div className="w-full h-full bg-[#020403] relative overflow-hidden flex flex-col" onClick={() => inputRef.current?.focus()}>
      <EncryptionOverlay active={stage === 'encrypting'} onComplete={() => setStage('granted')} />

      <div className="scanlines pointer-events-none absolute inset-0 z-20 opacity-60" />

      {/* header */}
      <div className="flex items-center gap-2 px-4 pt-4 pb-2 border-b border-green-900/50 relative z-10">
        <Shield size={15} className="text-green-400" />
        <span className="font-mono-ui text-[11px] tracking-widest text-green-400 crt-glow">MUSTAFA SECURITY TERMINAL</span>
        <div className="flex-1" />
        <Wifi size={12} className="text-green-600" />
        <Cpu size={12} className="text-green-600" />
        <Activity size={12} className="text-green-600" />
      </div>

      <div ref={scrollRef} className="flex-1 overflow-y-auto px-4 py-3 relative z-10">
        {stage === 'password' && (
          <div className="font-mono-ui text-[12px] leading-relaxed">
            {TERMINAL_WELCOME.map((l, i) => (
              <motion.div key={i} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: i * 0.3 }}
                className={l.includes('ESTABLISHED') ? 'text-cyan-400 crt-glow-cyan' : 'text-green-500 crt-glow'}>
                {l}
              </motion.div>
            ))}
            <div className="mt-6 text-green-400 crt-glow">ENTER ACCESS PASSWORD:</div>
            <div className="mt-3 flex items-center gap-2 border border-green-800/60 rounded px-3 py-2.5 bg-black/60">
              <span className="text-green-500">&gt;</span>
              <input
                ref={inputRef}
                type="text"
                autoFocus
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && submitPassword()}
                placeholder="type anything..."
                className="flex-1 bg-transparent outline-none text-green-300 font-mono-ui text-sm tracking-widest placeholder:text-green-900"
              />
            </div>
            <motion.button
              whileTap={{ scale: 0.97 }}
              onClick={submitPassword}
              disabled={!password.trim()}
              className="mt-4 w-full py-3.5 rounded border border-green-500/50 bg-green-950/30 text-green-300 font-mono-ui text-xs tracking-[0.3em] disabled:opacity-30 active:bg-green-900/50"
            >
              [ AUTHENTICATE ]
            </motion.button>
            <div className="mt-4 text-green-800 font-lcd text-[9px] break-all">{scramble}</div>
          </div>
        )}

        {stage === 'granted' && (
          <div className="pt-10 flex flex-col items-center text-center">
            <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: 'spring', stiffness: 200 }}>
              <div className="w-20 h-20 rounded-full border-2 border-green-400 flex items-center justify-center mb-6"
                style={{ boxShadow: '0 0 40px rgba(74,222,128,0.5)' }}>
                <Shield size={38} className="text-green-400" />
              </div>
            </motion.div>
            <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}
              className="font-mono-ui text-green-400 text-lg tracking-widest crt-glow">LOGIN SUCCESSFULLY</motion.div>
            <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.6 }}
              className="font-mono-ui text-cyan-300 text-xl tracking-[0.3em] mt-2 crt-glow-cyan">ACCESS GRANTED</motion.div>
          </div>
        )}

        {stage === 'target' && (
          <div className="font-mono-ui text-[12px] leading-relaxed">
            <div className="text-cyan-400 crt-glow-cyan">&gt; TARGET WEBSITE IDENTIFIED</div>
            <div className="text-green-400 crt-glow mt-2">&gt; TARGET: MUSTAFAS WEBSITE</div>
            <div className="text-green-700 mt-1">&gt; SIMULATION MODE: EDUCATIONAL</div>
            <div className="mt-6">
              <ActionButtons onAction={runAction} disabled={false} />
            </div>
            {history.map((h, i) => (
              <div key={i} className="text-green-800 text-[10px] mt-1">{h}</div>
            ))}
          </div>
        )}

        {stage === 'scan' && <ScanView onDone={() => setStage('target')} />}
        {stage === 'analyze' && <AnalyzeView onDone={() => setStage('target')} />}
        {stage === 'encrypt-sim' && <EncryptSimView onDone={() => setStage('target')} />}

        {stage === 'final' && (
          <div className="pt-8 flex flex-col items-center font-mono-ui">
            <div className="text-cyan-400 text-sm tracking-widest crt-glow-cyan mb-6">FINAL VERIFICATION SEQUENCE</div>
            <div className="w-32 h-32 rounded-full border-2 border-cyan-500/40 flex items-center justify-center relative"
              style={{ boxShadow: '0 0 50px rgba(34,211,238,0.3)' }}>
              <div className="absolute inset-0 rounded-full border border-cyan-400/60 pulse-ring" />
              <span className="font-lcd text-5xl text-cyan-300">{finalCount > 0 ? finalCount : 'GO'}</span>
            </div>
            <div className="text-green-600 text-[10px] mt-6 tracking-widest">TUNNEL ENCRYPTED / ROUTE MASKED</div>
          </div>
        )}
      </div>
    </div>
  );
}

function ScanView({ onDone }: { onDone: () => void }) {
  const shown = useLineReveal(SCAN_LINES, 550, onDone);
  return (
    <div className="font-mono-ui text-[11px] leading-relaxed">
      <div className="text-cyan-400 crt-glow-cyan mb-3 tracking-widest">[01] SCANNING WEBSITE...</div>
      <div className="relative border border-green-900/50 rounded overflow-hidden mb-4">
        <div className="p-3 space-y-1">
          {SCAN_LINES.slice(0, shown).map((l, i) => (
            <motion.div key={i} initial={{ opacity: 0, x: -8 }} animate={{ opacity: 1, x: 0 }} className="text-green-500">
              {l}
            </motion.div>
          ))}
        </div>
        <div className="scan-sweep absolute inset-x-0 top-0 h-8 bg-gradient-to-b from-transparent via-green-400/10 to-transparent" />
      </div>
      <Progress label="SCAN" />
    </div>
  );
}

function AnalyzeView({ onDone }: { onDone: () => void }) {
  const shown = useLineReveal(ANALYZE_LINES, 600, onDone);
  const [stat, setStat] = useState({ nodes: 0, packets: 0, threats: 0 });
  useEffect(() => {
    const t = setInterval(() => {
      setStat((s) => ({ nodes: s.nodes + 7, packets: s.packets + 23, threats: s.threats }));
    }, 200);
    return () => clearInterval(t);
  }, []);
  return (
    <div className="font-mono-ui text-[11px] leading-relaxed">
      <div className="text-cyan-400 crt-glow-cyan mb-3 tracking-widest">[02] ANALYZING WEBSITE...</div>
      <div className="grid grid-cols-3 gap-2 mb-4">
        {[
          { label: 'NODES', val: stat.nodes },
          { label: 'PACKETS', val: stat.packets },
          { label: 'THREATS', val: stat.threats },
        ].map((b) => (
          <div key={b.label} className="border border-cyan-900/50 rounded p-2 text-center bg-cyan-950/10">
            <div className="font-lcd text-cyan-300 text-base">{b.val}</div>
            <div className="text-[8px] text-cyan-700 mt-0.5">{b.label}</div>
          </div>
        ))}
      </div>
      <div className="relative border border-green-900/50 rounded overflow-hidden mb-4">
        <div className="p-3 space-y-1">
          {ANALYZE_LINES.slice(0, shown).map((l, i) => (
            <motion.div key={i} initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-green-500">{l}</motion.div>
          ))}
        </div>
        <div className="scan-sweep absolute inset-x-0 top-0 h-8 bg-gradient-to-b from-transparent via-cyan-400/10 to-transparent" />
      </div>
      <Progress label="ANALYSIS" />
    </div>
  );
}

function EncryptSimView({ onDone }: { onDone: () => void }) {
  const [rows, setRows] = useState<string[]>([]);
  useEffect(() => {
    const t = setInterval(() => {
      setRows((r) => [...r.slice(-14), randomHex(38)]);
    }, 120);
    const done = setTimeout(onDone, 4200);
    return () => { clearInterval(t); clearTimeout(done); };
  }, [onDone]);
  return (
    <div className="font-mono-ui text-[11px]">
      <div className="text-cyan-400 crt-glow-cyan mb-3 tracking-widest">[03] ENCRYPTION SIMULATION...</div>
      <div className="border border-green-900/50 rounded p-3 bg-black/50">
        {rows.map((r, i) => (
          <div key={i} className="font-lcd text-[9px] tracking-wider" style={{ color: i === rows.length - 1 ? '#4ade80' : '#166534' }}>
            {r}
          </div>
        ))}
      </div>
      <div className="mt-4">
        <Progress label="ENCRYPTION" />
      </div>
    </div>
  );
}
