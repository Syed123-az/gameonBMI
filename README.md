# Game On Fitness – BMI Assessment System

An internal, browser-based BMI & Body Composition reporting system built for **Game On Fitness** to replace unprofessional manual BMI sheets with a clean, printable, machine-style report.

This system is designed for **internal gym use only**.

---

## 🎯 Purpose

- Replace handwritten BMI reports
- Improve professionalism during client assessment
- Help trainers explain body composition clearly
- Support better PT conversion conversations
- Generate clean, print-ready reports without extra hardware

---

## 🧩 Key Features

- Manual data entry (same data as BMI machines)
- Automatic BMI calculation
- BMI Health Score (out of 100)
- Gender-based fat & muscle interpretation
- Segmental Fat & Muscle bar charts
- **Normal range shaded band** (machine-style)
- Values shown directly on charts
- Print / Save as PDF (A4 layout)
- Logo & address locked on every printed page
- “INTERNAL USE ONLY” footer on every page
- No backend, no login, no data storage

---

## 🛠️ Tech Stack

- **React (Vite)**
- **Chart.js**
- `chartjs-plugin-datalabels`
- `chartjs-plugin-annotation`
- Pure CSS for print layout (no PDF libraries)

---

## 🖥️ How It Works

1. Trainer enters client data from BMI machine
2. System generates:
   - Body Composition Score
   - Fat, Muscle, BMI insights
   - Visual charts with normal ranges
3. Trainer prints or saves the report as PDF
4. Client receives a professional assessment sheet

No data is stored.  
Refreshing the page resets the form.

---

## 🚀 Running netlify (Development)

```link
gameon.bmi.netlify.app
```