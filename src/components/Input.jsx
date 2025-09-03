import "./Input.css";

export const Input = ({ label, placeholder, type = "text", required, onChange }) => {
  return (
    <div className="input-container">
      <label className="input-label">{label}</label>
      <input
        type={type}
        placeholder={placeholder}
        required={required}
        onChange={onChange}
        className="input-field"
      />
    </div>
  );
};
