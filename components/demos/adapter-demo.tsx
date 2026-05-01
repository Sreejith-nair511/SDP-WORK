'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, RotateCcw, Zap, CheckCircle2, XCircle } from 'lucide-react';

type AdapterState = 'incompatible' | 'adapting' | 'compatible';

interface PaymentProvider {
  name: string;
  abbr: string;
  method: string;
  params: string;
  color: string;
}

const PROVIDERS: PaymentProvider[] = [
  { name: 'Stripe', abbr: 'STR', method: 'stripe.charge(amount, token)', params: 'amount, cardToken', color: '#635bff' },
  { name: 'PayPal', abbr: 'PPL', method: 'paypal.send(amount, email)', params: 'amount, email', color: '#003087' },
  { name: 'Square', abbr: 'SQR', method: 'square.process(nonce, amt)', params: 'nonce, amount', color: '#3e4348' },
];

export function AdapterDemo() {
  const [state, setState] = useState<AdapterState>('incompatible');
  const [selectedProvider, setSelectedProvider] = useState(0);
  const provider = PROVIDERS[selectedProvider];

  const handleAdapter = () => {
    setState('adapting');
    setTimeout(() => setState('compatible'), 1600);
  };

  const handleReset = () => {
    setState('incompatible');
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="space-y-4"
    >
      {/* Provider selector */}
      <div className="flex gap-2">
        {PROVIDERS.map((p, i) => (
          <motion.button
            key={p.name}
            whileTap={{ scale: 0.95 }}
            onClick={() => { setSelectedProvider(i); setState('incompatible'); }}
            className={`flex-1 flex items-center justify-center gap-1.5 py-2 rounded-xl text-sm font-medium smooth-transition border ${
              selectedProvider === i
                ? 'border-accent bg-accent/10 text-accent'
                : 'border-border/50 bg-card/30 text-muted-foreground hover:border-accent/30'
            }`}
          >
            <span>{p.name}</span>
          </motion.button>
        ))}
      </div>

      {/* Main adapter visualization */}
      <div className="rounded-2xl border border-border/50 bg-card/30 p-5 space-y-5">

        {/* Flow diagram */}
        <div className="flex items-center gap-2">
          {/* Client code */}
          <motion.div
            className="flex-1 p-3 rounded-xl border-2 border-accent/50 bg-accent/10 text-center"
            animate={state === 'compatible' ? { borderColor: 'hsl(var(--accent))' } : {}}
          >
            <p className="text-xs text-muted-foreground mb-1">Your Code</p>
            <p className="text-xs font-mono text-accent font-semibold">processPayment</p>
            <p className="text-xs font-mono text-muted-foreground">(amount)</p>
          </motion.div>

          {/* Arrow 1 */}
          <div className="flex flex-col items-center gap-1">
            <motion.div
              animate={state !== 'incompatible' ? { x: [0, 4, 0] } : {}}
              transition={{ duration: 0.5, repeat: state === 'adapting' ? Infinity : 0 }}
            >
              <ArrowRight className={`w-5 h-5 ${state === 'compatible' ? 'text-accent' : 'text-muted-foreground'}`} />
            </motion.div>
          </div>

          {/* Adapter box */}
          <AnimatePresence mode="wait">
            {state === 'incompatible' ? (
              <motion.div
                key="gap"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="flex-1 p-3 rounded-xl border-2 border-dashed border-red-500/50 bg-red-500/5 text-center"
              >
                <XCircle className="w-5 h-5 text-red-500 mx-auto mb-1" />
                <p className="text-xs text-red-500 font-semibold">No Adapter</p>
                <p className="text-xs text-muted-foreground">Incompatible!</p>
              </motion.div>
            ) : state === 'adapting' ? (
              <motion.div
                key="adapting"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                className="flex-1 p-3 rounded-xl border-2 border-accent/50 bg-accent/10 text-center"
              >
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                  className="w-5 h-5 border-2 border-accent border-t-transparent rounded-full mx-auto mb-1"
                />
                <p className="text-xs text-accent font-semibold">Adapting...</p>
              </motion.div>
            ) : (
              <motion.div
                key="adapter"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1, boxShadow: ['0 0 0px rgba(34,211,238,0)', '0 0 20px rgba(34,211,238,0.4)', '0 0 8px rgba(34,211,238,0.2)'] }}
                className="flex-1 p-3 rounded-xl border-2 border-accent bg-accent/20 text-center"
              >
                <CheckCircle2 className="w-5 h-5 text-accent mx-auto mb-1" />
                <p className="text-xs text-accent font-bold">{provider.name}Adapter</p>
                <p className="text-xs text-muted-foreground">Bridged</p>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Arrow 2 */}
          <div className="flex flex-col items-center gap-1">
            <motion.div
              animate={state === 'compatible' ? { x: [0, 4, 0] } : {}}
              transition={{ duration: 0.5, repeat: Infinity }}
            >
              <ArrowRight className={`w-5 h-5 ${state === 'compatible' ? 'text-accent' : 'text-muted-foreground/30'}`} />
            </motion.div>
          </div>

          {/* Provider API */}
          <motion.div
            className="flex-1 p-3 rounded-xl border-2 text-center smooth-transition"
            style={{
              borderColor: state === 'compatible' ? provider.color + '80' : '#33415580',
              backgroundColor: state === 'compatible' ? provider.color + '15' : 'transparent',
            }}
          >
            <div
              className="w-8 h-8 rounded-lg flex items-center justify-center text-xs font-bold mx-auto"
              style={{ backgroundColor: provider.color + '25', color: provider.color, border: `1.5px solid ${provider.color}60` }}
            >
              {provider.abbr.slice(0, 2)}
            </div>
            <p className="text-xs font-semibold text-foreground mt-1">{provider.name} API</p>
            <p className="text-xs text-muted-foreground font-mono">.charge()</p>
          </motion.div>
        </div>

        {/* Code translation */}
        <AnimatePresence mode="wait">
          {state === 'compatible' && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="rounded-xl bg-card/50 border border-accent/30 p-4 space-y-3"
            >
              <p className="text-xs font-semibold text-accent uppercase tracking-wider">Adapter translates:</p>
              <div className="space-y-2 font-mono text-xs">
                <div className="flex items-center gap-2">
                  <span className="text-muted-foreground bg-muted/30 px-2 py-1 rounded">Client calls:</span>
                  <span className="text-accent">processor.processPayment(99.99)</span>
                </div>
                <div className="flex items-center gap-2 pl-4">
                  <ArrowRight className="w-3 h-3 text-muted-foreground" />
                  <span className="text-muted-foreground">Adapter converts →</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-muted-foreground bg-muted/30 px-2 py-1 rounded">API call:</span>
                  <span style={{ color: provider.color }} className="font-semibold">{provider.method.replace('amount', '99.99')}</span>
                </div>
              </div>
            </motion.div>
          )}

          {state === 'incompatible' && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="rounded-xl bg-red-500/10 border border-red-500/30 p-4"
            >
              <p className="text-xs font-semibold text-red-500 mb-2">Interface mismatch:</p>
              <div className="font-mono text-xs space-y-1">
                <p className="text-muted-foreground">Your code expects: <span className="text-foreground">processPayment(amount)</span></p>
                <p className="text-muted-foreground">{provider.name} provides: <span className="text-red-400">{provider.method}</span></p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Controls */}
      <div className="flex gap-3">
        {state === 'incompatible' && (
          <motion.button
            whileTap={{ scale: 0.97 }}
            onClick={handleAdapter}
            className="flex-1 flex items-center justify-center gap-2 py-3 rounded-xl bg-accent text-accent-foreground font-semibold hover:opacity-90 smooth-transition shadow-lg shadow-accent/20"
          >
            <Zap className="w-4 h-4" />
            Apply {provider.name} Adapter
          </motion.button>
        )}
        {state !== 'incompatible' && (
          <motion.button
            whileTap={{ scale: 0.97 }}
            onClick={handleReset}
            className="flex-1 flex items-center justify-center gap-2 py-3 rounded-xl bg-card/50 border border-border hover:border-accent/50 smooth-transition"
          >
            <RotateCcw className="w-4 h-4" />
            Reset
          </motion.button>
        )}
      </div>
    </motion.div>
  );
}
