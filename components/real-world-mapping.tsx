'use client';

import { Pattern } from '@/lib/patterns';
import { motion } from 'framer-motion';

interface RealWorldMappingProps {
  pattern: Pattern;
}

export function RealWorldMapping({ pattern }: RealWorldMappingProps) {
  return (
    <motion.section
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="py-8 md:py-12 space-y-4 md:space-y-8"
    >
      <div>
        <h2 className="text-2xl md:text-3xl font-bold mb-1 md:mb-2">Real-World Mappings</h2>
        <p className="text-xs md:text-base text-muted-foreground">
          See how this pattern applies to practical, everyday scenarios
        </p>
      </div>

      <div className="grid grid-cols-1 gap-3 md:gap-6">
        {pattern.realWorldMapping.map((mapping, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.1, duration: 0.5 }}
            className="group"
          >
            {/* Title */}
            <div className="mb-2 md:mb-4 flex items-center gap-2 md:gap-3">
              <div className="w-8 md:w-10 h-8 md:h-10 rounded-full bg-accent/20 border-2 border-accent flex items-center justify-center font-semibold text-xs md:text-sm text-accent flex-shrink-0">
                {index + 1}
              </div>
              <h3 className="text-base md:text-xl font-bold text-foreground">{mapping.title}</h3>
            </div>

            {/* Content Card */}
            <motion.div
              whileHover={{ borderColor: 'hsl(var(--accent))', y: -2 }}
              className="p-3 md:p-6 rounded-lg border border-border/50 bg-card/30 space-y-3 md:space-y-4 smooth-transition"
            >
              <p className="text-xs md:text-base text-foreground leading-relaxed">{mapping.description}</p>

              {/* Visualization placeholder */}
              <div className="relative h-24 md:h-40 rounded-lg bg-gradient-to-br from-accent/10 to-secondary/10 border border-accent/30 flex items-center justify-center overflow-hidden group-hover:border-accent/50 smooth-transition">
                <div className="absolute inset-0 opacity-10">
                  <div className="absolute top-1/4 left-1/4 w-12 md:w-20 h-12 md:h-20 rounded-full bg-accent blur-xl" />
                  <div className="absolute bottom-1/4 right-1/4 w-12 md:w-20 h-12 md:h-20 rounded-full bg-secondary blur-xl" />
                </div>
                <p className="text-xs md:text-base text-muted-foreground font-semibold relative z-10 px-2 text-center">
                  {mapping.title} Visualization
                </p>
              </div>
            </motion.div>
          </motion.div>
        ))}
      </div>
    </motion.section>
  );
}
