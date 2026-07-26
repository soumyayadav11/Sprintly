import COLORS from "../../styles/colors";

const Button = ({
  children,
  onClick,
  color = COLORS.primary,
  width = "100%",
}) => {
  return (
    <button
      onClick={onClick}
      style={{
        width,
        background: color,
        color: "#fff",
        border: "none",
        padding: "12px 20px",
        borderRadius: "10px",
        cursor: "pointer",
        fontWeight: "600",
        fontSize: "15px",
        transition: ".2s",
      }}
    >
      {children}
    </button>
  );
};

export default Button;