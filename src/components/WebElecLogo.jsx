import React from "react";

export default function WebElecLogo({ theme }) {
  const stroke = theme === "dark" ? "#3BA4FF" : "#0055AA";
  const glow = theme === "dark" ? "rgba(59,164,255,0.2)" : "rgba(0,104,201,0.2)";

  return (
    <div style={{ position: "relative", width: "130px", height: "130px" }}>
      <svg viewBox="0 0 200 200" fill="none" strokeWidth="8"
        style={{ width: "100%", height: "100%" }}>
        <circle
          cx="100"
          cy="100"
          r="80"
          className="animate-glow"
          stroke={stroke}
        />
        <path
          d="M110 40 L70 110 H110 L90 160"
          className="animate-electric"
          stroke={stroke}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>

      <div style={{
        position: "absolute",
        inset: 0,
        borderRadius: "50%",
        filter: "blur(25px)",
        background: glow
      }}></div>
    </div>
  );
}