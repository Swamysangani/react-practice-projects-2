function TemperatureInput({
  celsius,
  fahrenheit,
  handleCelsiusChange,
  handleFahrenheitChange,
}) {
  return (
    <div>
      <div>
        <label>Celsius: </label>
        <input
          type="number"
          value={celsius}
          onChange={handleCelsiusChange}
        />
      </div>

      <div style={{ marginTop: "10px" }}>
        <label>Fahrenheit: </label>
        <input
          type="number"
          value={fahrenheit}
          onChange={handleFahrenheitChange}
        />
      </div>
    </div>
  );
}

export default TemperatureInput;
