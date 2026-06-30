function CelsiusInput({ temperature, onTemperatureChange }) {
  return (
    <div className="input-group">
      <label>🌡️ Celsius (°C)</label>

      <input
        type="number"
        placeholder="Enter temperature in Celsius"
        value={temperature}
        onChange={(e) => onTemperatureChange(e.target.value)}
      />
    </div>
  );
}

export default CelsiusInput;