import React from "react";

export default function Media() {
  const mediaItems = [
    { id: 1, name: "Banner Image", icon: "🖼️", color: "#FFB347" },
    { id: 2, name: "Poster PDF", icon: "📄", color: "#6A82FB" },
    { id: 3, name: "WhatsApp Template", icon: "💬", color: "#56AB2F" }
  ];

  return (
    <div style={styles.container}>
      <h2 style={styles.title}>Promotional Media</h2>

      <div style={styles.grid}>
        {mediaItems.map((item) => (
          <div
            key={item.id}
            style={{
              ...styles.card,
              background: `linear-gradient(135deg, ${item.color} 0%, #fff 100%)`
            }}
            onMouseEnter={(e) => e.currentTarget.style.transform = "scale(1.05)"}
            onMouseLeave={(e) => e.currentTarget.style.transform = "scale(1)"}
          >
            <div style={styles.icon}>{item.icon}</div>
            <div style={styles.name}>{item.name}</div>
          </div>
        ))}
      </div>

      <button
        style={styles.downloadButton}
        onMouseEnter={(e) => {
          e.currentTarget.style.transform = "scale(1.05)";
          e.currentTarget.style.background = "linear-gradient(135deg, #0052D4, #4364F7)";
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.transform = "scale(1)";
          e.currentTarget.style.background = "linear-gradient(135deg, #007bff, #0056b3)";
        }}
      >
        Download All Media
      </button>
    </div>
  );
}

const styles = {
  container: {
    padding: "40px",
    fontFamily: "Arial, sans-serif",
    background: "#2d76adff",
    minHeight: "100vh"
  },
  title: {
    fontSize: "32px",
    marginBottom: "30px",
    color: "#333",
    fontWeight: "700"
  },
  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
    gap: "25px",
    marginBottom: "40px"
  },
  card: {
    padding: "25px",
    borderRadius: "16px",
    boxShadow: "0 12px 25px rgba(0,0,0,0.15)",
    textAlign: "center",
    transition: "transform 0.3s, box-shadow 0.3s",
    cursor: "pointer"
  },
  icon: {
    fontSize: "50px",
    marginBottom: "15px"
  },
  name: {
    fontSize: "20px",
    fontWeight: "700",
    color: "#333"
  },
  downloadButton: {
    background: "linear-gradient(135deg, #007bff, #0056b3)",
    color: "#fff",
    border: "none",
    padding: "18px 40px",
    borderRadius: "12px",
    fontSize: "18px",
    fontWeight: "700",
    cursor: "pointer",
    boxShadow: "0 8px 20px rgba(0,0,0,0.2)",
    transition: "transform 0.3s, background 0.3s"
  }
};
