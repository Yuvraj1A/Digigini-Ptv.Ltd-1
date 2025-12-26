import React from "react";

export default function ReferralList() {
  const referrals = [
    { id: 1, name: "Rahul Sharma", email: "rahul@gmail.com", status: "Joined" },
    { id: 2, name: "Amit Verma", email: "amit@gmail.com", status: "Pending" },
    { id: 3, name: "Neha Singh", email: "neha@gmail.com", status: "Joined" }
  ];

  return (
    <div style={styles.container}>
      <h2 style={styles.title}>Referral List</h2>

      <div style={styles.tableWrapper}>
        <table style={styles.table}>
          <thead>
            <tr>
              <th style={styles.th}>Name</th>
              <th style={styles.th}>Email</th>
              <th style={styles.th}>Status</th>
            </tr>
          </thead>

          <tbody>
            {referrals.map((ref, index) => (
              <tr
                key={ref.id}
                style={{
                  background: index % 2 === 0 ? "#eff2f3ff" : "#fff"
                }}
              >
                <td style={styles.td}>{ref.name}</td>
                <td style={styles.td}>{ref.email}</td>
                <td style={{ ...styles.td, ...statusBadge(ref.status) }}>
                  {ref.status}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}


const styles = {
  container: {
    padding: "40px",
    fontFamily: "Arial, sans-serif",
    background: "#2fa0d4ff",
    minHeight: "100vh"
  },
  title: {
    fontSize: "28px",
    marginBottom: "20px",
    color: "#333"
  },
  tableWrapper: {
    overflowX: "auto",
    borderRadius: "12px",
    boxShadow: "0 8px 20px rgba(0,0,0,0.08)",
    background: "#fff"
  },
  table: {
    width: "100%",
    borderCollapse: "collapse",
    minWidth: "600px"
  },
  th: {
    padding: "15px",
    borderBottom: "2px solid #e0e0e0",
    textAlign: "left",
    background: "#f0f0f0",
    fontWeight: "600",
    color: "#555"
  },
  td: {
    padding: "15px",
    borderBottom: "1px solid #eee",
    color: "#555"
  }
};

/* Status Badge Colors */
const statusBadge = (status) => {
  const base = {
    padding: "5px 12px",
    borderRadius: "12px",
    fontWeight: "600",
    display: "inline-block",
    textAlign: "center"
  };

  if (status === "Joined") {
    return { ...base, background: "#d4edda", color: "#155724" };
  } else if (status === "Pending") {
    return { ...base, background: "#fff3cd", color: "#856404" };
  } else {
    return base;
  }
};
