import React, { useState } from "react";
import InputBox from "../components/InputBox";
import Button from "../components/Button";
import { useNavigate } from "react-router-dom";

export default function Signup() {
  const navigate = useNavigate();

  const [step, setStep] = useState(1);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [mobile, setMobile] = useState("");
  const [otp, setOtp] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  const generateOtp = async () => {
    if (!name || !email || !mobile) {
      alert("Name, Email & Mobile required");
      return;
    }

    const cleanMobile = mobile.replace(/\D/g, "");
    if (cleanMobile.length !== 10) {
      alert("Enter valid 10 digit mobile number");
      return;
    }

    setLoading(true);

    try {
      const res = await fetch("https://partner.digigini.com/api/generate_otp", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: name.trim(),
          email_id: email.trim(),
          mobile_no: cleanMobile,
        }),
      });

      const data = await res.json();

      if (res.ok && String(data.status).toLowerCase() === "success") {
        setMessage("OTP sent successfully 🎯");
        setStep(2);
      } else {
        alert(data.message || "OTP send failed");
      }
    } catch (err) {
      alert("OTP send failed");
    }

    setLoading(false);
  };

  const verifyOtpAndSignup = async () => {
    if (otp.length !== 4) {
      alert("Enter valid 4 digit OTP");
      return;
    }

    setLoading(true);

    try {
      const res = await fetch(
        "https://partner.digigini.com/api/onboarding_request",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            name: name.trim(),
            email_id: email.trim(),
            mobile_no: mobile.replace(/\D/g, ""),
            otp: otp.trim(),
          }),
        }
      );

      const data = await res.json();

      if (res.ok && data.status === true) {
        setMessage("🎉 Signup successful. Redirecting…");
        setTimeout(() => navigate("/Onboarding"), 1500);
      } else {
        alert(data.message || "OTP verification failed");
      }
    } catch (err) {
      alert("Signup failed");
    }

    setLoading(false);
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        padding: "40px 20px",
        background:
          "linear-gradient(135deg,#121c35,#0c1226,#121c35)",
        backgroundSize: "300% 300%",
        animation: "bgShift 6s infinite alternate",
      }}
    >
      <style>
        {`
        @keyframes bgShift {
          from { background-position: 0% 0%; }
          to { background-position: 100% 100%; }
        }

        @keyframes floatCard {
          0% { transform: translateY(0px) rotate(-0.3deg); }
          50% { transform: translateY(-10px) rotate(0.3deg); }
          100% { transform: translateY(0px) rotate(-0.3deg); }
        }
      `}
      </style>

      <div
        style={{
          maxWidth: "430px",
          margin: "25px auto",
          padding: "30px",
          borderRadius: "20px",
          background: "rgba(255,255,255,0.12)",
          backdropFilter: "blur(14px)",
          boxShadow: "0 30px 50px rgba(0,0,0,.35)",
          animation: "floatCard 4.2s ease-in-out infinite",
        }}
      >
        <h2
          style={{
            textAlign: "center",
            marginBottom: "18px",
            color: "#ffffff",
            letterSpacing: "0.8px",
          }}
        >
          Partner Signup
        </h2>

        <InputBox
          placeholder="Enter your name"
          icon="📝"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <InputBox
          placeholder="Enter your email"
          icon="📧"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <InputBox
          placeholder="Enter mobile number"
          icon="📱"
          value={mobile}
          onChange={(e) => setMobile(e.target.value)}
        />

        {step === 2 && (
          <InputBox
            placeholder="Enter OTP"
            icon="🔑"
            value={otp}
            onChange={(e) => setOtp(e.target.value)}
          />
        )}

        {step === 1 ? (
          <Button
            text={loading ? "Sending OTP..." : "Generate OTP"}
            onClick={generateOtp}
            disabled={loading}
          />
        ) : (
          <Button
            text={loading ? "Verifying..." : "Verify OTP & Signup"}
            onClick={verifyOtpAndSignup}
            disabled={loading}
          />
        )}

        {message && (
          <div
            style={{
              marginTop: "12px",
              color: "#9dffb0",
              fontWeight: 600,
              textAlign: "center",
            }}
          >
            {message}
          </div>
        )}

        <div style={{ textAlign: "center", marginTop: "18px", color: "#fff" }}>
          Already have an account?{" "}
          <button
            style={{
              background:
                "linear-gradient(120deg,#ff7d7d,#ffb36b)",
              border: "none",
              color: "#fff",
              padding: "7px 14px",
              borderRadius: "10px",
              fontWeight: 700,
              cursor: "pointer",
              boxShadow: "0 12px 20px rgba(0,0,0,.25)",
            }}
            onClick={() => navigate("/login")}
          >
            Login
          </button>
        </div>
      </div>
    </div>
  );
}
