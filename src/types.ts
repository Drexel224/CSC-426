/**
 * Types & Interfaces for the Simple Calculator Applet.
 */

export interface CalculationHistoryItem {
  expression: string;
  result: string;
  timestamp: string;
}

export type CalcOperator = '+' | '-' | '*' | '/' | '\\' | '^' | '%';
