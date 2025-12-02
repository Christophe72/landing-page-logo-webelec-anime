import React from "react";
import AnimatedBackground from "./components/AnimatedBackground";
import WebElecLogo from "./components/WebElecLogo";
import "./global.css";

export default function App() {
  // Thème fixé à "dark" pour la cohérence des couleurs du logo
  const theme = "dark";

  return (
    <div
      style={{
        minHeight: "100vh",
        position: "relative",
        overflow: "hidden"
      }}
    >
      <AnimatedBackground theme={theme} />

      <div
        style={{
          minHeight: "100vh",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          position: "relative",
          zIndex: 1
        }}
      >
        <WebElecLogo theme={theme} />
        <h1
          style={{
             marginTop: "20px",
              fontSize: "50px",
              fontWeight: "700",
              background: theme === "dark"
                ? "linear-gradient(90deg, #5BC0FF, #3BA4FF, #7ED6FF)"
                : "linear-gradient(90deg, #004E9A, #007BDC, #0099FF)",
              WebkitBackgroundClip: "text",
              color: "transparent",
              letterSpacing: "1.5px",
              textShadow: "0 0 8px rgba(0,0,0,0.25)",
              transition: "0.3s ease"
          }}
        >
          WebElec – Landing React
        </h1>
        <p
          style={{
            color: "#fff",
            fontSize: "20px",
            marginTop: "10px"
          }}
        >
          {/* Version canvas + logo animé */}
        </p>
      </div>
    </div>
  );
}