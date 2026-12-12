export function SizeControl({ value, onChange, disabled }) {
  return (
    <label className="control-label">
      <span>Size: {value}</span>
      <input
        type="range"
        min="10"
        max="100"
        value={value}
        disabled={disabled}
        onChange={(e) => onChange(Number(e.target.value))}
      />
    </label>
  );
}