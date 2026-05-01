'use client';

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

interface Section {
  id: string;
  title: string;
  offset: number;
}

export function FloatingMinimap() {
  const [sections, setSections] = useState<Section[]>([]);
  const [activeSection, setActiveSection] = useState<string>('');
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const main = document.querySelector('main');
      if (!main) return;

      const headers = Array.from(main.querySelectorAll('h2'));
      const newSections = headers.map((h, i) => ({
        id: `section-${i}`,
        title: h.textContent || '',
        offset: h.offsetTop,
      }));

      setSections(newSections);

      // Find active section
      const scrollPos = window.scrollY + 100;
      const active = newSections.reduce((prev, current) => {
        return scrollPos >= current.offset ? current : prev;
      });

      if (active) {
        setActiveSection(active.id);
      }

      // Calculate progress
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress((window.scrollY / docHeight) * 100);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  if (sections.length === 0) return null;

  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: 0.5 }}
      className="hidden lg:block fixed bottom-8 right-8 w-48 z-20"
    >
      {/* Progress bar */}
      <div className="mb-4 h-1 bg-card/50 rounded-full overflow-hidden border border-border/50">
        <motion.div
          animate={{ width: `${scrollProgress}%` }}
          transition={{ duration: 0.1 }}
          className="h-full bg-gradient-accent"
        />
      </div>

      {/* Minimap */}
      <div className="p-3 rounded-lg bg-card/50 backdrop-blur-md border border-border/50 space-y-2">
        <p className="text-xs font-semibold text-muted-foreground">On this page</p>
        {sections.map((section) => (
          <motion.button
            key={section.id}
            onClick={() => {
              const main = document.querySelector('main');
              if (!main) return;
              const headers = Array.from(main.querySelectorAll('h2'));
              const target = headers.find(
                (h) => h.textContent?.trim() === section.title.trim()
              );
              if (target) {
                target.scrollIntoView({ behavior: 'smooth' });
              }
            }}
            className={`block text-xs text-left px-2 py-1 rounded smooth-transition w-full ${
              activeSection === section.id
                ? 'text-accent bg-accent/20'
                : 'text-muted-foreground hover:text-foreground'
            }`}
            whileHover={{ x: 4 }}
          >
            • {section.title.substring(0, 20)}
          </motion.button>
        ))}
      </div>
    </motion.div>
  );
}
