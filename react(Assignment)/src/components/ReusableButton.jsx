export default function ReusableButton({ label, color = "blue", onClick, type = "button" }) {
  return (
    <button type={type} className={`button button-${color}`} onClick={onClick}>
      {label}
    </button>
  );
}
