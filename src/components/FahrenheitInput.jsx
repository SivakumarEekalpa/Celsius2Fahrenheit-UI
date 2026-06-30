function FahrenheitInput({ temperature, onTemperatureChange }) {
  return (
    <div className="input-group">
      <label>🌡️ Fahrenheit (°F)</label>

      <input
        type="number"
        placeholder="Enter temperature in Fahrenheit"
        value={temperature}
        onChange={(e) => onTemperatureChange(e.target.value)}
      />
    </div>
  );
}

export default FahrenheitInput;