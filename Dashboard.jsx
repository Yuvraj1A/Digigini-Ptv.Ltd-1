import React, { useState, useMemo, useEffect, useContext } from "react";
import { useNavigate } from "react-router-dom";

import Sidebar from "../components/Sidebar";
import StatCard from "../components/StatCard";
import ReferralPie from "./ReferralPie";
import EarningsGraph from "./EarningsGraph";
import { AuthContext } from "../AuthContext";

const initialReferralsData = [
  { id: 1, name: "Rahul Sharma", email: "rahul@gmail.com", status: "Joined" },
  { id: 2, name: "Amit Verma", email: "amit@gmail.com", status: "Pending" },
  { id: 3, name: "Neha Singh", email: "neha@gmail.com", status: "Joined" },
  { id: 4, name: "Priya Patel", email: "priya@gmail.com", status: "Pending" },
  { id: 5, name: "Vikram Singh", email: "vikram@gmail.com", status: "Joined" },
];

export default function Dashboard() {
  const { logout } = useContext(AuthContext);
  const navigate = useNavigate();

 
  const [searchTerm, setSearchTerm] = useState("");
  const [isDarkMode, setIsDarkMode] = useState(false);

  
  useEffect(() => {
    const token = localStorage.getItem("authToken");
    if (!token) {
      navigate("/login");
    }
  }, [navigate]);

  const referrals = initialReferralsData;

  const filteredReferrals = useMemo(() => {
    return referrals.filter(
      (ref) =>
        ref.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        ref.email.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }, [searchTerm, referrals]);

  const handleSearch = (e) => setSearchTerm(e.target.value);
  const toggleDarkMode = () => setIsDarkMode(!isDarkMode);


  const handleLogout = () => {
    logout(); 
    navigate("/login"); 
  };

  const styles = getDynamicStyles(isDarkMode);

  return (
    <div style={{ display: "flex" }}>
      <Sidebar isDarkMode={isDarkMode} />

      <div style={styles.main}>
        <header style={styles.header}>
          <img src="/logo.png" alt="Logo" style={styles.logo} />
          <h2>Welcome to DigiGini 🚀</h2>

          <div style={{ display: "flex", gap: "10px" }}>
            <button onClick={toggleDarkMode} style={styles.darkBtn}>
              {isDarkMode ? "☀️ Light" : "🌙 Dark"}
            </button>
            <button onClick={handleLogout} style={styles.logoutBtn}>
              Logout
            </button>
          </div>
        </header>

        <div style={styles.statsGrid}>
          <StatCard title="Users" value={43} isDarkMode={isDarkMode} />
          <StatCard title="Referrals" value={17} isDarkMode={isDarkMode} />
          <StatCard title="Earnings" value="₹27.3k" isDarkMode={isDarkMode} />
          <StatCard title="Pending" value="₹95" isDarkMode={isDarkMode} />
        </div>

        <div style={styles.chartGrid}>
          <ReferralPie data={referrals} isDarkMode={isDarkMode} />
          <EarningsGraph isDarkMode={isDarkMode} />
        </div>

        <div style={styles.cardGrid}>
          <Card title="Referrals" icon="👥" onClick={() => navigate("/referrals")} />
          <Card title="Earnings" icon="💰" onClick={() => navigate("/earnings")} />
          <Card title="Media" icon="🎬" onClick={() => navigate("/media")} />
          <Card title="Profile" icon="👤" onClick={() => navigate("/profile")} />
        </div>

        <div style={styles.box}>
          <div style={styles.tableHeader}>
            <h3>Recent Referrals</h3>
            <input
              placeholder="Search..."
              value={searchTerm}
              onChange={handleSearch}
              style={styles.search}
            />
          </div>

          <table style={styles.table}>
            <thead>
              <tr>
                <th style={styles.th}>Name</th>
                <th style={styles.th}>Email</th>
                <th style={styles.th}>Status</th>
              </tr>
            </thead>
            <tbody>
              {filteredReferrals.map((r) => (
                <tr key={r.id}>
                  <td style={styles.td}>{r.name}</td>
                  <td style={styles.td}>{r.email}</td>
                  <td
                    style={{
                      ...styles.td,
                      color: r.status === "Joined" ? "green" : "orange",
                    }}
                  >
                    {r.status}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          {filteredReferrals.length === 0 && <p style={styles.noData}>No data found</p>}
        </div>
      </div>
    </div>
  );
}

function Card({ title, icon, onClick }) {
  return (
    <div onClick={onClick} style={cardStyle}>
      <div style={{ fontSize: "24px" }}>{icon}</div>
      {title}
    </div>
  );
}

const cardStyle = {
  background: "#fff",
  padding: "20px",
  borderRadius: "16px",
  textAlign: "center",
  cursor: "pointer",
  fontWeight: 600,
};

const getDynamicStyles = (dark) => ({
  main: {
    flex: 1,
    padding: "25px",
    minHeight: "100vh",
    background: dark ? "#020617" : "#eef2ff",
    color: dark ? "#fff" : "#000",
  },
  header: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: "25px",
  },
  logo: { width: 50 },
  darkBtn: {
    padding: "8px 12px",
    borderRadius: "8px",
    cursor: "pointer",
  },
  logoutBtn: {
    padding: "8px 12px",
    borderRadius: "8px",
    cursor: "pointer",
    background: "#ef4444",
    color: "#fff",
    border: "none",
  },
  statsGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit,minmax(150px,1fr))",
    gap: "15px",
    marginBottom: "25px",
  },
  chartGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit,minmax(300px,1fr))",
    gap: "20px",
    marginBottom: "25px",
  },
  cardGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit,minmax(180px,1fr))",
    gap: "20px",
    marginBottom: "25px",
  },
  box: {
    background: "#fff",
    padding: "20px",
    borderRadius: "16px",
  },
  tableHeader: {
    display: "flex",
    justifyContent: "space-between",
    marginBottom: "15px",
  },
  search: {
    padding: "8px",
    borderRadius: "8px",
    border: "1px solid #ccc",
  },
  table: { width: "100%", borderCollapse: "collapse" },
  th: { textAlign: "left", padding: "10px" },
  td: { padding: "10px", borderBottom: "1px solid #eee" },
  noData: { textAlign: "center", marginTop: "15px" },
});
