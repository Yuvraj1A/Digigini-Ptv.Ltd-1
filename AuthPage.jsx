import React, { useState, useRef, useEffect } from "react";
import InputBox from "../components/InputBox";
import Button from "../components/Button";
import { useNavigate } from "react-router-dom";

export default function AuthPage() {
  const navigate = useNavigate();

  const [mode, setMode] = useState("login"); 
  const [step, setStep] = useState(1);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [mobile, setMobile] = useState("");
  const [otp, setOtp] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  const otpInputRef = useRef(null);

  
  useEffect(() => {
    if (step === 2 && otpInputRef.current) {
      otpInputRef.current.focus();
    }
  }, [step]);

  const generateOtp = async () => {
    const cleanMobile = mobile.replace(/\D/g, "");
    if (!cleanMobile || cleanMobile.length !== 10) {
      alert("Enter valid 10 digit mobile number");
      return;
    }

    if (mode === "signup" && (!name || !email)) {
      alert("Name & Email required for signup");
      return;
    }

    setLoading(true);
    try {
      const url =
        mode === "signup"
          ? "https://partner.digigini.com/api/generate_otp"
          : "https://partner.digigini.com/api/generate_partner_login_otp";

      const body =
        mode === "signup"
          ? { name: name.trim(), email_id: email.trim(), mobile_no: cleanMobile }
          : { mobile_no: cleanMobile };

      const res = await fetch(url, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });

      const data = await res.json();

      if (res.ok && data.status === true) {
        setMessage("✅ OTP sent successfully!");
        setStep(2);
      } else {
        alert(data.message || "OTP send failed");
      }
    } catch (err) {
      alert("OTP send failed");
      console.log(err);
    }
    setLoading(false);
  };

  const verifyOtp = async () => {
    if (otp.trim().length !== 4) {
      alert("Enter valid 4 digit OTP");
      return;
    }

    setLoading(true);
    try {
      const url =
        mode === "signup"
          ? "https://partner.digigini.com/api/onboarding_request"
          : "https://partner.digigini.com/api/partner_login";

      const body =
        mode === "signup"
          ? {
              name: name.trim(),
              email_id: email.trim(),
              mobile_no: mobile.replace(/\D/g, ""),
              otp: otp.trim(),
            }
          : {
              mobile_no: mobile.replace(/\D/g, ""),
              otp: otp.trim(),
            };

      const res = await fetch(url, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });

      const data = await res.json();

      if (res.ok && data.status === true) {
        if (mode === "signup") {
          setMessage("✅ Signup successful! Redirecting to login...");
          setTimeout(() => {
            setMode("login");
            setStep(1);
            setName("");
            setEmail("");
            setMobile("");
            setOtp("");
            setMessage("");
          }, 1500);
        } else {
          setMessage("✅ Login successful! Redirecting...");
          localStorage.setItem("authToken", data.token || "");
          setTimeout(() => navigate("/dashboard"), 1500);
        }
      } else {
        alert(data.message || "OTP verification failed");
      }
    } catch (err) {
      alert(mode === "signup" ? "Signup failed" : "Login failed");
      console.log(err);
    }
    setLoading(false);
  };

  const switchMode = (newMode) => {
    setMode(newMode);
    setStep(1);
    setOtp("");
    setMessage("");
  };

  return (
    <div style={{ maxWidth: "400px", margin: "50px auto", padding: "20px", border: "1px solid #ddd", borderRadius: "10px", boxShadow: "0 0 10px rgba(0,0,0,0.1)" }}>
      {/* Toggle Buttons */}
      <div style={{ display: "flex", justifyContent: "center", marginBottom: "20px", gap: "10px" }}>
        <Button text="Login" onClick={() => switchMode("login")} style={{ width: "50%", backgroundColor: mode === "login" ? "#2d88d6" : "#9bb6ff" }} />
        <Button text="Signup" onClick={() => switchMode("signup")} style={{ width: "50%", backgroundColor: mode === "signup" ? "#2d88d6" : "#9bb6ff" }} />
      </div>

      <h2 style={{ textAlign: "center", marginBottom: "20px" }}>{mode === "login" ? "Partner Login" : "Partner Signup"}</h2>

      {mode === "signup" && (
        <>
          <InputBox placeholder="Enter your name" icon="📝" value={name} onChange={(e) => setName(e.target.value)} />
          <InputBox placeholder="Enter your email" icon="📧" value={email} onChange={(e) => setEmail(e.target.value)} />
        </>
      )}

      <InputBox placeholder="Enter mobile number" icon="📱" value={mobile} onChange={(e) => setMobile(e.target.value)} />
      {step === 2 && <InputBox placeholder="Enter OTP" icon="🔑" value={otp} onChange={(e) => setOtp(e.target.value)} ref={otpInputRef} />}

      {step === 1 ? (
        <Button text={loading ? "Sending OTP..." : "Generate OTP"} onClick={generateOtp} disabled={loading} />
      ) : (
        <Button text={loading ? "Verifying..." : mode === "signup" ? "Verify OTP & Signup" : "Verify OTP & Login"} onClick={verifyOtp} disabled={loading} />
      )}

      {message && <div style={{ marginTop: "15px", color: "green", textAlign: "center" }}>{message}</div>}
    </div>
  );
}
