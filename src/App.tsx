/**
 * App.tsx
 * Simple Calculator with Python GUI code exporter.
 * Sleek Swiss minimal dark layout, smooth transitions, and tactile interfaces.
 */

import React, { useState } from 'react';
import { motion } from 'motion/react';
import InteractiveCalculator from './components/InteractiveCalculator';
import PythonHub from './components/PythonHub';
import { Calculator as CalcIcon, Terminal as PyIcon, HelpCircle, Trophy } from 'lucide-react';

export default function App() {
  const [lastCalculation, setLastCalculation] = useState<{ expression: string, result: string } | null>(null);

  const handleCalculationSuccess = (expression: string, result: string) => {
    setLastCalculation({ expression, result });
  };

  return (
    <div className="min-h-screen bg-[#020203] text-slate-400 font-sans relative overflow-hidden select-none flex flex-col justify-between selection:bg-cyan-500/30 selection:text-white">
      {/* Absolute futuristic ambient aura glows */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_35%,rgba(6,182,212,0.06),transparent_65%)] pointer-events-none"></div>
      
      {/* Top HUD bar */}
      <header className="border-b border-white/5 bg-black/40 backdrop-blur-xl py-4 px-6 md:px-12 z-10 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-xl bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center shadow-[0_0_15px_rgba(6,182,212,0.15)]">
            <CalcIcon className="text-cyan-400" size={16} />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-xs uppercase font-mono tracking-[0.3em] text-white font-medium">Axiom-1</span>
              <span className="text-[9px] font-mono tracking-wider bg-cyan-500/10 text-cyan-400 border border-cyan-500/20 px-1.5 py-0.5 rounded-md">GUI LAB RUNNING</span>
            </div>
            <p className="text-[9px] font-mono text-slate-500 tracking-wider">Tkinter Exporter Suite & Verification Sandbox</p>
          </div>
        </div>

        {/* Dynamic Telemetry Calculation logs */}
        <div className="h-8 flex items-center">
          {lastCalculation ? (
            <motion.div
              initial={{ opacity: 0, y: -4 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-cyan-500/5 border border-cyan-500/20 rounded-xl px-3.5 py-1 text-[10px] font-mono text-slate-300 flex items-center gap-2 shadow-[0_0_15px_rgba(6,182,212,0.05)]"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-cyan-500 animate-pulse shadow-[0_0_8px_rgba(6,182,212,0.7)]"></span>
              <span className="text-slate-500 uppercase">LOG_SET:</span>
              <span className="text-cyan-400">{lastCalculation.expression}</span>
              <span className="text-slate-600">➔</span>
              <span className="text-white font-medium">{lastCalculation.result}</span>
            </motion.div>
          ) : (
            <div className="text-[10px] font-mono text-slate-600 tracking-wider hidden sm:block">STATUS: CACHE READY</div>
          )}
        </div>
      </header>

      {/* Main Container Content */}
      <main className="flex-1 w-full max-w-7xl mx-auto px-4 md:px-8 py-8 z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        
        {/* COL 1: Project Manifest & Telemetry Variables */}
        <section className="col-span-1 lg:col-span-3 border border-white/5 bg-black/40 backdrop-blur-xl rounded-[30px] p-6 flex flex-col justify-between relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-cyan-500/20 to-transparent"></div>
          
          <div className="space-y-6">
            <div>
              <span className="text-[10px] text-cyan-500 font-mono tracking-[0.2em] uppercase block mb-1">SYSTEM SPECIFICATION</span>
              <h3 className="text-white font-sans font-light text-base tracking-wider uppercase">Project Manifest</h3>
            </div>

            <div className="space-y-4 font-mono text-[10px]">
              <div className="border-b border-white/5 pb-2">
                <div className="text-slate-500 uppercase tracking-wider text-[9px]">Target Script</div>
                <div className="text-slate-300 font-medium font-mono text-[11px] mt-0.5">python_calculator.py</div>
              </div>
              
              <div className="border-b border-white/5 pb-2">
                <div className="text-slate-500 uppercase tracking-wider text-[9px]">UI Architecture</div>
                <div className="text-slate-300 font-medium font-mono text-[11px] mt-0.5">Python Tkinter Frame</div>
              </div>

              <div className="border-b border-white/5 pb-2">
                <div className="text-slate-500 uppercase tracking-wider text-[9px]">Gated Operators</div>
                <div className="text-cyan-400 font-medium font-mono text-[11px] tracking-widest mt-0.5">+, -, *, /, \, ^, %</div>
              </div>

              <div className="border-b border-white/5 pb-2">
                <div className="text-slate-500 uppercase tracking-wider text-[9px]">Runtime Engine</div>
                <div className="text-slate-300 font-medium font-mono text-[11px] mt-0.5">Standard Library Base</div>
              </div>

              <div className="pb-2">
                <div className="text-slate-500 uppercase tracking-wider text-[9px]">Exceptions handler</div>
                <div className="text-emerald-400 font-medium font-mono text-[11px] mt-0.5 flex items-center gap-1.5">
                  <div className="w-1.5 h-1.5 bg-emerald-500 rounded-full"></div>
                  Protected ZeroGating
                </div>
              </div>
            </div>
          </div>

          <div className="pt-6 border-t border-white/5 mt-6">
            <div className="flex items-center gap-2.5 bg-white/[0.02] border border-white/5 rounded-2xl p-3">
              <div className="w-2.5 h-2.5 rounded-full bg-cyan-500 shadow-[0_0_10px_rgba(6,182,212,0.6)] animate-pulse flex-shrink-0"></div>
              <div>
                <p className="font-mono text-[9px] text-white uppercase tracking-wider">Sandbox Telemetry</p>
                <p className="text-[9px] text-slate-500 mt-0.5">Active web verification module is synchronous with compiler output logs.</p>
              </div>
            </div>
          </div>
        </section>

        {/* COL 2: Interactive Sandbox live device */}
        <section className="col-span-1 lg:col-span-4 flex flex-col justify-center items-center gap-4 w-full">
          <div className="w-full text-center">
            <span className="text-[10px] text-cyan-500/40 font-mono tracking-[0.4em] uppercase block mb-1">AXIOM INTERACTIVE STAGE</span>
            <p className="text-[9px] font-mono uppercase text-slate-600 tracking-widest">Perform continuous verification audits</p>
          </div>
          <InteractiveCalculator onCalculationSuccess={handleCalculationSuccess} />
        </section>

        {/* COL 3: Source Exporter & Project Guide */}
        <section className="col-span-1 lg:col-span-5 flex flex-col gap-4 w-full justify-center">
          <PythonHub />
        </section>

      </main>

      {/* Footer copyright and status bar */}
      <footer className="border-t border-white/5 bg-black/40 backdrop-blur-md py-4 px-6 md:px-12 z-10 flex flex-col sm:flex-row items-center justify-between text-[9px] font-mono uppercase tracking-widest text-slate-600 gap-4">
        <div>
          <p>© 2026 Axiom-1 Calculator Laboratory. All standards enforced.</p>
        </div>
        <div className="flex items-center gap-4">
          <span className="flex items-center gap-1.5">
            <div className="w-1 h-1 bg-emerald-500 rounded-full animate-ping"></div>
            GitHub Compilation: 100% Gated & Clean
          </span>
        </div>
      </footer>

    </div>
  );
}
