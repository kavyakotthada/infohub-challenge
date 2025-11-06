import React, { useState } from "react";
import WeatherModule from "./component/WeatherModule.jsx";
import CurrencyConverter from "./component/CurrencyConverter.jsx";
import QuoteGenerator from "./component/QuoteGenerator.jsx";


function App() {
  const [activeTab, setActiveTab] = useState("weather");

  return (
    <div className="min-h-screen bg-gray-100 flex flex-col items-center p-6">
      <h1 className="text-4xl font-bold mb-6 text-blue-800">🌐 InfoHub</h1>

     
      <div className="flex gap-4 mb-8">
        <button
          className={`px-4 py-2 rounded-lg font-medium ${
            activeTab === "weather"
              ? "bg-blue-500 text-white"
              : "bg-gray-200 text-gray-700"
          }`}
          onClick={() => setActiveTab("weather")}
        >
          Weather
        </button>
        <button
          className={`px-4 py-2 rounded-lg font-medium ${
            activeTab === "currency"
              ? "bg-green-500 text-white"
              : "bg-gray-200 text-gray-700"
          }`}
          onClick={() => setActiveTab("currency")}
        >
          Currency
        </button>
        <button
          className={`px-4 py-2 rounded-lg font-medium ${
            activeTab === "quote"
              ? "bg-purple-500 text-white"
              : "bg-gray-200 text-gray-700"
          }`}
          onClick={() => setActiveTab("quote")}
        >
          Quote
        </button>
      </div>

     
      {activeTab === "weather" && <WeatherModule />}
      {activeTab === "currency" && <CurrencyConverter />}
      {activeTab === "quote" && <QuoteGenerator />}
    </div>
  );
}

export default App;
