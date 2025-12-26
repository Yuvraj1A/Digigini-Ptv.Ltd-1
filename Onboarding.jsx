import { useNavigate } from "react-router-dom";

export default function Onboarding() {
  const navigate = useNavigate();

  return (
    <div style={container}>
      <div style={card}>

        <img
          src="/logo.png"
          alt="Company Logo"
          style={{
            width: "120px",
            display: "block",
            margin: "0 auto 15px"
          }}
        />

        <h2 style={heading}>Partner Request Submitted 🎯</h2>

        <p style={subText}>
          Thank you for joining <b>DigiGini Partner Program</b>
        </p>

        <div style={statusBox}>
          ⏳ <b>Status:</b> Under Verification
        </div>

        <p style={infoText}>
          Our team is reviewing your application.<br />
          Your account will be approved within <b>24 hours</b>.
        </p>

        <div style={noteBox}>
          📩 Approval update will be sent to your registered
          <br />
          <b>Mobile Number & Email</b>
        </div>

        <button
          style={primaryBtn}
          onClick={() => navigate("/login")}
        >
          Go to Login Page
        </button>

        <button
          style={secondaryBtn}
          onClick={() => navigate("/")}
        >
          Back to Home
        </button>

      </div>
    </div>
  );
}




const container = {
  minHeight: "100vh",
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  background: "linear-gradient(135deg, #2196F3, #21CBF3)",
  padding: "20px"
};

const card = {
  width: "100%",
  maxWidth: "600px",
  background: "#fff",
  padding: "35px",
  borderRadius: "18px",
  boxShadow: "0 15px 35px rgba(0,0,0,0.2)"
};

const heading = {
  textAlign: "center",
  marginBottom: "5px",
  color: "#222"
};

const subText = {
  textAlign: "center",
  marginBottom: "18px",
  color: "#666"
};

const statusBox = {
  padding: "14px",
  borderRadius: "12px",
  background: "#E3F2FD",
  border: "1px solid #90CAF9",
  textAlign: "center",
  fontWeight: 600,
  marginBottom: "12px"
};

const infoText = {
  textAlign: "center",
  color: "#444",
  marginBottom: "14px",
  lineHeight: "22px"
};

const noteBox = {
  padding: "12px",
  borderRadius: "12px",
  background: "#FFF3CD",
  border: "1px solid #FFECB5",
  color: "#6A4E00",
  textAlign: "center",
  marginBottom: "18px"
};

const primaryBtn = {
  width: "100%",
  padding: "14px",
  borderRadius: "10px",
  background: "#2196F3",
  color: "#fff",
  border: "none",
  fontSize: "16px",
  fontWeight: "bold",
  cursor: "pointer"
};

const secondaryBtn = {
  width: "100%",
  padding: "12px",
  marginTop: "10px",
  borderRadius: "10px",
  background: "transparent",
  color: "#2196F3",
  border: "2px solid #2196F3",
  fontSize: "15px",
  cursor: "pointer"
};
