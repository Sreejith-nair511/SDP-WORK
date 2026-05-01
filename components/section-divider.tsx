'use client';

import { motion } from 'framer-motion';

interface SectionDividerProps {
  title: string;
  description?: string;
}

export function SectionDivider({ title, description }: SectionDividerProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="py-8 md:py-16 border-t border-border/50 space-y-2 md:space-y-3"
    >
      <h2 className="text-2xl md:text-3xl font-bold text-foreground">{title}</h2>
      {description && (
        <p className="text-sm md:text-lg text-muted-foreground max-w-2xl">{description}</p>
      )}
    </motion.div>
  );
}
