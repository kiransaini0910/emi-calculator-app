import { useState } from "react";
import "./App.css";

function App() {
  const [amount, setAmount] = useState("");
  const [rate, setRate] = useState("");
  const [tenure, setTenure] = useState("");

  const p = Number(amount);
  const annualRate = Number(rate);
  const n = Number(tenure);

  let emi = 0;
  let totalInterest = 0;
  let totalPayment = 0;
  let validationError = "";

  if (amount !== "" || rate !== "" || tenure !== "") {
    if (p <= 0 || isNaN(p)) {
      validationError = "Loan amount 0 se bada hona chahiye.";
    } else if (annualRate < 0 || isNaN(annualRate)) {
      validationError = "Interest rate negative nahi ho sakta.";
    } else if (n <= 0 || !Number.isInteger(n)) {
      validationError = "Tenure kam se kam 1 month (poora number) hona chahiye.";
    } else {
      const r = annualRate / 12 / 100;
      if (r === 0) {
        emi = p / n;
      } else {
        const factor = Math.pow(1 + r, n);
        emi = (p * r * factor) / (factor - 1);
      }
      totalPayment = emi * n;
      totalInterest = totalPayment - p;
    }
  }

  return (
    <div className="app-container">
      <h1>Loan EMI Calculator</h1>

{validationError ? (
       <p className="error-text">{validationError}</p>
      ) : (
        n > 0 && p > 0 && annualRate >= 0 && (
          <div className="result-box">
            
            <p>Monthly EMI: ₹{emi.toFixed(2)}</p>
            <p>Total Interest: ₹{totalInterest.toFixed(2)}</p>
            <p>Total Payment: ₹{totalPayment.toFixed(2)}</p>
          </div>
        )
      )}

      <div className="form-group">
        <label>Loan Amount (₹)</label>
        <input
          type="number"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          placeholder="e.g. 500000"
        />
      </div>

      <div className="form-group">
        <label>Annual Interest Rate (%)</label>
        <input
          type="number"
          step="0.1"
          value={rate}
          onChange={(e) => setRate(e.target.value)}
          placeholder="e.g. 8.5"
        />
      </div>

      <div className="form-group">
        <label>Tenure (Months)</label>
        <input
          type="number"
          value={tenure}
          onChange={(e) => setTenure(e.target.value)}
          placeholder="e.g. 24"
        />
<button
        type="button"
        onClick={() => {
          setAmount("");
          setRate("");
          setTenure("");
        }}
        className="reset-btn"
      >
        Reset
      </button>
      </div>
    </div>
  );
}

export default App;