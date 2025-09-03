import "./Button.css";

export const Button = ({ text, variant = "primary", disabled }) => {
  return (
    <button className={`btn ${variant}`} disabled={disabled}>
      {text}
    </button>
  );
};
