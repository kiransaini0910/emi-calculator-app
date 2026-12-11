# Loan EMI Calculator

A React and Vite based Loan EMI Calculator built for frontend assessment.

## Features
- Calculates **Monthly EMI**, **Total Interest**, and **Total Payment** in real time
- Handles zero interest rate (`0%`) edge cases smoothly
- Input validation for loan amount, interest rate, and tenure (in months)
- One-click **Reset** button to clear all input fields

## Tech Stack
- React
- Vite
- CSS (`App.css`)

## Live Demo
https://emi-calculator-app-flax.vercel.app/

## Formula
EMI = P × r × (1 + r)^n / ((1 + r)^n − 1)
where P = principal, r = monthly rate (annual rate / 12 / 100), n = tenure in months.

## Run Locally
```bash
npm install
npm run dev
```