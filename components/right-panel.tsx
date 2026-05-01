'use client';

import { Pattern, VivaQuestion } from '@/lib/patterns';
import { motion } from 'framer-motion';
import { Bookmark, Copy, Check } from 'lucide-react';
import { useState } from 'react';

interface RightPanelProps {
  pattern: Pattern;
  isBookmarked?: boolean;
  onBookmarkToggle?: () => void;
}

export function RightPanel({ pattern, isBookmarked = false, onBookmarkToggle }: RightPanelProps) {
  const [copiedIndex, setCopiedIndex] = useState<number | null>(null);

  const copyAnswer = (answer: string, index: number) => {
    navigator.clipboard.writeText(answer);
    setCopiedIndex(index);
    setTimeout(() => setCopiedIndex(null), 2000);
  };

  return (
    <aside className="sticky top-0 h-screen w-80 border-l border-border bg-card/50 backdrop-blur-md overflow-y-auto">
      {/* Header */}
      <div className="p-6 border-b border-border/50 space-y-4">
        <div className="flex items-start justify-between">
          <div>
        <div className="inline-block px-3 py-1 rounded-full text-xs font-semibold bg-accent/20 text-accent mb-2 capitalize">
            {pattern.category}
          </div>
            <h2 className="text-xl font-bold text-foreground">{pattern.name}</h2>
          </div>
          <button
            onClick={onBookmarkToggle}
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
      <div className="p-6 border-b border-border/50">
        <h3 className="text-sm font-semibold text-foreground mb-3 flex items-center gap-2">
          <span className="w-1 h-4 bg-accent rounded-full" />
          Quick Summary
        </h3>
        <div className="space-y-3">
          <div>
            <p className="text-xs font-medium text-muted-foreground mb-1">Real-World Example</p>
            <p className="text-sm text-foreground font-semibold">{pattern.realWorldExample}</p>
          </div>
          <div>
            <p className="text-xs font-medium text-muted-foreground mb-1">Category</p>
            <p className="text-sm text-foreground capitalize">{pattern.category}</p>
          </div>
        </div>
      </div>

      {/* Viva Preparation */}
      <div className="p-6">
        <h3 className="text-sm font-semibold text-foreground mb-4 flex items-center gap-2">
          <span className="w-1 h-4 bg-secondary rounded-full" />
          Viva Questions
        </h3>

        <div className="space-y-4">
          {pattern.vivaQuestions.map((q, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05 }}
              className="space-y-2 p-3 rounded-lg bg-card/50 border border-border/30 hover:border-accent/30 smooth-transition group"
            >
              <p className="text-xs font-semibold text-accent group-hover:text-accent smooth-transition">
                Q{index + 1}
              </p>
              <p className="text-sm text-foreground font-medium leading-tight">{q.question}</p>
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
                    Copy Answer
                  </>
                )}
              </button>
            </motion.div>
          ))}
        </div>
      </div>
    </aside>
  );
}
