'use client';

import { useState } from 'react';
import Link from 'next/link';
import { CATEGORIES, PATTERNS } from '@/lib/patterns';
import { ChevronDown, Search } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { ThemeToggle } from '@/components/theme-toggle';

interface SidebarProps {
  activePattern?: string;
}

export function Sidebar({ activePattern }: SidebarProps) {
  const [expandedCategory, setExpandedCategory] = useState<string | null>('creational');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredPatterns = Object.values(PATTERNS).filter(
    (pattern) =>
      pattern.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      pattern.tagline.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <aside className="sticky top-0 h-screen w-80 border-r border-border bg-card/50 backdrop-blur-md overflow-y-auto flex flex-col">
      {/* Header */}
      <div className="p-6 border-b border-border/50 flex items-start justify-between">
        <div>
          <h1 className="text-2xl font-bold bg-gradient-accent bg-clip-text text-transparent mb-1">
            SDP Mastery
          </h1>
          <p className="text-sm text-muted-foreground">Design Pattern System</p>
        </div>
        <ThemeToggle className="mt-1 flex-shrink-0" />
      </div>

      {/* Search */}
      <div className="p-4 border-b border-border/50">
        <div className="relative">
          <Search className="absolute left-3 top-3 w-4 h-4 text-muted-foreground" />
          <input
            type="text"
            placeholder="Search patterns..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2 bg-input rounded-lg border border-border/50 text-sm focus:outline-none focus:ring-2 focus:ring-accent/50 smooth-transition text-foreground placeholder:text-muted-foreground"
          />
        </div>
      </div>

      {/* Navigation */}
      <nav className="p-4 flex-1 overflow-y-auto">
        {searchQuery ? (
          // Search results
          <div className="space-y-2">
            {filteredPatterns.length > 0 ? (
              filteredPatterns.map((pattern) => (
                <Link
                  key={pattern.id}
                  href={`/pattern/${pattern.id}`}
                  className={`block px-4 py-2 rounded-lg text-sm font-medium smooth-transition ${
                    activePattern === pattern.id
                      ? 'bg-accent text-accent-foreground'
                      : 'text-foreground hover:bg-muted'
                  }`}
                >
                  {pattern.name}
                </Link>
              ))
            ) : (
              <p className="px-4 py-2 text-sm text-muted-foreground">No patterns found</p>
            )}
          </div>
        ) : (
          // Categories view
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
                    className="w-full flex items-center justify-between px-4 py-2 rounded-lg hover:bg-muted smooth-transition"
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
                              className={`block px-4 py-2 rounded-lg text-sm font-medium smooth-transition ${
                                activePattern === pattern.id
                                  ? 'bg-accent text-accent-foreground'
                                  : 'text-foreground hover:bg-muted'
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
        )}
      </nav>

      {/* Footer stats */}
      <div className="p-4 border-t border-border/50 bg-card/30">
        <div className="text-xs text-muted-foreground text-center">
          <p className="font-semibold mb-1">{Object.keys(PATTERNS).length} Patterns</p>
          <p>Master design patterns</p>
        </div>
      </div>
    </aside>
  );
}
