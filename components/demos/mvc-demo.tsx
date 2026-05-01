'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, Database, Eye, Cpu } from 'lucide-react';

interface User {
  name: string;
  email: string;
  role: string;
}

type ActiveLayer = 'model' | 'view' | 'controller' | null;

export function MvcDemo() {
  const [user, setUser] = useState<User>({ name: '', email: '', role: 'student' });
  const [errors, setErrors] = useState<string[]>([]);
  const [activeLayer, setActiveLayer] = useState<ActiveLayer>(null);
  const [flowStep, setFlowStep] = useState<number>(0);
  const [submitted, setSubmitted] = useState(false);

  const validate = (u: User) => {
    const errs: string[] = [];
    if (!u.name.trim()) errs.push('Name is required');
    if (!u.email.trim()) errs.push('Email is required');
    if (u.email && !u.email.includes('@')) errs.push('Invalid email format');
    return errs;
  };

  const handleChange = (field: keyof User, value: string) => {
    // 1. View sends input to Controller
    setActiveLayer('controller');
    setFlowStep(1);

    setTimeout(() => {
      // 2. Controller updates Model
      setActiveLayer('model');
      setFlowStep(2);
      const updated = { ...user, [field]: value };
      setUser(updated);
      setErrors(validate(updated));

      setTimeout(() => {
        // 3. Model notifies View
        setActiveLayer('view');
        setFlowStep(3);
        setTimeout(() => { setActiveLayer(null); setFlowStep(0); }, 400);
      }, 300);
    }, 300);
  };

  const handleSubmit = () => {
    const errs = validate(user);
    if (errs.length === 0) {
      setSubmitted(true);
      setTimeout(() => setSubmitted(false), 2500);
    }
  };

  const LAYERS = [
    { id: 'view', label: 'View', icon: <Eye className="w-4 h-4" />, color: 'text-secondary', bg: 'bg-secondary/10 border-secondary/30', desc: 'Renders UI' },
    { id: 'controller', label: 'Controller', icon: <Cpu className="w-4 h-4" />, color: 'text-accent', bg: 'bg-accent/10 border-accent/30', desc: 'Handles input' },
    { id: 'model', label: 'Model', icon: <Database className="w-4 h-4" />, color: 'text-emerald-500', bg: 'bg-emerald-500/10 border-emerald-500/30', desc: 'Data & logic' },
  ] as const;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="space-y-4"
    >
      {/* MVC layer diagram */}
      <div className="flex items-center gap-2 p-4 rounded-xl bg-card/30 border border-border/50">
        {LAYERS.map((layer, i) => (
          <div key={layer.id} className="flex items-center gap-2 flex-1">
            <motion.div
              animate={activeLayer === layer.id ? {
                scale: [1, 1.06, 1],
                boxShadow: ['0 0 0px transparent', '0 0 16px currentColor', '0 0 4px currentColor'],
              } : { scale: 1 }}
              transition={{ duration: 0.4 }}
              className={`flex-1 p-3 rounded-xl border-2 text-center smooth-transition ${
                activeLayer === layer.id ? layer.bg + ' border-opacity-100' : 'bg-card/30 border-border/30'
              }`}
            >
              <div className={`flex justify-center mb-1 ${activeLayer === layer.id ? layer.color : 'text-muted-foreground'}`}>
                {layer.icon}
              </div>
              <p className={`text-xs font-bold ${activeLayer === layer.id ? layer.color : 'text-foreground'}`}>{layer.label}</p>
              <p className="text-xs text-muted-foreground">{layer.desc}</p>
              {activeLayer === layer.id && (
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  className={`mt-1 w-2 h-2 rounded-full mx-auto ${layer.color.replace('text-', 'bg-')}`}
                />
              )}
            </motion.div>
            {i < LAYERS.length - 1 && (
              <motion.div
                animate={flowStep > i ? { opacity: 1, x: [0, 3, 0] } : { opacity: 0.3 }}
                transition={{ duration: 0.3 }}
              >
                <ArrowRight className="w-4 h-4 text-muted-foreground flex-shrink-0" />
              </motion.div>
            )}
          </div>
        ))}
      </div>

      {/* Interactive form (View layer) */}
      <div className="rounded-xl border border-secondary/30 bg-secondary/5 p-4 space-y-3">
        <div className="flex items-center gap-2 mb-1">
          <Eye className="w-4 h-4 text-secondary" />
          <p className="text-sm font-bold text-secondary">View — User Registration Form</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div className="space-y-1">
            <label className="text-xs text-muted-foreground font-medium">Name</label>
            <input
              type="text"
              value={user.name}
              onChange={(e) => handleChange('name', e.target.value)}
              placeholder="Enter name..."
              className="w-full px-3 py-2 rounded-lg bg-input border border-border/50 text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-accent/50 text-sm smooth-transition"
            />
          </div>
          <div className="space-y-1">
            <label className="text-xs text-muted-foreground font-medium">Email</label>
            <input
              type="email"
              value={user.email}
              onChange={(e) => handleChange('email', e.target.value)}
              placeholder="Enter email..."
              className="w-full px-3 py-2 rounded-lg bg-input border border-border/50 text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-accent/50 text-sm smooth-transition"
            />
          </div>
        </div>

        <div className="space-y-1">
          <label className="text-xs text-muted-foreground font-medium">Role</label>
          <div className="flex gap-2">
            {['student', 'developer', 'architect'].map((r) => (
              <button
                key={r}
                onClick={() => handleChange('role', r)}
                className={`flex-1 py-1.5 rounded-lg text-xs font-medium smooth-transition border ${
                  user.role === r
                    ? 'bg-accent/20 border-accent text-accent'
                    : 'bg-card/30 border-border/30 text-muted-foreground hover:border-accent/30'
                }`}
              >
                {r}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Model state */}
      <div className="rounded-xl border border-emerald-500/30 bg-emerald-500/5 p-4 space-y-2">
        <div className="flex items-center gap-2">
          <Database className="w-4 h-4 text-emerald-500" />
          <p className="text-sm font-bold text-emerald-500">Model — Current State</p>
        </div>
        <div className="font-mono text-xs bg-card/50 rounded-lg p-3 space-y-1">
          <p><span className="text-muted-foreground">user</span> = {'{'}</p>
          {Object.entries(user).map(([k, v]) => (
            <motion.p
              key={k + v}
              initial={{ backgroundColor: 'transparent' }}
              animate={{ backgroundColor: ['hsl(var(--accent)/0.15)', 'transparent'] }}
              transition={{ duration: 0.6 }}
              className="pl-4 rounded"
            >
              <span className="text-secondary">{k}</span>: <span className="text-accent">"{v}"</span>
            </motion.p>
          ))}
          <p>{'}'}</p>
          {errors.length > 0 && (
            <div className="mt-2 space-y-0.5">
              {errors.map((e, i) => (
                <p key={i} className="text-red-400">// error: {e}</p>
              ))}
            </div>
          )}
          {errors.length === 0 && user.name && user.email && (
            <p className="text-emerald-400 mt-1">// valid: true</p>
          )}
        </div>
      </div>

      {/* Submit */}
      <AnimatePresence mode="wait">
        {submitted ? (
          <motion.div
            key="success"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="py-3 rounded-xl bg-emerald-500/20 border border-emerald-500/50 text-center text-emerald-500 font-semibold"
          >
Controller processed — Model updated — View re-rendered
          </motion.div>
        ) : (
          <motion.button
            key="btn"
            whileTap={{ scale: 0.97 }}
            onClick={handleSubmit}
            disabled={errors.length > 0 || !user.name || !user.email}
            className="w-full py-3 rounded-xl bg-accent text-accent-foreground font-semibold hover:opacity-90 disabled:opacity-40 disabled:cursor-not-allowed smooth-transition shadow-lg shadow-accent/20"
          >
            Submit → Controller handles input
          </motion.button>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
