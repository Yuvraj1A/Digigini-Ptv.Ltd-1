import React, { useState, useEffect, useRef, forwardRef, useContext } from "react";
import { useNavigate } from "react-router-dom";
import { AuthContext } from "../AuthContext"; 


const InputBox = forwardRef(
  ({ placeholder, icon, type = "text", value, onChange, disabled = false }, ref) => (
    <div style={{ position: "relative", marginBottom: "18px" }}>
      {icon && (
        <span
          style={{
            position: "absolute",
            left: "14px",
            top: "50%",
            transform: "translateY(-50%)",
            fontSize: "20px",
          }}
        >
          {icon}
        </span>
      )}

      <input
        ref={ref}
        type={type}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        disabled={disabled}
        style={{
          width: "100%",
          padding: icon ? "13px 15px 13px 45px" : "13px 15px",
          borderRadius: "10px",
          border: "1px solid rgba(255,255,255,0.4)",
          background: "rgba(255,255,255,0.3)",
          backdropFilter: "blur(8px)",
          fontSize: "16px",
          outline: "none",
          transition: "0.3s",
        }}
        onFocus={(e) => (e.target.style.boxShadow = "0 0 8px #2d88d6")}
        onBlur={(e) => (e.target.style.boxShadow = "none")}
      />
    </div>
  )
);


const Button = ({ text, onClick, disabled = false }) => (
  <button
    onClick={onClick}
    disabled={disabled}
    style={{
      width: "100%",
      padding: "12px 20px",
      borderRadius: "12px",
      border: "none",
      fontWeight: 700,
      fontSize: "16px",
      color: "#fff",
      cursor: disabled ? "not-allowed" : "pointer",
      background: disabled
        ? "linear-gradient(120deg,#9bb6ff,#7fa5ff)"
        : "linear-gradient(120deg,#367cff,#2dd6c5)",
      boxShadow: disabled ? "none" : "0 10px 20px rgba(0,0,0,.25)",
      transform: disabled ? "scale(1)" : "translateY(-1px)",
      transition: "0.25s ease",
    }}
    onMouseDown={(e) => (e.target.style.transform = "scale(.96)")}
    onMouseUp={(e) => (e.target.style.transform = "scale(1)")}
  >
    {text}
  </button>
);

export default function Login() {
  const navigate = useNavigate();
  const { login } = useContext(AuthContext); 

  const [step, setStep] = useState(1);
  const [mobile, setMobile] = useState("");
  const [otp, setOtp] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  const otpInputRef = useRef(null);

  useEffect(() => {
    if (step === 2 && otpInputRef.current) otpInputRef.current.focus();
  }, [step]);

 

const generateOtp = async () => {
    const cleanMobile = mobile.replace(/\D/g, "");
    if (cleanMobile.length !== 10) {
      alert("Enter a valid 10-digit mobile number");
      return;  
    }

    setLoading(true);
    try {
      const res = await fetch(
        "https://partner.digigini.com/api/generate_partner_login_otp",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ mobile_no: cleanMobile }),
        }
      );

      const data = await res.json();

      if (res.ok && String(data.status).toLowerCase() === "success") {
        setMessage("OTP sent successfully 🎯");
        setStep(2);
      } else {
        alert(data.message || "OTP send failed");
      }
    } catch {
      alert("OTP send failed");
    }
    setLoading(false);
  };

 const verifyOtp = async () => {
  if (otp.trim().length !== 4) {
    alert("Enter valid 4-digit OTP");
    return;
  }

  setLoading(true);

  try {
    const res = await fetch("https://partner.digigini.com/api/partner_login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        mobile_no: mobile.replace(/\D/g, ""),
        otp: otp.trim(),
      }),
    });

    const data = await res.json();
    console.log("LOGIN RESPONSE =", data);

    
    const token =
      data?.token ||
      data?.data?.token ||
      data?.partner_token ||
      data?.access_token ||
      data?.auth_token;

    if (!token) {
      alert("Login success but token missing from server");
      console.log("TOKEN NOT FOUND", data);
      return;
    }

   
    localStorage.setItem("authToken", token);

    
    login(token);

    
    navigate("/dashboard");
  } catch (err) {
    alert("Login failed");
    console.error(err);
  }

  setLoading(false);
};
  
 
  return (
    <div
      style={{
        minHeight: "100vh",
        padding: "40px 20px",
        background: "linear-gradient(135deg,#1b2b57,#0e162e,#1b2b57)",
        backgroundSize: "300% 300%",
        animation: "bgMove 6s infinite alternate",
      }}
    >
      <style>
        {`
        @keyframes bgMove {
          from { background-position: 0% 0%; }
          to { background-position: 100% 100%; }
        }
        @keyframes floatCard {
          0% { transform: translateY(0px) }
          50% { transform: translateY(-8px) }
          100% { transform: translateY(0px) }
        }
      `}
      </style>

      <div
        style={{
          maxWidth: "420px",
          margin: "30px auto",
          padding: "30px",
          borderRadius: "18px",
          background: "rgba(255,255,255,0.15)",
          backdropFilter: "blur(12px)",
          boxShadow: "0 25px 40px rgba(0,0,0,0.35)",
          animation: "floatCard 4s ease-in-out infinite",
        }}
      >
        <h2
          style={{
            textAlign: "center",
            marginBottom: "18px",
            color: "#fff",
            letterSpacing: "0.5px",
          }}
        >
          Partner Login
        </h2>

        <InputBox
          placeholder="Enter mobile number"
          icon="📱"
          value={mobile}
          onChange={(e) => setMobile(e.target.value)}
          disabled={step === 2}
        />

        {step === 2 && (
          <>
            <InputBox
              placeholder="Enter OTP"
              icon="🔑"
              value={otp}
              onChange={(e) => setOtp(e.target.value)}
              ref={otpInputRef}
            />
            <Button
              text={loading ? "Verifying..." : "Verify OTP & Login"}
              onClick={verifyOtp}
              disabled={loading || otp.trim().length !== 4}
            />
          </>
        )}

        {step === 1 && (
          <Button
            text={loading ? "Sending OTP..." : "Generate OTP"}
            onClick={generateOtp}
            disabled={loading || mobile.replace(/\D/g, "").length !== 10}
          />
        )}

        {message && (
          <div
            style={{
              marginTop: "12px",
              color: "#90ffae",
              textAlign: "center",
              fontWeight: 600,
            }}
          >
            {message}
          </div>
        )}

        <div style={{ textAlign: "center", marginTop: "20px", color: "#fff" }}>
          Don't have an account?{" "}
          <button
            style={{
              background: "linear-gradient(120deg,#ff7d7d,#ffb36b)",
              color: "#fff",
              padding: "7px 14px",
              borderRadius: "8px",
              border: "none",
              fontWeight: 700,
              cursor: "pointer",
              boxShadow: "0 10px 20px rgba(0,0,0,0.25)",
            }}
            onClick={() => navigate("/signup")}
          >
            Sign Up
          </button>
        </div>
      </div>
    </div>
  );
}