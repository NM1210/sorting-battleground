export function DirectionToggle({ value, onChange, disabled = false }) {
  const isDescending = value === "descending";

  return (
    <div className={`direction-toggle-wrap ${disabled ? "disabled" : ""}`}>
      <span className="direction-text">
        {isDescending ? "Descending" : "Ascending"}
      </span>

      <label className="switch">
        <input
          type="checkbox"
          checked={isDescending}
          disabled={disabled}
          onChange={(e) =>
            onChange(e.target.checked ? "descending" : "ascending")
          }
        />
        <span className="slider"></span>
      </label>
    </div>
  );
}