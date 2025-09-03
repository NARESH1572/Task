import "./Radio.css";

export const Radio = ({ label, values, name, required }) => {
  return (
    <div className="radio-container">
      <span className="radio-label">{label}</span>
      <div className="radio-options">
        {values.map((val, i) => (
          <label key={i} className="radio-option">
            <input type="radio" name={name} value={val} required={required} />
            {val}
          </label>
        ))}
      </div>
    </div>
  );
};
