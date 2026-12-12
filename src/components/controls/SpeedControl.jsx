export function SpeedControl({ value, onChange }) {
  return (
    <label className="control-label">
      <span>Speed: {value}</span>
      <input
        type="range"
        min="1"
        max="100"
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
      />
    </label>
  );
}