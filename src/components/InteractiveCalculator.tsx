/**
 * InteractiveCalculator Component
 * A visually polished, responsive React-based calculator supporting
 * standard arithmetic, floor division, modulo, and power operations.
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Delete, Key, HelpCircle, History, RotateCcw } from 'lucide-react';
import { CalcOperator, CalculationHistoryItem } from '../types';

// Operator Precedences for Shunting-yard algorithm
const PRECEDENCE: Record<string, number> = {
  '+': 1,
  '-': 1,
  '*': 2,
  '/': 2,
  '\\': 2,
  '%': 2,
  '^': 3,
};

/**
 * Robust safe mathematical expression evaluator
 */
export function evaluateExpression(expressionStr: string): number {
  // 1. Tokenize the incoming expression
  const tokens: string[] = [];
  let i = 0;
  const str = expressionStr.trim();
  
  while (i < str.length) {
    const char = str[i];
    if (/\s/.test(char)) {
      i++;
      continue;
    }
    
    // Match floating-point numbers
    if (/[0-9.]/.test(char)) {
      let numStr = '';
      let hasDecimal = false;
      while (i < str.length && (/[0-9]/.test(str[i]) || (str[i] === '.' && !hasDecimal))) {
        if (str[i] === '.') hasDecimal = true;
        numStr += str[i];
        i++;
      }
      tokens.push(numStr);
      continue;
    }
    
    // Match active operations
    if (['+', '-', '*', '/', '\\', '^', '%'].includes(char)) {
      tokens.push(char);
      i++;
      continue;
    }
    
    // Fallback for unexpected characters
    i++;
  }

  // Handle unary plus and minus signs by remodeling tokens
  const processedTokens: string[] = [];
  for (let idx = 0; idx < tokens.length; idx++) {
    const token = tokens[idx];
    const prevToken = idx > 0 ? tokens[idx - 1] : null;
    
    // Detect binary vs unary minus / plus
    const isUnary = !prevToken || ['+', '-', '*', '/', '\\', '^', '%'].includes(prevToken);
    
    if (isUnary && (token === '-' || token === '+')) {
      const nextToken = tokens[idx + 1];
      if (nextToken && !isNaN(Number(nextToken))) {
        // Fold the unary sign into the number token directly
        processedTokens.push(token === '-' ? `-${nextToken}` : nextToken);
        idx++; // skip modeling the next value separately
      } else {
        throw new Error('Format Error');
      }
    } else {
      processedTokens.push(token);
    }
  }

  // 2. Compute via standard operator stack (Shunting-yard standard implementation)
  const numbersStack: number[] = [];
  const operatorsStack: string[] = [];

  const performOperation = () => {
    const operator = operatorsStack.pop();
    if (!operator) return;
    
    const b = numbersStack.pop();
    const a = numbersStack.pop();
    
    if (a === undefined || b === undefined) {
      throw new Error('Format Error');
    }

    let result = 0;
    switch (operator) {
      case '+': result = a + b; break;
      case '-': result = a - b; break;
      case '*': result = a * b; break;
      case '/': 
        if (b === 0) throw new Error('Div by Zero');
        result = a / b; 
        break;
      case '\\': 
        if (b === 0) throw new Error('Div by Zero');
        // Parity with Python floor division //
        result = Math.floor(a / b);
        break;
      case '%': 
        if (b === 0) throw new Error('Div by Zero');
        result = a % b; 
        break;
      case '^': 
        result = Math.pow(a, b); 
        break;
      default: 
        throw new Error('Format Error');
    }
    numbersStack.push(result);
  };

  for (const token of processedTokens) {
    if (!isNaN(Number(token))) {
      numbersStack.push(Number(token));
    } else if (PRECEDENCE[token] !== undefined) {
      while (
        operatorsStack.length > 0 &&
        PRECEDENCE[operatorsStack[operatorsStack.length - 1]] >= PRECEDENCE[token]
      ) {
        performOperation();
      }
      operatorsStack.push(token);
    } else {
      throw new Error('Format Error');
    }
  }

  while (operatorsStack.length > 0) {
    performOperation();
  }

  if (numbersStack.length !== 1) {
    throw new Error('Format Error');
  }

  const finalVal = numbersStack[0];
  if (isNaN(finalVal) || !isFinite(finalVal)) {
    throw new Error('Format Error');
  }
  return finalVal;
}

