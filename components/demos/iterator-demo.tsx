'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronRight, ChevronLeft, RotateCcw, CheckCircle2 } from 'lucide-react';

const items = [
  { id: 1, name: 'Singleton', desc: 'Single Instance', color: '#22d3ee' },
  { id: 2, name: 'Factory', desc: 'Create Objects', color: '#818cf8' },
  { id: 3, name: 'Observer', desc: 'Notify Changes', color: '#34d399' },
  { id: 4, name: 'Strategy', desc: 'Algorithm Families', color: '#f59e0b' },
  { id: 5, name: 'Decorator', desc: 'Add Behavior', color: '#f472b6' },
];

export function IteratorDemo() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [visited, setVisited] = useState<Set<number>>(new Set([0]));
  const [direction, setDirection] = useState<'next' | 'prev'>('next');

  const hasNext = currentIndex < items.length - 1;
  const hasPrev = currentIndex > 0;
  const current = items[currentIndex];

  const next = () => {
    if (hasNext) {
      setDirection('next');
      const ni = currentIndex + 1;
      setCurrentIndex(ni);
      setVisited((v) => new Set([...v, ni]));
    }
  };

  const prev = () => {
    if (hasPrev) {
      setDirection('prev');
      setCurrentIndex(currentIndex - 1);
    }
  };

  const reset = () => {
    setCurrentIndex(0);
    setVisited(new Set([0]));
    setDirection('next');
  };

  const jumpTo = (idx: number) => {
    setDirection(idx > currentIndex ? 'next' : 'prev');
    setCurrentIndex(idx);
    setVisited((v) => new Set([...v, idx]));
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="space-y-4"
    >
      {/* Iterator state badges */}
      <div className="grid grid-cols-3 gap-3">
        {[
          { label: 'index', value: currentIndex, color: 'text-accent' },
          { label: 'hasNext()', value: hasNext ? 'true' : 'false', color: hasNext ? 'text-emerald-500' : 'text-red-500' },
          { label: 'visited', value: `${visited.size}/${items.length}`, color: 'text-secondary' },
        ].map((s) => (
          <div key={s.label} className="p-3 rounded-xl bg-card/50 border border-border/50 text-center">
            <p className="text-xs text-muted-foreground font-mono mb-1">{s.label}</p>
            <motion.p
              key={s.value}
              initial={{ scale: 1.15, opacity: 0.6 }}
              animate={{ scale: 1, opacity: 1 }}
              className={`text-lg font-bold font-mono ${s.color}`}
            >
              {s.value}
            </motion.p>
          </div>
        ))}
      </div>

      {/* Current element card */}
      <div className="relative overflow-hidden rounded-2xl border-2 border-accent/40 bg-gradient-to-br from-accent/10 to-secondary/10 p-6">
        {/* Background glow */}
        <motion.div
          key={currentIndex}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="absolute inset-0 pointer-events-none"
          style={{ background: `radial-gradient(circle at 50% 50%, ${current.color}20 0%, transparent 70%)` }}
        />

        <AnimatePresence mode="wait">
          <motion.div
            key={currentIndex}
            initial={{ opacity: 0, x: direction === 'next' ? 40 : -40 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: direction === 'next' ? -40 : 40 }}
            transition={{ duration: 0.3, ease: 'easeOut' }}
            className="relative text-center space-y-2"
          >
            <motion.div
              animate={{ scale: [1, 1.1, 1] }}
              transition={{ duration: 0.4 }}
              className="w-12 h-12 rounded-xl mx-auto flex items-center justify-center font-bold text-lg"
              style={{ backgroundColor: current.color + '25', color: current.color, border: `2px solid ${current.color}60` }}
            >
              {current.id}
            </motion.div>
            <h3 className="text-2xl font-bold text-foreground">{current.name}</h3>
            <p className="text-muted-foreground">{current.desc}</p>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-mono"
              style={{ backgroundColor: current.color + '20', color: current.color }}>
              iterator.next() → [{currentIndex}]
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Collection visualization */}
      <div className="space-y-2">
        <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Collection</p>
        <div className="flex gap-2 overflow-x-auto pb-1">
          {items.map((item, idx) => (
            <motion.button
              key={item.id}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => jumpTo(idx)}
              className={`flex-shrink-0 flex flex-col items-center gap-1.5 p-3 rounded-xl border-2 smooth-transition min-w-[72px] ${
                idx === currentIndex
                  ? 'border-accent bg-accent/20'
                  : visited.has(idx)
                    ? 'border-border bg-card/50'
                    : 'border-border/30 bg-card/20 opacity-60'
              }`}
            >
              <div
                className="w-8 h-8 rounded-lg flex items-center justify-center text-xs font-bold"
                style={{ backgroundColor: item.color + '25', color: item.color, border: `1.5px solid ${item.color}50` }}
              >
                {item.id}
              </div>
              <span className="text-xs font-medium text-foreground">{item.name}</span>
              <span className="text-xs font-mono text-muted-foreground">[{idx}]</span>
              {visited.has(idx) && idx !== currentIndex && (
                <CheckCircle2 className="w-3 h-3 text-emerald-500" />
              )}
              {idx === currentIndex && (
                <motion.div
                  animate={{ scale: [1, 1.3, 1] }}
                  transition={{ duration: 0.8, repeat: Infinity }}
                  className="w-2 h-2 rounded-full bg-accent"
                />
              )}
            </motion.button>
          ))}
        </div>
      </div>

      {/* Navigation */}
      <div className="flex gap-3">
        <motion.button
          whileTap={{ scale: 0.95 }}
          onClick={prev}
          disabled={!hasPrev}
          className="flex items-center gap-2 px-4 py-3 rounded-xl bg-card/50 border border-border hover:border-accent/50 disabled:opacity-40 disabled:cursor-not-allowed smooth-transition font-medium"
        >
          <ChevronLeft className="w-4 h-4" />
          previous()
        </motion.button>
        <motion.button
          whileTap={{ scale: 0.95 }}
          onClick={next}
          disabled={!hasNext}
          className="flex-1 flex items-center justify-center gap-2 py-3 rounded-xl bg-accent text-accent-foreground font-semibold disabled:opacity-40 disabled:cursor-not-allowed hover:opacity-90 smooth-transition shadow-lg shadow-accent/20"
        >
          next()
          <ChevronRight className="w-4 h-4" />
        </motion.button>
        <motion.button
          whileTap={{ scale: 0.95 }}
          onClick={reset}
          className="px-4 py-3 rounded-xl bg-card/50 border border-border hover:border-accent/50 smooth-transition"
        >
          <RotateCcw className="w-4 h-4" />
        </motion.button>
      </div>
    </motion.div>
  );
}
