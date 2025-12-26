import React, { forwardRef } from "react";

const InputBox = forwardRef(({ placeholder, icon, type = "text", value, onChange, disabled = false }, ref) => {
  return (
    <div style={{ position: "relative", marginBottom: "15px" }}>
      {icon && (
        <span style={{ position: "absolute", left: "12px", top: "50%", transform: "translateY(-50%)", fontSize: "18px" }}>
          {icon}
        </span>
      )}
      <input
        ref={ref}  // forward the ref
        type={type}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        disabled={disabled}
        style={{
          width: "100%",
          padding: icon ? "12px 15px 12px 40px" : "12px 15px",
          borderRadius: "8px",
          border: "1px solid #ccc",
          fontSize: "16px",
          outline: "none",
          transition: "border-color 0.2s",
        }}
        onFocus={(e) => (e.target.style.borderColor = "#e3e8ecff")}
        onBlur={(e) => (e.target.style.borderColor = "#ccc")}
      />
    </div>
  );
});

export default InputBox;
