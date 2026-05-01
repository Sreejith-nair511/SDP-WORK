'use client';

import { Pattern } from '@/lib/patterns';
import { motion } from 'framer-motion';
import { Lightbulb, Target } from 'lucide-react';

interface ConceptBreakdownProps {
  pattern: Pattern;
}

export function ConceptBreakdown({ pattern }: ConceptBreakdownProps) {
  return (
    <motion.section
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="py-8 md:py-12 space-y-4 md:space-y-6"
    >
      <div className="space-y-3 md:space-y-4">
        <h2 className="text-2xl md:text-3xl font-bold text-balance">Concept & Motivation</h2>

        {/* Concept */}
        <div className="p-4 md:p-6 rounded-lg border border-accent/30 bg-gradient-to-br from-accent/20 to-accent/5">
          <div className="flex items-start gap-3 md:gap-4">
            <Lightbulb className="w-5 md:w-6 h-5 md:h-6 text-accent flex-shrink-0 mt-1" />
            <div className="space-y-2 md:space-y-3">
              <h3 className="text-base md:text-lg font-semibold text-foreground">What is it?</h3>
              <p className="text-sm md:text-base text-foreground leading-relaxed">{pattern.concept}</p>
            </div>
          </div>
        </div>

        {/* Motivation */}
        <div className="p-4 md:p-6 rounded-lg border border-secondary/30 bg-gradient-to-br from-secondary/20 to-secondary/5">
          <div className="flex items-start gap-3 md:gap-4">
            <Target className="w-5 md:w-6 h-5 md:h-6 text-secondary flex-shrink-0 mt-1" />
            <div className="space-y-2 md:space-y-3">
              <h3 className="text-base md:text-lg font-semibold text-foreground">Why use it?</h3>
              <p className="text-sm md:text-base text-foreground leading-relaxed">{pattern.motivation}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Visual Concept Diagram placeholder */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        whileInView={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
        className="p-4 md:p-8 rounded-lg border border-border/50 bg-card/30 text-center"
      >
        <div className="h-32 md:h-48 flex items-center justify-center rounded-lg bg-gradient-accent bg-opacity-10 border border-accent/30">
          <p className="text-xs md:text-base text-muted-foreground font-semibold">
            {pattern.name} Pattern Diagram
          </p>
        </div>
      </motion.div>
    </motion.section>
  );
}
