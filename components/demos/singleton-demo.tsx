'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { RotateCcw, Database, Zap } from 'lucide-react';

interface InstanceNode {
  id: number;
  x: number;
  y: number;
  color: string;
}

const COLORS = ['#ef4444', '#f97316', '#eab308', '#84cc16', '#06b6d4', '#8b5cf6', '#ec4899'];

export function SingletonDemo() {
  const [instances, setInstances] = useState<InstanceNode[]>([]);
  const [nextId, setNextId] = useState(1);
  const [singletonPulse, setSingletonPulse] = useState(false);
  const [memoryUsed, setMemoryUsed] = useState(0);

  const handleCreateWithout = () => {
    const angle = (instances.length * 137.5 * Math.PI) / 180;
    const radius = 60 + instances.length * 8;
    const newInst: InstanceNode = {
      id: nextId,
      x: 50 + Math.cos(angle) * Math.min(radius, 120),
      y: 50 + Math.sin(angle) * Math.min(radius, 80),
      color: COLORS[instances.length % COLORS.length],
    };
    setInstances((prev) => [...prev, newInst]);
    setNextId((n) => n + 1);
    setMemoryUsed((m) => m + Math.round(Math.random() * 40 + 20));
  };

  const handleReset = () => {
    setInstances([]);
    setNextId(1);
    setMemoryUsed(0);
  };

  const handleSingletonAccess = () => {
    setSingletonPulse(true);
    setTimeout(() => setSingletonPulse(false), 800);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="space-y-4"
    >
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Without Singleton — chaos visualization */}
        <div className="rounded-xl border border-red-500/30 bg-red-500/5 p-4 space-y-3">
          <div className="flex items-center justify-between">
            <h3 className="font-bold text-red-500 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse" />
              Without Singleton
            </h3>
            <span className="text-xs bg-red-500/20 text-red-500 px-2 py-0.5 rounded-full font-mono">
              {instances.length} instances
            </span>
          </div>

          {/* Bubble visualization */}
          <div className="relative h-44 rounded-lg bg-red-500/5 border border-red-500/20 overflow-hidden">
            <AnimatePresence>
              {instances.map((inst) => (
                <motion.div
                  key={inst.id}
                  initial={{ scale: 0, opacity: 0 }}
                  animate={{ scale: 1, opacity: 0.9 }}
                  exit={{ scale: 0, opacity: 0 }}
                  style={{
                    position: 'absolute',
                    left: `${inst.x}%`,
                    top: `${inst.y}%`,
                    transform: 'translate(-50%, -50%)',
                    backgroundColor: inst.color + '33',
                    borderColor: inst.color,
                  }}
                  className="w-10 h-10 rounded-full border-2 flex items-center justify-center text-xs font-bold"
                >
                  <span style={{ color: inst.color }}>#{inst.id}</span>
                </motion.div>
              ))}
            </AnimatePresence>
            {instances.length === 0 && (
              <div className="absolute inset-0 flex items-center justify-center text-xs text-muted-foreground">
                Click button to spawn instances
              </div>
            )}
          </div>

          {/* Memory bar */}
          <div className="space-y-1">
            <div className="flex justify-between text-xs">
              <span className="text-muted-foreground">Memory used</span>
              <span className="text-red-500 font-mono">{memoryUsed} MB</span>
            </div>
            <div className="h-2 rounded-full bg-red-500/10 overflow-hidden">
              <motion.div
                animate={{ width: `${Math.min(memoryUsed / 3, 100)}%` }}
                transition={{ duration: 0.4 }}
                className="h-full rounded-full bg-red-500"
              />
            </div>
          </div>

          <motion.button
            whileTap={{ scale: 0.96 }}
            onClick={handleCreateWithout}
            className="w-full py-2 rounded-lg bg-red-500/20 text-red-500 hover:bg-red-500/30 smooth-transition font-semibold text-sm"
          >
            new DatabaseConnection()
          </motion.button>
        </div>

        {/* With Singleton — single glowing node */}
        <div className="rounded-xl border border-accent/30 bg-accent/5 p-4 space-y-3">
          <div className="flex items-center justify-between">
            <h3 className="font-bold text-accent flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-accent animate-pulse" />
              With Singleton
            </h3>
            <span className="text-xs bg-accent/20 text-accent px-2 py-0.5 rounded-full font-mono">
              1 instance
            </span>
          </div>

          {/* Single node visualization */}
          <div className="relative h-44 rounded-lg bg-accent/5 border border-accent/20 overflow-hidden flex items-center justify-center">
            {/* Ripple rings */}
            {[1, 2, 3].map((i) => (
              <motion.div
                key={i}
                className="absolute rounded-full border border-accent/30"
                animate={{ scale: [1, 2.5], opacity: [0.5, 0] }}
                transition={{ duration: 2, repeat: Infinity, delay: i * 0.6, ease: 'easeOut' }}
                style={{ width: 60, height: 60 }}
              />
            ))}
            <motion.div
              animate={singletonPulse ? {
                scale: [1, 1.2, 1],
                boxShadow: ['0 0 0px rgba(34,211,238,0.3)', '0 0 40px rgba(34,211,238,0.8)', '0 0 0px rgba(34,211,238,0.3)'],
              } : {}}
              transition={{ duration: 0.5 }}
              className="relative z-10 w-20 h-20 rounded-full bg-accent/20 border-2 border-accent flex flex-col items-center justify-center"
            >
              <Database className="w-6 h-6 text-accent" />
              <span className="text-xs text-accent font-bold mt-1">DB #1</span>
            </motion.div>

            {/* Access arrows */}
            {[0, 1, 2].map((i) => {
              const angle = (i * 120 - 90) * (Math.PI / 180);
              return (
                <motion.div
                  key={i}
                  className="absolute text-xs text-accent/60 font-mono"
                  style={{
                    left: `${50 + Math.cos(angle) * 38}%`,
                    top: `${50 + Math.sin(angle) * 38}%`,
                    transform: 'translate(-50%, -50%)',
                  }}
                  animate={singletonPulse ? { opacity: [0, 1, 0], scale: [0.8, 1.1, 0.8] } : { opacity: 0.4 }}
                  transition={{ duration: 0.5, delay: i * 0.1 }}
                >
                  →
                </motion.div>
              );
            })}
          </div>

          {/* Memory bar */}
          <div className="space-y-1">
            <div className="flex justify-between text-xs">
              <span className="text-muted-foreground">Memory used</span>
              <span className="text-accent font-mono">24 MB</span>
            </div>
            <div className="h-2 rounded-full bg-accent/10 overflow-hidden">
              <div className="h-full w-8 rounded-full bg-accent" />
            </div>
          </div>

          <motion.button
            whileTap={{ scale: 0.96 }}
            onClick={handleSingletonAccess}
            className="w-full py-2 rounded-lg bg-accent/20 text-accent hover:bg-accent/30 smooth-transition font-semibold text-sm"
          >
            getInstance() → same ref
          </motion.button>
        </div>
      </div>

      {/* Stats comparison */}
      <div className="grid grid-cols-3 gap-3">
        {[
          { label: 'Instances', bad: instances.length, good: 1, unit: '' },
          { label: 'Memory', bad: memoryUsed, good: 24, unit: 'MB' },
          { label: 'Consistent', bad: instances.length > 1 ? 0 : 1, good: 1, unit: '' },
        ].map((stat) => (
          <div key={stat.label} className="p-3 rounded-xl bg-card/50 border border-border/50 text-center">
            <p className="text-xs text-muted-foreground mb-2">{stat.label}</p>
            <div className="flex justify-around">
              <div>
                <p className="text-xs text-muted-foreground">Without</p>
                <p className="font-bold text-red-500 text-sm">{stat.bad}{stat.unit}</p>
              </div>
              <div className="w-px bg-border/50" />
              <div>
                <p className="text-xs text-muted-foreground">With</p>
                <p className="font-bold text-accent text-sm">{stat.good}{stat.unit}</p>
              </div>
            </div>
          </div>
        ))}
      </div>

      <motion.button
        whileTap={{ scale: 0.97 }}
        onClick={handleReset}
        className="w-full py-2.5 rounded-xl bg-card/50 border border-border hover:border-accent/50 text-foreground hover:text-accent smooth-transition flex items-center justify-center gap-2"
      >
        <RotateCcw className="w-4 h-4" />
        Reset Demo
      </motion.button>
    </motion.div>
  );
}