export default function InteractiveCalculator({
  onCalculationSuccess,
}: {
  onCalculationSuccess: (expression: string, result: string) => void;
}) {
  const [displayValue, setDisplayValue] = useState<string>('');
  const [historyTrail, setHistoryTrail] = useState<string>('');
  const [errorMessage, setErrorMessage] = useState<string>('');
  const [recentCalculations, setRecentCalculations] = useState<CalculationHistoryItem[]>([]);
  const [showHistoryPane, setShowHistoryPane] = useState<boolean>(false);
  const [activePressedKey, setActivePressedKey] = useState<string | null>(null);

  // Bind physical keyboard listeners
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      let key = e.key;
      
      // Map return triggers
      if (key === 'Enter' || key === '=') {
        e.preventDefault();
        handleEvaluate();
        triggerKeyEffect('=');
      } else if (key === 'Backspace') {
        applyDeleteChar();
        triggerKeyEffect('DEL');
      } else if (key === 'Escape') {
        applyClearAll();
        triggerKeyEffect('C');
      } else if (key === 'c' || key === 'C') {
        applyClearAll();
        triggerKeyEffect('C');
      } else if (['+', '-', '*', '/', '\\', '^', '%'].includes(key)) {
        e.preventDefault();
        appendToDisplay(key as CalcOperator);
        triggerKeyEffect(key);
      } else if (/[0-9.]/.test(key)) {
        appendToDisplay(key);
        triggerKeyEffect(key);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [displayValue]);

  const triggerKeyEffect = (key: string) => {
    setActivePressedKey(key);
    setTimeout(() => setActivePressedKey(null), 120);
  };

  const appendToDisplay = (value: string) => {
    if (errorMessage) {
      setErrorMessage('');
      setDisplayValue(value);
      return;
    }
    
    // Prevent starting with unsafe multiple signs except unary
    if (displayValue === '' && ['*', '/', '\\', '^', '%'].includes(value)) {
      return;
    }
    
    // Small check to prevent repetitive consecutive binary signs
    const lastChar = displayValue.slice(-1);
    const isOperator = (char: string) => ['+', '-', '*', '/', '\\', '^', '%'].includes(char);
    
    if (isOperator(lastChar) && isOperator(value)) {
      // Overwrite the last operator with the newly selected option
      setDisplayValue(prev => prev.slice(0, -1) + value);
      return;
    }

    setDisplayValue(prev => prev + value);
  };

  const applyClearAll = () => {
    setDisplayValue('');
    setHistoryTrail('');
    setErrorMessage('');
  };

  const applyDeleteChar = () => {
    if (errorMessage) {
      setErrorMessage('');
      setDisplayValue('');
      return;
    }
    setDisplayValue(prev => prev.slice(0, -1));
  };

  const handleEvaluate = () => {
    if (!displayValue.trim()) return;
    
    try {
      const calculationResult = evaluateExpression(displayValue);
      // Format response cleanly (max 8 decimal logs)
      let formattedResultStr = String(calculationResult);
      if (calculationResult % 1 !== 0) {
        formattedResultStr = Number(calculationResult.toFixed(8)).toString();
      }
      
      setHistoryTrail(`${displayValue} =`);
      setDisplayValue(formattedResultStr);
      setErrorMessage('');
      
      // Add log to local state lists
      const newItem: CalculationHistoryItem = {
        expression: displayValue,
        result: formattedResultStr,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' }),
      };
      
      setRecentCalculations(prev => [newItem, ...prev.slice(0, 9)]);
      onCalculationSuccess(displayValue, formattedResultStr);
    } catch (err: any) {
      if (err.message === 'Div by Zero') {
        setErrorMessage('Error: Div by Zero');
      } else {
        setErrorMessage('Error: Format Error');
      }
    }
  };

  const restoreHistory = (item: CalculationHistoryItem) => {
    setDisplayValue(item.expression);
    setHistoryTrail('');
    setErrorMessage('');
    setShowHistoryPane(false);
  };

  const clearHistoryLog = () => {
    setRecentCalculations([]);
  };

  // Button definitions with layout rows and responsive styling maps
  const rows = [
    ['C', '^', '%', '/'],
    ['7', '8', '9', '*'],
    ['4', '5', '6', '-'],
    ['1', '2', '3', '+'],
    ['0', '.', '\\', '='],
  ];

  const getButtonStyles = (label: string) => {
    const isActivelyPressed = activePressedKey === label;
    
    let baseStyles = "relative h-14 rounded-2xl flex items-center justify-center font-sans transition-all select-none duration-100 outline-none ";
    
    if (isActivelyPressed) {
      baseStyles += "scale-95 brightness-125 ";
    } else {
      baseStyles += "active:scale-95 ";
    }

    if (label === 'C') {
      return baseStyles + "bg-red-500/10 border border-red-500/20 text-red-400 font-bold hover:bg-red-500/20";
    }
    if (['^', '%', '/', '*', '-', '+', '\\'].includes(label)) {
      return baseStyles + "bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 text-lg hover:bg-cyan-500/20";
    }
    if (label === '=') {
      return baseStyles + "bg-cyan-500 shadow-[0_0_20px_rgba(6,182,212,0.3)] text-black font-bold text-lg hover:brightness-115";
    }
    // Standard white buttons
    return baseStyles + "bg-white/5 border border-white/5 text-white text-lg hover:bg-white/10";
  };

  return (
    <div id="calculator-panel" className="w-[320px] bg-[#0c0c10] border border-white/10 rounded-[40px] shadow-[0_40px_100px_rgba(0,0,0,0.8)] p-6 relative overflow-hidden flex flex-col mx-auto transition-all">
      {/* Immersive background aura highlights */}
      <div className="absolute -top-20 -left-20 w-64 h-64 bg-cyan-500/5 rounded-full blur-[80px] pointer-events-none"></div>
      <div className="absolute -bottom-20 -right-20 w-64 h-64 bg-purple-500/5 rounded-full blur-[80px] pointer-events-none"></div>
      
      {/* Upper header section for toggling features */}
      <div className="flex justify-between items-center mb-4 z-10">
        <span className="text-cyan-500/60 font-mono tracking-wider text-[9px] uppercase flex items-center gap-1.5">
          <span className="w-1.5 h-1.5 rounded-full bg-cyan-500 shadow-[0_0_8px_rgba(6,182,212,0.6)] animate-pulse"></span>
          Axiom Engine Live
        </span>
        <div className="flex items-center gap-1.5">
          <button
            onClick={() => setShowHistoryPane(prev => !prev)}
            title="View Calculations History"
            className="p-1.5 rounded-xl bg-white/5 text-slate-400 hover:text-slate-200 hover:bg-white/10 transition border border-white/5"
          >
            <History size={13} />
          </button>
        </div>
      </div>

      {/* Screen Frame Display area conforming exactly to the theme */}
      <div className="bg-black/60 border border-white/5 rounded-3xl p-6 mb-6 text-right shadow-inner relative overflow-hidden min-h-[110px] flex flex-col justify-end items-end z-10 select-text">
        <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-cyan-500/30 to-transparent pointer-events-none"></div>
        <div className="text-cyan-500/40 text-[9px] font-mono mb-1.5 tracking-[0.2em] uppercase select-none">Output Log</div>
        <div className="text-slate-500 text-xs font-mono mb-1 opacity-70 max-w-full truncate">
          {historyTrail || '\u00A0'}
        </div>
        <div className="w-full text-right overflow-hidden">
          <span 
            className={`font-mono tracking-tighter select-all max-w-full block truncate ${
              errorMessage 
                ? 'text-red-400 text-sm font-semibold' 
                : 'text-white text-3xl font-light'
            }`}
          >
            {errorMessage || displayValue || '0'}
          </span>
        </div>
      </div>

      {/* Primary Keypad Grid or History Pane slider */}
      <div className="relative min-h-[300px] z-10">
        <AnimatePresence mode="wait">
          {!showHistoryPane ? (
            <motion.div
              key="keypad"
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.98 }}
              transition={{ duration: 0.12 }}
              className="grid grid-cols-4 gap-3"
            >
              {rows.flat().map((label) => (
                <button
                  key={label}
                  onClick={() => {
                    triggerKeyEffect(label);
                    if (label === 'C') {
                      applyClearAll();
                    } else if (label === '=') {
                      handleEvaluate();
                    } else {
                      appendToDisplay(label);
                    }
                  }}
                  className={getButtonStyles(label)}
                >
                  {label === '\\' ? (
                    <span title="Integer Division quotient font-mono text-xs">\\</span>
                  ) : label === '^' ? (
                    <span>^</span>
                  ) : (
                    label
                  )}
                </button>
              ))}
              
              {/* Backspace Button running full column span styled under Immersive UI */}
              <button
                onClick={() => {
                  triggerKeyEffect('DEL');
                  applyDeleteChar();
                }}
                className="col-span-4 flex items-center justify-center gap-2 bg-white/[0.03] border border-white/5 hover:bg-white/10 text-slate-400 hover:text-white font-mono text-[10px] tracking-wider h-11 rounded-xl transition outline-none"
              >
                <Delete size={12} className="text-cyan-500/80" />
                DELETE CHAR
              </button>
            </motion.div>
          ) : (
            <motion.div
              key="history"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.15 }}
              className="absolute inset-0 bg-[#0c0c10] border border-white/10 rounded-2xl p-4 flex flex-col justify-between"
            >
              <div className="flex justify-between items-center pb-2 border-b border-white/10">
                <span className="text-[10px] font-semibold uppercase text-slate-300 tracking-wider flex items-center gap-1.5 font-mono">
                  <History size={11} className="text-cyan-400" />
                  Calculations Log
                </span>
                {recentCalculations.length > 0 && (
                  <button
                    onClick={clearHistoryLog}
                    className="text-[9px] text-red-400 hover:text-red-300 flex items-center gap-1 transition font-mono uppercase"
                  >
                    <RotateCcw size={10} />
                    Reset
                  </button>
                )}
              </div>

              {/* Scrollable list */}
              <div className="flex-1 overflow-y-auto py-2 pr-1 space-y-2 max-h-[200px] scrollbar-thin scrollbar-thumb-white/10 custom-scrollbar">
                {recentCalculations.length === 0 ? (
                  <div className="flex flex-col items-center justify-center h-full text-slate-600 py-6 text-center">
                    <History size={16} className="mb-1 opacity-20 text-slate-400" />
                    <span className="text-[10px] font-mono">Logs Empty</span>
                    <span className="text-[9px] text-slate-700 font-mono mt-1">Submit calculations to update telemetry.</span>
                  </div>
                ) : (
                  recentCalculations.map((item, index) => (
                    <button
                      key={index}
                      onClick={() => restoreHistory(item)}
                      className="w-full text-left p-2 rounded-xl bg-white/[0.02] hover:bg-white/5 border border-white/5 transition flex flex-col justify-between"
                    >
                      <div className="flex justify-between items-center w-full min-w-0">
                        <span className="text-[9px] text-slate-600 font-mono truncate mr-2">{item.timestamp}</span>
                        <span className="text-cyan-400 font-mono font-medium text-[11px] truncate max-w-[70%]">{item.result}</span>
                      </div>
                      <span className="text-[10px] text-slate-400 font-mono truncate w-full mt-0.5">{item.expression}</span>
                    </button>
                  ))
                )}
              </div>

              <button
                onClick={() => setShowHistoryPane(false)}
                className="w-full text-center text-[10px] tracking-wider text-slate-400 hover:text-slate-200 font-medium py-1.5 rounded-lg bg-white/5 hover:bg-white/10 transition mt-2 border border-white/10 uppercase"
              >
                Return to Keypad
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Compact Interactive Instructions Panel */}
      <div className="mt-4 pt-3 border-t border-slate-800/60 flex items-start gap-2.5 text-[11px] text-slate-400">
        <HelpCircle size={14} className="text-sky-400 mt-0.5 flex-shrink-0" />
        <div className="flex-1 leading-relaxed">
          <p className="font-semibold text-slate-300 mb-0.5">Physical Keybinds:</p>
          <p>
            Numbers & operators map physically. Use <code className="bg-slate-950 select-all px-1 py-0.5 rounded text-sky-400 font-mono">Backspace</code> to delete letters, <code className="bg-slate-950 select-all px-1 py-0.5 rounded text-sky-400 font-mono">Enter</code> for evaluation, and <code className="bg-slate-950 select-all px-1 py-0.5 rounded text-sky-400 font-mono">\</code> for integer division quotient.
          </p>
        </div>
      </div>
    </div>
  );
}
