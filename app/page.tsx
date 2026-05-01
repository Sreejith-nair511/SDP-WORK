'use client';

import { Sidebar } from '@/components/sidebar';
import { MobileNavDrawer } from '@/components/mobile-nav-drawer';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { PATTERNS, CATEGORIES } from '@/lib/patterns';
import { ArrowRight, Sparkles, BookOpen, Layers, Link2, RefreshCw } from 'lucide-react';

const container = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { staggerChildren: 0.08 } },
};

const item = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

const CATEGORY_META: Record<string, { icon: React.ReactNode; color: string; glow: string }> = {
  creational: { icon: <Layers className="w-4 h-4" />, color: 'text-accent border-accent/40 bg-accent/10', glow: 'shadow-accent/20' },
  structural: { icon: <Link2 className="w-4 h-4" />, color: 'text-secondary border-secondary/40 bg-secondary/10', glow: 'shadow-secondary/20' },
  behavioral: { icon: <RefreshCw className="w-4 h-4" />, color: 'text-emerald-500 border-emerald-500/40 bg-emerald-500/10', glow: 'shadow-emerald-500/20' },
};

export default function Home() {
  return (
    <div className="flex min-h-screen bg-background">
      <div className="hidden md:block">
        <Sidebar />
      </div>
      <MobileNavDrawer />

      <main className="flex-1 overflow-y-auto pt-16 md:pt-0 relative">
        {/* Ambient background orbs */}
        <div className="fixed inset-0 pointer-events-none overflow-hidden -z-10">
          <motion.div
            animate={{ x: [0, 30, 0], y: [0, -20, 0] }}
            transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full bg-accent/8 blur-3xl"
          />
          <motion.div
            animate={{ x: [0, -25, 0], y: [0, 30, 0] }}
            transition={{ duration: 15, repeat: Infinity, ease: 'easeInOut', delay: 3 }}
            className="absolute bottom-1/3 right-1/4 w-80 h-80 rounded-full bg-secondary/8 blur-3xl"
          />
          <motion.div
            animate={{ x: [0, 20, 0], y: [0, 15, 0] }}
            transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut', delay: 6 }}
            className="absolute top-2/3 left-1/2 w-64 h-64 rounded-full bg-emerald-500/6 blur-3xl"
          />
        </div>

        <div className="max-w-4xl mx-auto px-4 md:px-8 py-12 md:py-20">

          {/* Hero */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: 'easeOut' }}
            className="mb-12 md:mb-16 space-y-5"
          >
            {/* Badge */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2 }}
              className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-accent/40 bg-accent/10 text-accent text-sm font-semibold"
            >
              <Sparkles className="w-3.5 h-3.5" />
              Interactive Design Pattern System
            </motion.div>

            <h1 className="text-4xl md:text-6xl font-bold text-balance leading-tight">
              Master Design
              <span className="bg-gradient-accent bg-clip-text text-transparent"> Patterns</span>
            </h1>
            <p className="text-base md:text-xl text-muted-foreground max-w-2xl leading-relaxed">
              Interactive visualizations, animated demos, real-world examples, and viva preparation.
              Understand software design patterns deeply and confidently.
            </p>

            {/* CTA row */}
            <div className="flex flex-wrap gap-3 pt-2">
              <Link href="/pattern/singleton">
                <motion.div
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                  className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-accent text-accent-foreground font-semibold text-sm shadow-lg shadow-accent/25 hover:opacity-90 smooth-transition"
                >
                  Start Learning
                  <ArrowRight className="w-4 h-4" />
                </motion.div>
              </Link>
            <motion.div
              whileHover={{ scale: 1.03 }}
              className="flex items-center gap-2 px-5 py-2.5 rounded-xl border border-border/60 bg-card/50 text-foreground text-sm font-medium smooth-transition"
            >
              <BookOpen className="w-4 h-4 text-muted-foreground" />
              {Object.keys(PATTERNS).length} Patterns
            </motion.div>
            </div>
          </motion.div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.5 }}
            className="grid grid-cols-3 gap-3 md:gap-4 mb-14 md:mb-20"
          >
            {[
              { value: Object.keys(PATTERNS).length, label: 'Patterns', icon: <Layers className="w-5 h-5" />, color: 'text-accent', glow: 'shadow-accent/15' },
              { value: CATEGORIES.length, label: 'Categories', icon: <BookOpen className="w-5 h-5" />, color: 'text-secondary', glow: 'shadow-secondary/15' },
              { value: '∞', label: 'Knowledge', icon: <Sparkles className="w-5 h-5" />, color: 'text-emerald-500', glow: 'shadow-emerald-500/15' },
            ].map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.35 + i * 0.1 }}
                whileHover={{ y: -3, scale: 1.02 }}
                className={`p-4 md:p-6 rounded-2xl bg-card/50 backdrop-blur-md border border-border/50 text-center shadow-lg ${stat.glow} smooth-transition`}
              >
                <div className={`flex justify-center mb-2 ${stat.color} opacity-70`}>{stat.icon}</div>
                <p className={`text-2xl md:text-3xl font-bold ${stat.color} mb-1`}>{stat.value}</p>
                <p className="text-xs md:text-sm text-muted-foreground">{stat.label}</p>
              </motion.div>
            ))}
          </motion.div>

          {/* Categories */}
          <motion.div variants={container} initial="hidden" animate="show" className="space-y-14">
            {CATEGORIES.map((category) => {
              const meta = CATEGORY_META[category.id] || CATEGORY_META.creational;
              const categoryPatterns = Object.values(PATTERNS).filter((p) => p.category === category.id);

              return (
                <motion.div key={category.id} variants={item} className="space-y-4">
                  {/* Category header */}
                  <div className="flex items-center gap-3">
                    <div className={`w-10 h-10 rounded-xl border flex items-center justify-center ${meta.color}`}>
                      {meta.icon}
                    </div>
                    <div>
                      <h2 className="text-xl md:text-2xl font-bold text-foreground">
                        {category.name} Patterns
                      </h2>
                      <p className="text-sm text-muted-foreground">{category.description}</p>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 md:gap-4">
                    {categoryPatterns.map((pattern, pi) => (
                      <Link key={pattern.id} href={`/pattern/${pattern.id}`}>
                        <motion.div
                          whileHover={{ y: -5, scale: 1.01 }}
                          whileTap={{ scale: 0.98 }}
                          initial={{ opacity: 0, y: 16 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: pi * 0.07 }}
                          className="group relative p-5 md:p-6 rounded-2xl border border-border/50 bg-card/30 hover:bg-card/60 hover:border-accent/40 smooth-transition cursor-pointer overflow-hidden"
                        >
                          {/* Hover glow */}
                          <div className="absolute inset-0 opacity-0 group-hover:opacity-100 smooth-transition pointer-events-none"
                            style={{ background: 'radial-gradient(circle at 50% 0%, hsl(var(--accent)/0.08) 0%, transparent 70%)' }} />

                          <div className="relative space-y-2">
                            <div className="flex items-start justify-between gap-2">
                              <div className="flex-1">
                                <h3 className="text-base md:text-lg font-bold text-foreground group-hover:text-accent smooth-transition">
                                  {pattern.name}
                                </h3>
                                <p className="text-xs md:text-sm text-muted-foreground mt-0.5">
                                  {pattern.tagline}
                                </p>
                              </div>
                              <motion.div
                                initial={{ opacity: 0, x: -4 }}
                                whileHover={{ opacity: 1, x: 0 }}
                                className="opacity-0 group-hover:opacity-100 smooth-transition"
                              >
                                <ArrowRight className="w-4 h-4 text-accent mt-1" />
                              </motion.div>
                            </div>

                            <div className="flex items-center gap-2 pt-1">
                              <span className={`text-xs px-2.5 py-0.5 rounded-full border font-medium ${meta.color}`}>
                                {pattern.realWorldExample}
                              </span>
                            </div>
                          </div>
                        </motion.div>
                      </Link>
                    ))}
                  </div>
                </motion.div>
              );
            })}
          </motion.div>

          {/* Footer CTA */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.5 }}
            className="mt-16 md:mt-24 relative overflow-hidden p-8 md:p-10 rounded-2xl border border-accent/30 text-center"
          >
            {/* Animated gradient bg */}
            <div className="absolute inset-0 bg-gradient-to-br from-accent/15 via-secondary/10 to-emerald-500/10 -z-10" />
            <motion.div
              animate={{ scale: [1, 1.1, 1], opacity: [0.3, 0.5, 0.3] }}
              transition={{ duration: 4, repeat: Infinity }}
              className="absolute inset-0 bg-gradient-to-r from-accent/10 to-secondary/10 blur-2xl -z-10"
            />
            <Sparkles className="w-8 h-8 text-accent mx-auto mb-3 opacity-80" />
            <h3 className="text-xl md:text-2xl font-bold text-foreground mb-2">Ready to dive deeper?</h3>
            <p className="text-sm md:text-base text-muted-foreground mb-5">
              Select any pattern to explore interactive demos, code examples, and viva prep.
            </p>
            <Link href="/pattern/singleton">
              <motion.div
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.97 }}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-accent text-accent-foreground font-semibold shadow-lg shadow-accent/25 hover:opacity-90 smooth-transition"
              >
                Start with Singleton
                <ArrowRight className="w-4 h-4" />
              </motion.div>
            </Link>
          </motion.div>
        </div>
      </main>
    </div>
  );
}
