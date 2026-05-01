'use client';

import { Pattern } from '@/lib/patterns';
import { motion } from 'framer-motion';
import { Layers, Link2, RefreshCw } from 'lucide-react';

interface HeroSectionProps {
  pattern: Pattern;
}

const CATEGORY_ICONS = {
  creational: <Layers className="w-3.5 h-3.5" />,
  structural: <Link2 className="w-3.5 h-3.5" />,
  behavioral: <RefreshCw className="w-3.5 h-3.5" />,
};

export function HeroSection({ pattern }: HeroSectionProps) {
  const icon = CATEGORY_ICONS[pattern.category] ?? <Layers className="w-3.5 h-3.5" />;

  return (
    <section className="relative overflow-hidden py-8 md:py-16 px-4 md:px-8">
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-20 left-1/3 w-48 md:w-96 h-48 md:h-96 bg-accent/5 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-48 md:w-96 h-48 md:h-96 bg-secondary/5 rounded-full blur-3xl" />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="space-y-3 md:space-y-6"
      >
        {/* Category badge */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.1, duration: 0.4 }}
          className="inline-block"
        >
          <div className="px-3 md:px-4 py-1.5 md:py-2 rounded-full bg-accent/20 border border-accent/50 text-xs md:text-sm font-semibold text-accent flex items-center gap-2">
            {icon}
            <span className="capitalize">{pattern.category}</span>
          </div>
        </motion.div>

        {/* Pattern name */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.6 }}
          className="text-4xl md:text-6xl font-bold text-balance leading-tight"
        >
          {pattern.name}
        </motion.h1>

        {/* Tagline */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.6 }}
          className="text-lg md:text-2xl text-muted-foreground max-w-3xl"
        >
          {pattern.tagline}
        </motion.p>

        {/* Real-world example chip */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.6 }}
          className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-3 pt-2 md:pt-4"
        >
          <span className="text-xs md:text-sm font-semibold text-foreground whitespace-nowrap">Real-World:</span>
          <div className="px-3 md:px-4 py-2 rounded-lg bg-card/50 border border-border/50 text-xs md:text-sm font-medium text-accent">
            {pattern.realWorldExample}
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
}
