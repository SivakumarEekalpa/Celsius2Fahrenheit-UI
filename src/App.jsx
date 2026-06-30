import { useState } from "react";
import "./App.css";
import CelsiusInput from "./components/CelsiusInput";
import FahrenheitInput from "./components/FahrenheitInput";

function App() {
  const [celsius, setCelsius] = useState("");
  const [fahrenheit, setFahrenheit] = useState("");

  // Celsius → Fahrenheit
  const handleCelsiusChange = (value) => {
    setCelsius(value);

    if (value === "") {
      setFahrenheit("");
      return;
    }

    const fahrenheitValue = (Number(value) * 9) / 5 + 32;
    setFahrenheit(fahrenheitValue.toFixed(2));
  };

  // Fahrenheit → Celsius
  const handleFahrenheitChange = (value) => {
    setFahrenheit(value);

    if (value === "") {
      setCelsius("");
      return;
    }

    const celsiusValue = ((Number(value) - 32) * 5) / 9;
    setCelsius(celsiusValue.toFixed(2));
  };

  // Weather Status
  const getWeatherStatus = () => {
    if (celsius === "") return "Enter temperature";

    const temp = Number(celsius);

    if (temp >= 35) return "🔥 Extremely Hot";
    if (temp >= 25) return "☀️ Hot Weather";
    if (temp >= 15) return "🌤 Pleasant Weather";
    if (temp >= 5) return "🌥 Cool Weather";

    return "❄️ Cold Weather";
  };

  return (
    <div className="container">
      <div className="card">
        <h1>🌡️ Temp Converter</h1>

        <CelsiusInput
          temperature={celsius}
          onTemperatureChange={handleCelsiusChange}
        />

        <FahrenheitInput
          temperature={fahrenheit}
          onTemperatureChange={handleFahrenheitChange}
        />

        <div className="status">
          {getWeatherStatus()}
        </div>

        <div className="result">
          <h3>Conversion Result</h3>

          <div className="temp-box">
            <span>{celsius || 0}</span>
            <small>°C</small>
          </div>

          <div className="temp-box">
            <span>{fahrenheit || 0}</span>
            <small>°F</small>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;