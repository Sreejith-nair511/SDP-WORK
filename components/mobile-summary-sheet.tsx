'use client';

import { Pattern } from '@/lib/patterns';
import { motion, AnimatePresence } from 'framer-motion';
import { Bookmark, X, Copy, Check } from 'lucide-react';
import { useState } from 'react';
import { ChevronDown } from 'lucide-react';

interface MobileSummarySheetProps {
  pattern: Pattern;
  isBookmarked?: boolean;
  onBookmarkToggle?: () => void;
}

export function MobileSummarySheet({
  pattern,
  isBookmarked = false,
  onBookmarkToggle,
}: MobileSummarySheetProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [copiedIndex, setCopiedIndex] = useState<number | null>(null);
  const [expandedQuestion, setExpandedQuestion] = useState<number | null>(null);

  const copyAnswer = (answer: string, index: number) => {
    navigator.clipboard.writeText(answer);
    setCopiedIndex(index);
    setTimeout(() => setCopiedIndex(null), 2000);
  };

  return (
    <>
      {/* Toggle Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="md:hidden fixed bottom-6 right-6 z-30 w-14 h-14 rounded-full bg-accent text-accent-foreground flex items-center justify-center shadow-lg hover:shadow-xl smooth-transition active:scale-95"
      >
        <motion.div animate={{ rotate: isOpen ? 180 : 0 }} transition={{ duration: 0.3 }}>
          <ChevronDown className="w-5 h-5" />
        </motion.div>
      </button>

      {/* Summary Sheet */}
      <AnimatePresence>
        {isOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsOpen(false)}
              className="fixed inset-0 bg-black/50 backdrop-blur-sm z-30 md:hidden"
            />

            {/* Bottom Sheet */}
            <motion.div
              initial={{ y: '100%' }}
              animate={{ y: 0 }}
              exit={{ y: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 120 }}
              className="fixed bottom-0 left-0 right-0 bg-card border-t border-border z-40 max-h-[80vh] overflow-y-auto rounded-t-2xl md:hidden"
            >
              {/* Handle */}
              <div className="p-4 flex justify-center">
                <div className="w-12 h-1 bg-border rounded-full" />
              </div>

              {/* Header */}
              <div className="px-6 pb-4 border-b border-border/50 space-y-3">
                <div className="flex items-start justify-between">
                  <div>
                    <div className="inline-block px-3 py-1 rounded-full text-xs font-semibold bg-accent/20 text-accent mb-2 capitalize">
                      {pattern.category}
                    </div>
                    <h2 className="text-lg font-bold text-foreground">{pattern.name}</h2>
                  </div>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      onBookmarkToggle?.();
                    }}
                    className={`p-2 rounded-lg smooth-transition ${
                      isBookmarked ? 'bg-accent/20 text-accent' : 'hover:bg-card/50 text-muted-foreground'
                    }`}
                  >
                    <Bookmark className="w-5 h-5" fill={isBookmarked ? 'currentColor' : 'none'} />
                  </button>
                </div>
                <p className="text-sm text-muted-foreground italic">{pattern.tagline}</p>
              </div>

              {/* Quick Summary */}
              <div className="px-6 py-4 border-b border-border/50">
                <h3 className="text-sm font-semibold text-foreground mb-3 flex items-center gap-2">
                  <span className="w-1 h-4 bg-accent rounded-full" />
                  Quick Summary
                </h3>
                <div className="space-y-3">
                  <div>
                    <p className="text-xs font-medium text-muted-foreground mb-1">
                      Real-World Example
                    </p>
                    <p className="text-sm text-foreground font-semibold">
                      {pattern.realWorldExample}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs font-medium text-muted-foreground mb-1">Category</p>
                    <p className="text-sm text-foreground capitalize">{pattern.category}</p>
                  </div>
                </div>
              </div>

              {/* Viva Questions */}
              <div className="px-6 py-4 pb-20">
                <h3 className="text-sm font-semibold text-foreground mb-4 flex items-center gap-2">
                  <span className="w-1 h-4 bg-secondary rounded-full" />
                  Viva Questions
                </h3>

                <div className="space-y-3">
                  {pattern.vivaQuestions.map((q, index) => (
                    <motion.div
                      key={index}
                      className="overflow-hidden rounded-lg border border-border/30 hover:border-accent/30 smooth-transition"
                    >
                      <button
                        onClick={() =>
                          setExpandedQuestion(expandedQuestion === index ? null : index)
                        }
                        className="w-full px-3 py-3 bg-card/50 hover:bg-card flex items-start justify-between gap-2 text-left"
                      >
                        <div className="flex-1">
                          <p className="text-xs font-semibold text-accent mb-1">Q{index + 1}</p>
                          <p className="text-sm text-foreground font-medium">{q.question}</p>
                        </div>
                        <motion.div
                          animate={{
                            rotate: expandedQuestion === index ? 180 : 0,
                          }}
                          transition={{ duration: 0.2 }}
                        >
                          <ChevronDown className="w-4 h-4 text-muted-foreground flex-shrink-0" />
                        </motion.div>
                      </button>

                      <AnimatePresence>
                        {expandedQuestion === index && (
                          <motion.div
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: 'auto' }}
                            exit={{ opacity: 0, height: 0 }}
                            transition={{ duration: 0.2 }}
                            className="bg-card/30 border-t border-border/30"
                          >
                            <div className="px-3 py-3 space-y-2">
                              <p className="text-xs text-muted-foreground mb-2">{q.answer}</p>
                              <div className="flex flex-wrap gap-1 mb-2">
                                {q.keyword.split(', ').map((kw, i) => (
                                  <span
                                    key={i}
                                    className="px-2 py-0.5 text-xs bg-accent/10 text-accent rounded-full"
                                  >
                                    {kw}
                                  </span>
                                ))}
                              </div>
                              <button
                                onClick={() => copyAnswer(q.answer, index)}
                                className="w-full flex items-center justify-center gap-2 px-2 py-1 text-xs text-muted-foreground hover:text-accent hover:bg-accent/10 rounded smooth-transition"
                              >
                                {copiedIndex === index ? (
                                  <>
                                    <Check className="w-3 h-3" />
                                    Copied
                                  </>
                                ) : (
                                  <>
                                    <Copy className="w-3 h-3" />
                                    Copy
                                  </>
                                )}
                              </button>
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </motion.div>
                  ))}
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
