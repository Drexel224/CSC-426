#!/usr/bin/env python3
"""
Python GUI Calculator
Developed as a user-friendly simple/ordinary calculator using tkinter.
Contains standard components and special operators: +, -, *, /, \\, ^, %, and C.
"""

import tkinter as tk
import math

class ModernCalculator:
    def __init__(self, root):
        self.root = root
        self.root.title("Simple GUI Calculator")
        self.root.geometry("380x520")
        self.root.configure(bg="#0f172a") # Elegant slate-900 background
        self.root.resizable(False, False)
        
        # Display variable for equation text
        self.display_var = tk.StringVar()
        self.display_var.set("")
        
        # Heading Label
        heading = tk.Label(
            self.root, 
            text="GUI Calculator", 
            font=("Helvetica", 16, "bold"), 
            bg="#0f172a", 
            fg="#f8fafc"
        )
        heading.pack(pady=(15, 5))
        
        # Subtitle defining operators
        subtitle = tk.Label(
            self.root,
            text="+  -  *  /  \\ (int div)  ^ (pow)  %",
            font=("Courier", 10),
            bg="#0f172a",
            fg="#94a3b8"
        )
        subtitle.pack(pady=(0, 10))
        
        # Screen frame
        screen_frame = tk.Frame(self.root, bg="#0f172a")
        screen_frame.pack(padx=20, pady=5, fill="both")
        
        # Entry screen for calculating
        screen = tk.Entry(
            screen_frame, 
            textvariable=self.display_var, 
            font=("Consolas", 24, "bold"), 
            bd=0, 
            bg="#1e293b", # slate-800
            fg="#38bdf8", # sky-400 primary color
            justify="right",
            insertbackground="#38bdf8",
            relief="flat"
        )
        screen.pack(ipady=15, fill="both", expand=True)
        
        # Buttons frame
        buttons_frame = tk.Frame(self.root, bg="#0f172a")
        buttons_frame.pack(padx=20, pady=15, fill="both", expand=True)
        
        # Button labels including standard and requested operators:
        # \ stands for Integer/Floor division (Python: //)
        # ^ stands for Exponentiation (Python: **)
        # % stands for Modulo (Python: %)
        button_layout = [
            ["C", "^", "%", "/"],
            ["7", "8", "9", "*"],
            ["4", "5", "6", "-"],
            ["1", "2", "3", "+"],
            ["0", ".", "\\", "="]
        ]
        
        for r_idx, row in enumerate(button_layout):
            buttons_frame.rowconfigure(r_idx, weight=1, minsize=50)
            for c_idx, text in enumerate(row):
                buttons_frame.columnconfigure(c_idx, weight=1, minsize=70)
                
                # Palette setup 
                if text == "C":
                    bg_color = "#ef4444" # red-500
                    fg_color = "#ffffff"
                elif text in ["^", "%", "/", "*", "-", "+", "\\"]:
                    bg_color = "#0ea5e9" # sky-500
                    fg_color = "#ffffff"
                elif text == "=":
                    bg_color = "#10b981" # emerald-500
                    fg_color = "#ffffff"
                else:
                    bg_color = "#334155" # slate-700
                    fg_color = "#f8fafc"
                
                btn = tk.Button(
                    buttons_frame,
                    text=text,
                    font=("Helvetica", 14, "bold"),
                    bg=bg_color,
                    fg=fg_color,
                    activebackground="#475569",
                    activeforeground="#ffffff",
                    relief="flat",
                    bd=0,
                    cursor="hand2",
                    command=lambda t=text: self.on_button_click(t)
                )
                btn.grid(row=r_idx, column=c_idx, padx=4, pady=4, sticky="nsew")
                
                # Event bindings for nice micro-hover transitions
                btn.bind("<Enter>", lambda e, b=btn, bg=bg_color: b.config(bg=self.get_hover_color(bg)))
                btn.bind("<Leave>", lambda e, b=btn, bg=bg_color: b.config(bg=bg))

    def get_hover_color(self, hex_color):
        """Generates a slightly lighter hover shade for the custom theme button"""
        hover_map = {
            "#ef4444": "#f87171",  # lighter red
            "#0ea5e9": "#38bdf8",  # lighter sky
            "#10b981": "#34d399",  # lighter emerald
            "#334155": "#475569"   # lighter slate
        }
        return hover_map.get(hex_color, "#94a3b8")

    def on_button_click(self, char):
        current_text = self.display_var.get()
        
        # Guard if there is an error on screen
        if "Error" in current_text:
            current_text = ""
            
        if char == "C":
            self.display_var.set("")
        elif char == "=":
            try:
                expr = current_text
                # Convert visual calculator symbols to standard Python evaluable operators
                expr = expr.replace("^", "**")
                expr = expr.replace("\\", "//") # Backslash mapped to Floor/Integer division
                
                if not expr.strip():
                    return
                
                # Evaluation under a controlled dictionary context
                allowed_locals = {
                    "math": math,
                    "sin": math.sin,
                    "cos": math.cos,
                    "tan": math.tan,
                    "sqrt": math.sqrt,
                    "pi": math.pi,
                    "e": math.e
                }
                
                result = eval(expr, {"__builtins__": None}, allowed_locals)
                
                # Formatter to avoid giant decimal trails
                if isinstance(result, float):
                    if result.is_integer():
                        result = int(result)
                    else:
                        result = round(result, 8)
                
                self.display_var.set(str(result))
            except ZeroDivisionError:
                self.display_var.set("Error: Div by Zero")
            except Exception:
                self.display_var.set("Error: Format Error")
        else:
            self.display_var.set(current_text + char)

if __name__ == "__main__":
    root = tk.Tk()
    app = ModernCalculator(root)
    root.mainloop()
