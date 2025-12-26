export default function Button({ text, onClick }) {
  return (
    <button 
      onClick={onClick}
      style={{
        padding: "10px 20px",
        backgroundColor: "#4CAF50",
        color: "white",
        border: "none",
        borderRadius: "6px",
        cursor: "pointer",
        fontSize: "16px"
      }}
    >
      {text}
    </button>
  );
}