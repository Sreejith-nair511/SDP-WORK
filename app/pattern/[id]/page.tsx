'use client';

import { useState, useEffect, use } from 'react';
import { PATTERNS } from '@/lib/patterns';
import { Sidebar } from '@/components/sidebar';
import { RightPanel } from '@/components/right-panel';
import { MobileNavDrawer } from '@/components/mobile-nav-drawer';
import { MobileSummarySheet } from '@/components/mobile-summary-sheet';
import { HeroSection } from '@/components/hero-section';
import { ConceptBreakdown } from '@/components/concept-breakdown';
import { RealWorldMapping } from '@/components/real-world-mapping';
import { SectionDivider } from '@/components/section-divider';
import { CodeBlock } from '@/components/code-block';
import { ComparisonPanel } from '@/components/comparison-panel';
import { FloatingMinimap } from '@/components/floating-minimap';
import { SingletonDemo } from '@/components/demos/singleton-demo';
import { AbstractFactoryDemo } from '@/components/demos/abstract-factory-demo';
import { AdapterDemo } from '@/components/demos/adapter-demo';
import { CompositeDemo } from '@/components/demos/composite-demo';
import { ObserverDemo } from '@/components/demos/observer-demo';
import { IteratorDemo } from '@/components/demos/iterator-demo';
import { MvcDemo } from '@/components/demos/mvc-demo';

interface PatternPageProps {
  params: Promise<{
    id: string;
  }>;
}

export default function PatternPage({ params }: PatternPageProps) {
  const { id } = use(params);
  const [isBookmarked, setIsBookmarked] = useState(false);
  const pattern = PATTERNS[id];

  useEffect(() => {
    try {
      const bookmarks = JSON.parse(localStorage.getItem('sdp-bookmarks') || '[]');
      setIsBookmarked(bookmarks.includes(id));
    } catch {
      // localStorage not available
    }
  }, [id]);

  const handleBookmarkToggle = () => {
    try {
      const bookmarks = JSON.parse(localStorage.getItem('sdp-bookmarks') || '[]');
      if (isBookmarked) {
        const updated = bookmarks.filter((bid: string) => bid !== id);
        localStorage.setItem('sdp-bookmarks', JSON.stringify(updated));
      } else {
        bookmarks.push(id);
        localStorage.setItem('sdp-bookmarks', JSON.stringify(bookmarks));
      }
      setIsBookmarked(!isBookmarked);
    } catch {
      // localStorage not available
    }
  };

  if (!pattern) {
    return (
      <div className="flex min-h-screen bg-background items-center justify-center">
        <div className="text-center">
          <h1 className="text-4xl font-bold text-foreground mb-2">Pattern not found</h1>
          <p className="text-muted-foreground">
            The pattern you&apos;re looking for doesn&apos;t exist.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex min-h-screen bg-background">
      {/* Desktop Sidebar - Hidden on mobile */}
      <div className="hidden md:block">
        <Sidebar activePattern={id} />
      </div>

      {/* Mobile Navigation Drawer */}
      <MobileNavDrawer activePattern={id} />

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto max-w-4xl px-4 md:px-8 pt-20 md:pt-0">
        <FloatingMinimap />
        <HeroSection pattern={pattern} />

        <ConceptBreakdown pattern={pattern} />

        <RealWorldMapping pattern={pattern} />

        {/* Interactive Demo */}
        <SectionDivider
          title="Interactive Visualization"
          description="See the pattern in action with interactive simulations"
        />

        {id === 'singleton' && <SingletonDemo />}
        {id === 'abstract-factory' && <AbstractFactoryDemo />}
        {id === 'adapter' && <AdapterDemo />}
        {id === 'composite' && <CompositeDemo />}
        {id === 'observer' && <ObserverDemo />}
        {id === 'iterator' && <IteratorDemo />}
        {id === 'mvc' && <MvcDemo />}

        {!['singleton', 'abstract-factory', 'adapter', 'composite', 'observer', 'iterator', 'mvc'].includes(id) && (
          <div className="py-12 text-center text-muted-foreground">
            <p>Interactive demo coming soon for {pattern.name}</p>
          </div>
        )}

        {/* Code Example */}
        <SectionDivider
          title="Implementation"
          description="See how to implement this pattern in Java"
        />

        <div className="py-12 space-y-4">
          <CodeBlock
            title={`${pattern.name} Pattern`}
            code={pattern.codeExample.clean}
            language="java"
            tabs={[
              { label: 'Clean Code', code: pattern.codeExample.clean },
              { label: 'Explained Version', code: pattern.codeExample.explained },
            ]}
          />
        </div>

        {/* Comparison */}
        <SectionDivider
          title="Pattern Impact"
          description="Compare code with and without the pattern"
        />

        <div className="py-12">
          <ComparisonPanel
            withoutCode={pattern.comparison.without}
            withCode={pattern.comparison.with}
            improvements={pattern.comparison.improvements}
          />
        </div>

        {/* Footer spacing */}
        <div className="py-20" />
      </main>

      {/* Desktop Right Panel - Hidden on mobile */}
      <div className="hidden md:block">
        <RightPanel
          pattern={pattern}
          isBookmarked={isBookmarked}
          onBookmarkToggle={handleBookmarkToggle}
        />
      </div>

      {/* Mobile Summary Sheet */}
      <MobileSummarySheet
        pattern={pattern}
        isBookmarked={isBookmarked}
        onBookmarkToggle={handleBookmarkToggle}
      />
    </div>
  );
}
