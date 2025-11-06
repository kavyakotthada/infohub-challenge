import React, { useEffect, useState } from "react";
import axios from "axios";

function CurrencyConverter() {
  const [rates, setRates] = useState({});
  const [amount, setAmount] = useState(1);
  const [fromCurrency, setFromCurrency] = useState("INR");
  const [toCurrency, setToCurrency] = useState("USD");
  const [result, setResult] = useState("");
  const [loading, setLoading] = useState(true);

  // Fetch from backend
  useEffect(() => {
    const fetchRates = async () => {
      try {
        const res = await axios.get("http://localhost:5000/api/currency");
        console.log("✅ Rates fetched:", res.data.rates);
        setRates(res.data.rates);
        setLoading(false);
      } catch (err) {
        console.error("❌ Error fetching rates:", err);
        setLoading(false);
      }
    };
    fetchRates();
  }, []);

  // Convert whenever amount or currency changes
  useEffect(() => {
    if (rates && rates[fromCurrency] && rates[toCurrency]) {
      const converted = (amount / rates[fromCurrency]) * rates[toCurrency];
      setResult(converted.toFixed(2));
    }
  }, [amount, fromCurrency, toCurrency, rates]);

  if (loading) return <p>Loading exchange rates...</p>;

  return (
    <div style={{ padding: "20px", textAlign: "center" }}>
      <h2>💱 Currency Converter</h2>

      <input
        type="number"
        value={amount}
        onChange={(e) => setAmount(Number(e.target.value))}
        style={{ width: "80px", marginRight: "10px" }}
      />

      <select value={fromCurrency} onChange={(e) => setFromCurrency(e.target.value)}>
        {Object.keys(rates).map((cur) => (
          <option key={cur} value={cur}>
            {cur}
          </option>
        ))}
      </select>

      <span style={{ margin: "0 10px" }}>➡️</span>

      <select value={toCurrency} onChange={(e) => setToCurrency(e.target.value)}>
        {Object.keys(rates).map((cur) => (
          <option key={cur} value={cur}>
            {cur}
          </option>
        ))}
      </select>

      <p style={{ marginTop: "20px" }}>
        Result: <strong>{result || "0.00"}</strong> {toCurrency}
      </p>
    </div>
  );
}

export default CurrencyConverter;
