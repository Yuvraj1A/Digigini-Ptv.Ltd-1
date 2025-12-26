import React from "react";

export default function Earnings() {
  const earnings = [
    { id: 1, date: "10 Dec", amount: 500 },
    { id: 2, date: "12 Dec", amount: 800 },
    { id: 3, date: "15 Dec", amount: 1200 },
  ];

  return (
    <div style={styles.container}>
      <h2 style={styles.title}>Earnings</h2>

      <div style={styles.cardsGrid}>
        {earnings.map((item) => (
          <div key={item.id} style={styles.card}>
            <p style={styles.date}>{item.date}</p>
            <p style={styles.amount}>₹{item.amount}</p>
          </div>
        ))}
      </div>


   
      <div style={styles.totalCard}>
        <h3>Total Earnings</h3>
        <p style={styles.totalAmount}>
          ₹{earnings.reduce((acc, curr) => acc + curr.amount, 0)}
        </p>
      </div>
    </div>
  );
}


const styles = {
  container: {
    padding: "40px",
    fontFamily: "Arial, sans-serif",
    background: "#2175bfff",
    minHeight: "100vh"
  },
  title: {
    fontSize: "28px",
    marginBottom: "25px",
    color: "#333"
  },
  cardsGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
    gap: "20px",
    marginBottom: "30px"
  },
  card: {
    background: "#fff",
    padding: "20px",
    borderRadius: "12px",
    boxShadow: "0 8px 20px rgba(0,0,0,0.08)",
    textAlign: "center",
    transition: "transform 0.2s, box-shadow 0.2s",
    cursor: "pointer"
  },
  date: {
    fontSize: "16px",
    color: "#777",
    marginBottom: "10px"
  },
  amount: {
    fontSize: "22px",
    fontWeight: "700",
    color: "#28a745"
  },
  totalCard: {
    background: "#007bff",
    color: "#fff",
    padding: "25px",
    borderRadius: "12px",
    textAlign: "center",
    boxShadow: "0 8px 20px rgba(0,0,0,0.08)"
  },
  totalAmount: {
    fontSize: "26px",
    fontWeight: "700",
    marginTop: "10px"
  }
};