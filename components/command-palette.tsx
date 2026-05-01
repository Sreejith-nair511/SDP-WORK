'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { PATTERNS } from '@/lib/patterns';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Command } from 'lucide-react';

export function CommandPalette() {
  const [isOpen, setIsOpen] = useState(false);
  const [query, setQuery] = useState('');
  const router = useRouter();

  const filteredPatterns = Object.values(PATTERNS).filter(
    (p) =>
      p.name.toLowerCase().includes(query.toLowerCase()) ||
      p.tagline.toLowerCase().includes(query.toLowerCase())
  );

  // Cmd+K shortcut
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        setIsOpen(!isOpen);
      }
      if (e.key === 'Escape') {
        setIsOpen(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen]);

  const handleSelect = (patternId: string) => {
    router.push(`/pattern/${patternId}`);
    setIsOpen(false);
    setQuery('');
  };

  return (
    <>
      {/* Backdrop */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsOpen(false)}
            className="fixed inset-0 bg-black/50 backdrop-blur-sm z-40"
          />
        )}
      </AnimatePresence>

      {/* Palette */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: -20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: -20 }}
            className="fixed top-1/4 md:top-1/4 left-1/2 -translate-x-1/2 w-[calc(100%-2rem)] md:w-full md:max-w-md z-50"
          >
            <div className="rounded-lg bg-card border border-border/50 overflow-hidden shadow-xl max-h-[70vh] md:max-h-fit">
              {/* Search */}
              <div className="p-3 md:p-4 border-b border-border/50 space-y-2">
                <div className="flex items-center gap-2 px-2 md:px-3 py-2 bg-input rounded-lg">
                  <Search className="w-4 h-4 text-muted-foreground flex-shrink-0" />
                  <input
                    autoFocus
                    type="text"
                    placeholder="Search patterns..."
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    className="flex-1 bg-transparent text-foreground placeholder-muted-foreground focus:outline-none text-sm"
                  />
                </div>
                <p className="text-xs text-muted-foreground hidden md:block">
                  <Command className="w-3 h-3 inline mr-1" />
                  Use arrow keys to navigate
                </p>
              </div>

              {/* Results */}
              <div className="max-h-48 md:max-h-64 overflow-y-auto">
                {filteredPatterns.length > 0 ? (
                  <div className="p-1 md:p-2">
                    {filteredPatterns.map((pattern) => (
                      <motion.button
                        key={pattern.id}
                        onClick={() => handleSelect(pattern.id)}
                        whileHover={{ x: 4 }}
                        className="w-full text-left px-2 md:px-3 py-2 rounded-lg hover:bg-accent/20 smooth-transition mb-1"
                      >
                        <div className="font-medium text-xs md:text-sm text-foreground">{pattern.name}</div>
                        <div className="text-xs text-muted-foreground mt-0.5 line-clamp-1">
                          {pattern.tagline}
                        </div>
                      </motion.button>
                    ))}
                  </div>
                ) : (
                  <div className="p-6 md:p-8 text-center text-xs md:text-base text-muted-foreground">
                    No patterns found
                  </div>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Trigger Button */}
      <button
        onClick={() => setIsOpen(true)}
        className="hidden md:flex fixed bottom-8 left-8 items-center gap-2 px-4 py-2 rounded-lg bg-card/50 backdrop-blur-md border border-border/50 hover:border-accent/50 text-muted-foreground hover:text-accent smooth-transition text-sm z-30"
      >
        <Search className="w-4 h-4" />
        <span>Search...</span>
        <kbd className="ml-2 px-2 py-0.5 rounded text-xs bg-muted/50">
          ⌘K
        </kbd>
      </button>
    </>
  );
}
