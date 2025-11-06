import React, { useEffect, useState } from "react";
import axios from "axios";

function QuoteGenerator() {
  const [quote, setQuote] = useState("");

  const fetchQuote = async () => {
    try {
      const response = await axios.get("http://localhost:5000/api/quote");
      setQuote(response.data.content + " — " + response.data.author);
    } catch (error) {
      console.error("Error fetching quote:", error);
    }
  };

  useEffect(() => {
    fetchQuote();
  }, []);

  return (
    <div className="card">
      <h2>💬 Random Quote</h2>
      <p>{quote}</p>
      <button onClick={fetchQuote}>Get New Quote</button>
    </div>
  );
}

export default QuoteGenerator;
