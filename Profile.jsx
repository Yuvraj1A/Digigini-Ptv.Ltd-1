import React, { useState, useRef, useEffect } from "react";
import InputBox from "../components/InputBox";
import Button from "../components/Button";

export default function Profile() {
  const [mobile, setMobile] = useState("");
  const [otp, setOtp] = useState("");
  const [step, setStep] = useState(1); 
  const [loading, setLoading] = useState(false);

  const otpInputRef = useRef(null);

  useEffect(() => {
    if (step === 2 && otpInputRef.current) {
      otpInputRef.current.focus();
    }
  }, [step]);


  const handleSendOtp = async () => {
    if (mobile.replace(/\D/g, "").length !== 10) {
      alert("Please enter a valid 10-digit mobile number");
      return;
    }

    setLoading(true);
    try {
      const res = await fetch(
        "https://partner.digigini.com/api/generate_partner_login_otp",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ mobile_no: mobile.replace(/\D/g, "") }),
        }
      );
      const data = await res.json();
      if (res.ok && data.status === true) {
        alert("OTP Sent Successfully");
        setStep(2);
      } else {
        alert(data.message || "Failed to send OTP");
      }
    } catch (err) {
      console.log(err);
      alert("Failed to send OTP");
    }
    setLoading(false);
  };


  const handleVerifyOtp = async () => {
    if (otp.trim().length !== 4) {
      alert("Enter valid 4-digit OTP");
      return;
    }

    setLoading(true);
    try {
      const res = await fetch("https://partner.digigini.com/api/partner_login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ mobile_no: mobile.replace(/\D/g, ""), otp: otp.trim() }),
      });
      const data = await res.json();
      if (res.ok && data.status === true) {
        alert("✅ OTP Verified! Login successful.");
        localStorage.setItem("authToken", data.token || "");
       
      } else {
        alert(data.message || "OTP verification failed");
      }
    } catch (err) {
      console.log(err);
      alert("Login failed");
    }
    setLoading(false);
  };

  return (
    <div style={{ maxWidth: "400px", margin: "50px auto", padding: "20px", background: "#f5f5f5", borderRadius: "10px", boxShadow: "0 4px 12px rgba(0,0,0,0.1)" }}>
      <h2 style={{ textAlign: "center", marginBottom: "20px" }}>Enter OTP</h2>

      <InputBox
        placeholder="Mobile Number"
        icon="📱"
        value={mobile}
        onChange={(e) => setMobile(e.target.value)}
        disabled={step === 2}
      />

      {step === 2 && (
        <InputBox
          placeholder="Enter OTP"
          icon="🔑"
          value={otp}
          onChange={(e) => setOtp(e.target.value)}
          ref={otpInputRef}
        />
      )}

      {step === 1 ? (
        <Button
          text={loading ? "Sending OTP..." : "Send OTP"}
          onClick={handleSendOtp}
          disabled={loading || mobile.replace(/\D/g, "").length !== 10}
        />
      ) : (
        <Button
          text={loading ? "Verifying..." : "Verify OTP"}
          onClick={handleVerifyOtp}
          disabled={loading || otp.trim().length !== 4}
        />
      )}
    </div>
  );
}
