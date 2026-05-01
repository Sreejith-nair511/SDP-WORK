'use client';

import { useState } from 'react';
import Link from 'next/link';
import { CATEGORIES, PATTERNS } from '@/lib/patterns';
import { ChevronDown, X, Menu } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { ThemeToggle } from '@/components/theme-toggle';

interface MobileNavDrawerProps {
  activePattern?: string;
}

export function MobileNavDrawer({ activePattern }: MobileNavDrawerProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [expandedCategory, setExpandedCategory] = useState<string | null>('creational');

  return (
    <>
      {/* Mobile Menu Toggle Button */}
      <button
        onClick={() => setIsOpen(true)}
        className="md:hidden fixed top-4 left-4 z-40 p-2.5 rounded-lg bg-card/50 backdrop-blur-md border border-border/50 hover:border-accent/50 text-foreground smooth-transition active:scale-95"
      >
        <Menu className="w-5 h-5" />
      </button>

      {/* Mobile Drawer Overlay */}
      <AnimatePresence>
        {isOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsOpen(false)}
              className="fixed inset-0 bg-black/50 backdrop-blur-sm z-30"
            />

            {/* Drawer */}
            <motion.div
              initial={{ x: -320 }}
              animate={{ x: 0 }}
              exit={{ x: -320 }}
              transition={{ type: 'spring', damping: 25, stiffness: 120 }}
              className="fixed left-0 top-0 bottom-0 w-80 bg-card border-r border-border overflow-y-auto z-40 flex flex-col"
            >
              {/* Header */}
              <div className="p-6 border-b border-border/50 flex items-center justify-between">
                <div>
                  <h1 className="text-2xl font-bold bg-gradient-accent bg-clip-text text-transparent">
                    SDP Mastery
                  </h1>
                  <p className="text-xs text-muted-foreground">Design Patterns</p>
                </div>
                <div className="flex items-center gap-2">
                  <ThemeToggle />
                  <button
                    onClick={() => setIsOpen(false)}
                    className="p-1 hover:bg-muted rounded-lg smooth-transition"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>
              </div>

              {/* Navigation */}
              <nav className="flex-1 p-4">
                <div className="space-y-4">
                  {CATEGORIES.map((category) => {
                    const categoryPatterns = Object.values(PATTERNS).filter(
                      (p) => p.category === category.id
                    );

                    return (
                      <div key={category.id}>
                        <button
                          onClick={() =>
                            setExpandedCategory(
                              expandedCategory === category.id ? null : category.id
                            )
                          }
                          className="w-full flex items-center justify-between px-4 py-2 rounded-lg hover:bg-card/50 smooth-transition"
                        >
                          <span className="font-semibold text-sm text-foreground">
                            {category.name}
                          </span>
                          <motion.div
                            animate={{ rotate: expandedCategory === category.id ? 180 : 0 }}
                            transition={{ duration: 0.2 }}
                          >
                            <ChevronDown className="w-4 h-4 text-muted-foreground" />
                          </motion.div>
                        </button>

                        <AnimatePresence>
                          {expandedCategory === category.id && (
                            <motion.div
                              initial={{ opacity: 0, height: 0 }}
                              animate={{ opacity: 1, height: 'auto' }}
                              exit={{ opacity: 0, height: 0 }}
                              transition={{ duration: 0.2 }}
                              className="overflow-hidden"
                            >
                              <div className="space-y-1 pl-4 mt-2">
                                {categoryPatterns.map((pattern) => (
                                  <Link
                                    key={pattern.id}
                                    href={`/pattern/${pattern.id}`}
                                    onClick={() => setIsOpen(false)}
                                    className={`block px-4 py-2 rounded-lg text-sm font-medium smooth-transition ${
                                      activePattern === pattern.id
                                        ? 'bg-accent text-accent-foreground'
                                        : 'text-foreground hover:bg-card/50'
                                    }`}
                                  >
                                    {pattern.name}
                                  </Link>
                                ))}
                              </div>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>
                    );
                  })}
                </div>
              </nav>

              {/* Footer stats */}
              <div className="p-4 border-t border-border/50 bg-card/30">
                <div className="text-xs text-muted-foreground text-center">
                  <p className="font-semibold mb-1">{Object.keys(PATTERNS).length} Patterns</p>
                  <p>Master design patterns</p>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
