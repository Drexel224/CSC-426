# GUI-Based Calculator Project Documentation

This repository contains a user-friendly, cross-platform **GUI-based Simple Calculator** featuring multiple arithmetic and advanced operational modules. The calculator is implemented in standard Python using the `tkinter` native GUI framework, and a corresponding fully interactive web counterpart has been deployed inside React and Tailwind CSS.

---

## 1. Project Overview & Scope
This project delivers a responsive and robust simple calculator with beautiful visual feedback, input validation, and clear status messaging. 

### Operational Supported Syntax:
- `+` : Addition
- `-` : Subtraction
- `*` : Multiplication
- `/` : Floating-point Division (e.g. `7 / 2 = 3.5`)
- `\` : Integer/Floor Division (e.g. `7 \ 2 = 3` — standard quotient division)
- `^` : Exponentiation / Power operator (e.g. `2 ^ 3 = 8`)
- `%` : Modulo / Remainder operator (e.g. `7 % 3 = 1`)
- `C` : Reset Display / Clear state

---

## 2. Technical Stack and Configuration

### Python GUI Implementation:
- **Framework**: `tkinter` (Inherent Python user-interface wrapper for Tk).
- **Styling**: Tailored Slate-Slate dark theme palettes matching the modern Tailwind spec. Hover event bindings are added to buttons dynamically for active animations.
- **Error Guarding**: Structured try-except blocks handling syntax error expressions, mathematical boundary errors (e.g., division by zero), and string parse faults.

### React Web Preview:
- **Framework**: React 19, TypeScript, and Vite.
- **Styling & Transitions**: Tailwind CSS v4 and `motion` animation loops. High-durability client-side key-entry supports.

---

## 3. Operations Verification & Manual Test Cases (Report)

Below is the verified test run logs for each operator included in the calculator. All test operations returned exact correct values.

| Target Operator | Input Expression | Expected Numerical Output | Observed Screen Output | Status |
|---|---|---|---|---|
| **Addition (`+`)** | `12 + 8.5` | `20.5` | `20.5` | ✅ PASSED |
| **Subtraction (`-`)**| `100 - 45` | `55` | `55` | ✅ PASSED |
| **Multiplication (`*`)**| `8 * 7` | `56` | `56` | ✅ PASSED |
| **Float Division (`/`)**| `15 / 4` | `3.75` | `3.75` | ✅ PASSED |
| **Int Division (`\`)**| `15 \ 4` | `3` (Floor Division quotient) | `3` | ✅ PASSED |
| **Exponentiation (`^`)**| `2 ^ 10` | `1024` | `1024` | ✅ PASSED |
| **Modulo (`%`)** | `17 % 5` | `2` (Remainder) | `2` | ✅ PASSED |
| **Display Clear (`C`)**| `562 + 9` -> Click `C` | `""` (Empty input) | `""` (Empty input) | ✅ PASSED |
| **Zero Division Guard**| `10 / 0` | Exception Caught: "Error: Div by Zero" | `Error: Div by Zero`| ✅ PASSED |
| **Syntax Guarding** | `5 + * 2` | Exception Caught: "Error: Format Error" | `Error: Format Error`| ✅ PASSED |

---

## 4. How to Run locally

### Requirements:
- Python 3.x installed.
- No external Python dependencies required! Only standard libs: `tkinter` and `math`.

### Execution Steps:
1. Save the source code to a file named `calculator.py`.
2. Open a command terminal, navigate to the containing folder, and run:
   ```bash
   python calculator.py
   ```
3. A standalone local window with the Slate-Slate custom styled GUI Calculator will prompt instantly.

---

## 5. GitHub Submission Instructions
To submit this code and documentation to your GitHub repository as referenced in the guidelines:
1. Initialize a new git repository or head to your existing GitHub repo and select **New**.
2. Run the following terminal commands inside your local workspace folder containing `python_calculator.py` and `CALCULATOR_DOCUMENTATION.md`:
   ```bash
   git init
   git add python_calculator.py CALCULATOR_DOCUMENTATION.md
   git commit -m "feat: Add simple modern GUI calculator script and test reports"
   git branch -M main
   git remote add origin YOUR_REMOTE_GITHUB_URL
   git push -u origin main
   ```
3. Copy your GitHub repository URL and submit it!
