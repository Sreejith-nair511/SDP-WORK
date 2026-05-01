'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sun, Moon, Contrast } from 'lucide-react';

type Theme = 'light' | 'dark' | 'ocean';

interface ThemeConfig {
  label: string;
  icon: React.ReactNode;
  bg: string;
  surface: string;
  text: string;
  accent: string;
  border: string;
  buttonBg: string;
  buttonText: string;
  inputBg: string;
  badge: string;
  badgeText: string;
  glow: string;
}

const THEMES: Record<Theme, ThemeConfig> = {
  light: {
    label: 'Light Theme',
    icon: <Sun className="w-4 h-4" />,
    bg: '#f8fafc',
    surface: '#ffffff',
    text: '#0f172a',
    accent: '#0ea5e9',
    border: '#e2e8f0',
    buttonBg: '#0ea5e9',
    buttonText: '#ffffff',
    inputBg: '#f1f5f9',
    badge: '#dbeafe',
    badgeText: '#1d4ed8',
    glow: 'rgba(14,165,233,0.3)',
  },
  dark: {
    label: 'Dark Theme',
    icon: <Moon className="w-4 h-4" />,
    bg: '#0f172a',
    surface: '#1e293b',
    text: '#e2e8f0',
    accent: '#22d3ee',
    border: '#334155',
    buttonBg: '#22d3ee',
    buttonText: '#0f172a',
    inputBg: '#0f172a',
    badge: '#164e63',
    badgeText: '#22d3ee',
    glow: 'rgba(34,211,238,0.4)',
  },
  ocean: {
    label: 'Ocean Theme',
    icon: <Contrast className="w-4 h-4" />,
    bg: '#0c1445',
    surface: '#1a2a6c',
    text: '#e0f2fe',
    accent: '#38bdf8',
    border: '#1e3a8a',
    buttonBg: 'linear-gradient(135deg,#38bdf8,#818cf8)',
    buttonText: '#ffffff',
    inputBg: '#0c1445',
    badge: '#1e3a8a',
    badgeText: '#93c5fd',
    glow: 'rgba(56,189,248,0.5)',
  },
};

export function AbstractFactoryDemo() {
  const [theme, setTheme] = useState<Theme>('dark');
  const t = THEMES[theme];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="space-y-4"
    >
      {/* Factory selector */}
      <div className="flex gap-2">
        {(Object.keys(THEMES) as Theme[]).map((key) => (
          <motion.button
            key={key}
            whileTap={{ scale: 0.95 }}
            onClick={() => setTheme(key)}
            className={`flex-1 flex items-center justify-center gap-2 px-3 py-2.5 rounded-xl font-medium text-sm smooth-transition border ${
              theme === key
                ? 'bg-accent text-accent-foreground border-accent shadow-lg shadow-accent/20'
                : 'bg-card/50 border-border hover:border-accent/50 text-foreground'
            }`}
          >
            {THEMES[key].icon}
            <span className="hidden sm:inline">{THEMES[key].label.split(' ')[0]}</span>
          </motion.button>
        ))}
      </div>

      {/* Live UI preview — the "product family" */}
      <AnimatePresence mode="wait">
        <motion.div
          key={theme}
          initial={{ opacity: 0, scale: 0.97, y: 8 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.97, y: -8 }}
          transition={{ duration: 0.35 }}
          style={{ backgroundColor: t.bg, border: `1px solid ${t.border}` }}
          className="rounded-2xl p-5 space-y-4 shadow-xl"
        >
          {/* Header bar */}
          <div style={{ borderBottom: `1px solid ${t.border}` }} className="pb-3 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <motion.div
                animate={{ boxShadow: [`0 0 0px ${t.glow}`, `0 0 16px ${t.glow}`, `0 0 0px ${t.glow}`] }}
                transition={{ duration: 2, repeat: Infinity }}
                style={{ backgroundColor: t.accent }}
                className="w-3 h-3 rounded-full"
              />
              <span style={{ color: t.text }} className="font-bold text-sm">{t.label}</span>
            </div>
            <span style={{ backgroundColor: t.badge, color: t.badgeText }} className="text-xs px-2 py-0.5 rounded-full font-semibold">
              Factory Active
            </span>
          </div>

          {/* Button component */}
          <div className="space-y-1.5">
            <p style={{ color: t.text, opacity: 0.5 }} className="text-xs font-medium uppercase tracking-wider">Button</p>
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              style={{
                background: t.buttonBg,
                color: t.buttonText,
                border: `1px solid ${t.border}`,
                boxShadow: `0 4px 14px ${t.glow}`,
              }}
              className="w-full py-2.5 rounded-xl font-semibold text-sm"
            >
              Primary Action
            </motion.button>
          </div>

          {/* Input component */}
          <div className="space-y-1.5">
            <p style={{ color: t.text, opacity: 0.5 }} className="text-xs font-medium uppercase tracking-wider">Input</p>
            <div
              style={{ backgroundColor: t.inputBg, border: `1px solid ${t.accent}55`, color: t.text }}
              className="w-full px-3 py-2.5 rounded-xl text-sm flex items-center gap-2"
            >
              <span style={{ opacity: 0.5 }}>Search patterns...</span>
            </div>
          </div>

          {/* Card component */}
          <div className="space-y-1.5">
            <p style={{ color: t.text, opacity: 0.5 }} className="text-xs font-medium uppercase tracking-wider">Card</p>
            <div
              style={{ backgroundColor: t.surface, border: `1px solid ${t.border}` }}
              className="p-3 rounded-xl space-y-2"
            >
              <div className="flex items-center gap-2">
                <div style={{ backgroundColor: t.accent + '33', color: t.accent }} className="w-8 h-8 rounded-lg flex items-center justify-center text-sm font-bold">
                  S
                </div>
                <div>
                  <p style={{ color: t.text }} className="text-sm font-semibold">Singleton Pattern</p>
                  <p style={{ color: t.text, opacity: 0.5 }} className="text-xs">Creational</p>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </AnimatePresence>

      {/* Factory code insight */}
      <div className="p-4 rounded-xl bg-card/50 border border-border/50 space-y-2">
        <p className="text-xs font-semibold text-accent uppercase tracking-wider">Factory in action</p>
        <div className="font-mono text-xs space-y-1 text-muted-foreground">
          <p><span className="text-secondary">const</span> factory = <span className="text-accent">new {theme.charAt(0).toUpperCase() + theme.slice(1)}ThemeFactory()</span></p>
          <p><span className="text-secondary">const</span> btn = factory.<span className="text-foreground">createButton()</span>  <span className="opacity-50">// {t.label} button</span></p>
          <p><span className="text-secondary">const</span> input = factory.<span className="text-foreground">createInput()</span>  <span className="opacity-50">// {t.label} input</span></p>
          <p><span className="text-secondary">const</span> card = factory.<span className="text-foreground">createCard()</span>   <span className="opacity-50">// {t.label} card</span></p>
        </div>
      </div>
    </motion.div>
  );
}
