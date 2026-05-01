'use client';

import { useState, useCallback, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { RotateCcw, TrendingUp, TrendingDown, Bell } from 'lucide-react';

interface Investor {
  id: string;
  name: string;
  initials: string;
  notified: boolean;
  lastPrice: number;
}

interface PricePoint {
  price: number;
  time: number;
}

export function ObserverDemo() {
  const [price, setPrice] = useState(100);
  const [priceHistory, setPriceHistory] = useState<PricePoint[]>([{ price: 100, time: 0 }]);
  const [investors, setInvestors] = useState<Investor[]>([
    { id: '1', name: 'Alice', initials: 'AL', notified: false, lastPrice: 100 },
    { id: '2', name: 'Bob', initials: 'BO', notified: false, lastPrice: 100 },
    { id: '3', name: 'Carol', initials: 'CA', notified: false, lastPrice: 100 },
  ]);
  const [pulseLines, setPulseLines] = useState<string[]>([]);
  const tickRef = useRef(0);

  const handlePriceChange = useCallback((newPrice: number) => {
    tickRef.current += 1;
    setPrice(newPrice);
    setPriceHistory((prev) => [...prev.slice(-19), { price: newPrice, time: tickRef.current }]);

    // Animate pulse lines to each investor
    setPulseLines(['1', '2', '3']);
    setInvestors((prev) =>
      prev.map((inv) => ({ ...inv, notified: true, lastPrice: newPrice }))
    );
    setTimeout(() => {
      setPulseLines([]);
      setInvestors((prev) => prev.map((inv) => ({ ...inv, notified: false })));
    }, 1800);
  }, []);

  const handleReset = () => {
    setPrice(100);
    setPriceHistory([{ price: 100, time: 0 }]);
    setInvestors((prev) => prev.map((inv) => ({ ...inv, notified: false, lastPrice: 100 })));
    setPulseLines([]);
    tickRef.current = 0;
  };

  const randomPriceChange = () => {
    const change = (Math.random() - 0.45) * 18;
    const newPrice = Math.max(40, Math.min(180, Math.round((price + change) * 100) / 100));
    handlePriceChange(newPrice);
  };

  // Mini sparkline chart
  const chartWidth = 280;
  const chartHeight = 80;
  const allPrices = priceHistory.map((p) => p.price);
  const minP = Math.min(...allPrices) - 5;
  const maxP = Math.max(...allPrices) + 5;
  const toX = (i: number) => (i / Math.max(priceHistory.length - 1, 1)) * chartWidth;
  const toY = (p: number) => chartHeight - ((p - minP) / (maxP - minP)) * chartHeight;
  const pathD = priceHistory
    .map((pt, i) => `${i === 0 ? 'M' : 'L'} ${toX(i).toFixed(1)} ${toY(pt.price).toFixed(1)}`)
    .join(' ');
  const areaD = `${pathD} L ${toX(priceHistory.length - 1).toFixed(1)} ${chartHeight} L 0 ${chartHeight} Z`;

  const priceUp = priceHistory.length > 1 && price >= priceHistory[priceHistory.length - 2].price;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="space-y-4"
    >
      {/* Stock ticker + sparkline */}
      <div className="relative rounded-xl overflow-hidden border border-accent/30 bg-gradient-to-br from-accent/10 via-card/50 to-secondary/10 p-5">
        {/* Animated background grid */}
        <div className="absolute inset-0 opacity-5"
          style={{ backgroundImage: 'linear-gradient(var(--color-accent,#22d3ee) 1px, transparent 1px), linear-gradient(90deg, var(--color-accent,#22d3ee) 1px, transparent 1px)', backgroundSize: '20px 20px' }} />

        <div className="relative flex items-start justify-between mb-3">
          <div>
            <p className="text-xs text-muted-foreground font-medium uppercase tracking-wider">AAPL Stock</p>
            <motion.div
              key={price}
              initial={{ scale: 1.15, opacity: 0.7 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.3 }}
              className={`text-4xl font-bold ${priceUp ? 'text-emerald-500' : 'text-red-500'}`}
            >
              ${price.toFixed(2)}
            </motion.div>
          </div>
          <div className={`flex items-center gap-1 px-3 py-1.5 rounded-full text-sm font-semibold ${priceUp ? 'bg-emerald-500/20 text-emerald-500' : 'bg-red-500/20 text-red-500'}`}>
            {priceUp ? <TrendingUp className="w-4 h-4" /> : <TrendingDown className="w-4 h-4" />}
            {priceUp ? 'UP' : 'DOWN'}
          </div>
        </div>

        {/* Sparkline */}
        <svg width="100%" viewBox={`0 0 ${chartWidth} ${chartHeight}`} className="overflow-visible">
          <defs>
            <linearGradient id="sparkGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={priceUp ? '#10b981' : '#ef4444'} stopOpacity="0.4" />
              <stop offset="100%" stopColor={priceUp ? '#10b981' : '#ef4444'} stopOpacity="0" />
            </linearGradient>
          </defs>
          {priceHistory.length > 1 && (
            <>
              <motion.path
                d={areaD}
                fill="url(#sparkGrad)"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
              />
              <motion.path
                d={pathD}
                fill="none"
                stroke={priceUp ? '#10b981' : '#ef4444'}
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              {/* Animated dot at end */}
              <motion.circle
                cx={toX(priceHistory.length - 1)}
                cy={toY(price)}
                r="4"
                fill={priceUp ? '#10b981' : '#ef4444'}
                animate={{ r: [4, 7, 4] }}
                transition={{ duration: 1.5, repeat: Infinity }}
              />
            </>
          )}
        </svg>
      </div>

      {/* Observer notification diagram */}
      <div className="relative rounded-xl border border-border/50 bg-card/30 p-4">
        <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-4">Observer Notifications</p>

        {/* Subject (Stock) in center-top */}
        <div className="flex justify-center mb-6">
          <motion.div
            animate={pulseLines.length > 0 ? { scale: [1, 1.08, 1], boxShadow: ['0 0 0px rgba(34,211,238,0)', '0 0 24px rgba(34,211,238,0.5)', '0 0 0px rgba(34,211,238,0)'] } : {}}
            transition={{ duration: 0.6 }}
            className="px-5 py-3 rounded-xl bg-accent/20 border-2 border-accent text-center"
          >
            <p className="text-xs text-muted-foreground">Subject</p>
            <p className="font-bold text-accent text-sm">StockPrice</p>
            <p className="text-xs text-accent font-mono">${price.toFixed(2)}</p>
          </motion.div>
        </div>

        {/* Animated pulse lines */}
        <div className="relative">
          <svg className="absolute inset-0 w-full h-full pointer-events-none" style={{ zIndex: 0 }}>
            {investors.map((inv, i) => {
              const positions = [16, 50, 84]; // % from left
              return (
                <AnimatePresence key={inv.id}>
                  {pulseLines.includes(inv.id) && (
                    <motion.line
                      x1="50%"
                      y1="0"
                      x2={`${positions[i]}%`}
                      y2="100%"
                      stroke="hsl(var(--accent))"
                      strokeWidth="2"
                      strokeDasharray="4 4"
                      initial={{ pathLength: 0, opacity: 0 }}
                      animate={{ pathLength: 1, opacity: [0, 1, 1, 0] }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.8, delay: i * 0.1 }}
                    />
                  )}
                </AnimatePresence>
              );
            })}
          </svg>

          {/* Investors */}
          <div className="grid grid-cols-3 gap-3 relative z-10">
            {investors.map((inv) => (
              <motion.div
                key={inv.id}
                animate={inv.notified
                  ? { scale: [1, 1.06, 1], borderColor: 'hsl(var(--accent))' }
                  : { scale: 1 }}
                transition={{ duration: 0.4 }}
                className={`p-3 rounded-xl border-2 text-center smooth-transition ${
                  inv.notified ? 'bg-accent/20 border-accent' : 'bg-card/50 border-border/50'
                }`}
              >
                <div className="w-8 h-8 rounded-full bg-accent/20 border border-accent/40 flex items-center justify-center text-xs font-bold text-accent mb-1 mx-auto">
                  {inv.initials}
                </div>
                <p className="text-xs font-semibold text-foreground">{inv.name}</p>
                <p className="text-xs text-muted-foreground">Observer</p>
                <AnimatePresence>
                  {inv.notified && (
                    <motion.div
                      initial={{ opacity: 0, scale: 0, y: -5 }}
                      animate={{ opacity: 1, scale: 1, y: 0 }}
                      exit={{ opacity: 0, scale: 0 }}
                      className="mt-1.5 flex items-center justify-center gap-1"
                    >
                      <Bell className="w-3 h-3 text-accent" />
                      <span className="text-xs text-accent font-bold">${inv.lastPrice.toFixed(0)}</span>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* Controls */}
      <div className="flex gap-3">
        <motion.button
          whileTap={{ scale: 0.97 }}
          onClick={randomPriceChange}
          className="flex-1 flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-accent text-accent-foreground font-semibold hover:opacity-90 smooth-transition shadow-lg shadow-accent/20"
        >
          <TrendingUp className="w-4 h-4" />
          Trigger Price Change
        </motion.button>
        <motion.button
          whileTap={{ scale: 0.97 }}
          onClick={handleReset}
          className="px-4 py-3 rounded-xl bg-card/50 border border-border hover:border-accent/50 text-foreground hover:text-accent smooth-transition"
        >
          <RotateCcw className="w-4 h-4" />
        </motion.button>
      </div>
    </motion.div>
  );
}
