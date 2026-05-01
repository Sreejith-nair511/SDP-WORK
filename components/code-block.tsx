'use client';

import { useState } from 'react';
import { Copy, Check } from 'lucide-react';
import { motion } from 'framer-motion';

interface CodeBlockProps {
  language?: string;
  code: string;
  title?: string;
  tabs?: { label: string; code: string }[];
}

export function CodeBlock({ language = 'java', code, title, tabs }: CodeBlockProps) {
  const [copied, setCopied] = useState(false);
  const [activeTab, setActiveTab] = useState(0);

  const currentCode = tabs ? tabs[activeTab].code : code;

  const copyCode = () => {
    navigator.clipboard.writeText(currentCode);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="space-y-2"
    >
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mb-3 md:mb-4">
        {title && <h3 className="text-xs md:text-sm font-semibold text-foreground truncate">{title}</h3>}
        <button
          onClick={copyCode}
          className="p-2 rounded-lg hover:bg-card/50 text-muted-foreground hover:text-accent smooth-transition flex items-center gap-2 text-xs md:text-sm whitespace-nowrap"
        >
          {copied ? (
            <>
              <Check className="w-3 md:w-4 h-3 md:h-4" />
              <span className="hidden sm:inline">Copied</span>
            </>
          ) : (
            <>
              <Copy className="w-3 md:w-4 h-3 md:h-4" />
              <span className="hidden sm:inline">Copy</span>
            </>
          )}
        </button>
      </div>

      {/* Tabs */}
      {tabs && tabs.length > 0 && (
        <div className="flex gap-1 md:gap-2 border-b border-border/50 overflow-x-auto">
          {tabs.map((tab, index) => (
            <button
              key={index}
              onClick={() => setActiveTab(index)}
              className={`px-2 md:px-4 py-2 text-xs md:text-sm font-medium smooth-transition border-b-2 whitespace-nowrap ${
                activeTab === index
                  ? 'border-accent text-accent'
                  : 'border-transparent text-muted-foreground hover:text-foreground'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      )}

      {/* Code Display - Lightweight alternative to Monaco */}
      <div className="rounded-lg overflow-hidden border border-border/50 bg-card/30">
        <pre className="p-4 overflow-x-auto text-xs md:text-sm font-mono text-foreground leading-relaxed whitespace-pre">
          <code>{currentCode}</code>
        </pre>
      </div>
    </motion.div>
  );
}
