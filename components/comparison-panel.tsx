'use client';

import { motion } from 'framer-motion';
import { CheckCircle, AlertCircle } from 'lucide-react';

interface ComparisonPanelProps {
  withoutCode: string;
  withCode: string;
  improvements: string[];
}

export function ComparisonPanel({
  withoutCode,
  withCode,
  improvements,
}: ComparisonPanelProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="space-y-4 md:space-y-6"
    >
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
        {/* Without Pattern */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
          className="space-y-2 md:space-y-3"
        >
          <div className="flex items-center gap-2 mb-3 md:mb-4">
            <AlertCircle className="w-4 md:w-5 h-4 md:h-5 text-red-500 flex-shrink-0" />
            <h3 className="font-bold text-sm md:text-base text-foreground">Without Pattern</h3>
          </div>

          <div className="p-2 md:p-4 rounded-lg bg-red-500/10 border border-red-500/30 overflow-x-auto">
            <pre className="text-xs text-red-400 dark:text-red-300 font-mono leading-relaxed whitespace-pre-wrap break-words">
              {withoutCode}
            </pre>
          </div>

          <div className="space-y-2 p-2 md:p-3 bg-red-500/10 border border-red-500/30 rounded-lg">
            <p className="text-xs font-semibold text-red-500 dark:text-red-400">Problems:</p>
            <ul className="text-xs text-red-500 dark:text-red-300 space-y-1">
              <li>Tightly coupled code</li>
              <li>Hard to extend or modify</li>
              <li>Difficult to test</li>
            </ul>
          </div>
        </motion.div>

        {/* With Pattern */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
          className="space-y-2 md:space-y-3"
        >
          <div className="flex items-center gap-2 mb-3 md:mb-4">
            <CheckCircle className="w-4 md:w-5 h-4 md:h-5 text-accent flex-shrink-0" />
            <h3 className="font-bold text-sm md:text-base text-foreground">With Pattern</h3>
          </div>

          <div className="p-2 md:p-4 rounded-lg bg-accent/10 border border-accent/30 overflow-x-auto">
            <pre className="text-xs text-accent font-mono leading-relaxed whitespace-pre-wrap break-words">
              {withCode}
            </pre>
          </div>

          <div className="space-y-2 p-2 md:p-3 bg-accent/10 border border-accent/30 rounded-lg">
            <p className="text-xs font-semibold text-accent">Benefits:</p>
            <ul className="text-xs text-accent space-y-1">
              <li>Clean, decoupled code</li>
              <li>Easy to extend</li>
              <li>Testable &amp; maintainable</li>
            </ul>
          </div>
        </motion.div>
      </div>

      {/* Improvements */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2, duration: 0.5 }}
        className="p-4 md:p-6 rounded-lg border border-accent/50 bg-gradient-to-r from-accent/20 to-accent/5"
      >
        <h3 className="font-bold text-sm md:text-base text-foreground mb-3 md:mb-4 flex items-center gap-2">
          <span className="w-1 h-4 md:h-5 bg-accent rounded-full" />
          Key Improvements
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 md:gap-4">
          {improvements.map((improvement, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="flex gap-2 md:gap-3 p-2 md:p-3 rounded-lg bg-card/50 border border-border/50"
            >
              <CheckCircle className="w-4 md:w-5 h-4 md:h-5 text-accent flex-shrink-0 mt-0.5" />
              <div>
                <p className="text-xs md:text-sm font-semibold text-foreground">{improvement}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </motion.div>
  );
}
