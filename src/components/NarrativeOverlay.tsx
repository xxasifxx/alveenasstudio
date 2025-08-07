
import React from "react";

// Fades overlay in/out (no focus obstruction, always visible and readable)
const NarrativeOverlay = ({
  show,
  children,
}: {
  show: boolean;
  children: React.ReactNode;
}) => (
  <div
    className={`absolute bottom-0 left-0 w-full px-3 md:px-8 pb-3 md:pb-8 z-20 pointer-events-none
      transition-opacity duration-700
      ${show ? "opacity-100" : "opacity-0"}
    `}
    style={{
      background:
        "linear-gradient(0deg, rgba(22,22,22,0.70) 80%, rgba(22,22,22,0) 100%)",
      backdropFilter: "blur(6px)",
      borderBottomLeftRadius: "1.25rem",
      borderBottomRightRadius: "1.25rem",
      maxWidth: "100%",
      minHeight: "5rem",
    }}
  >
    <div
      className="max-w-2xl mx-auto"
      style={{
        color: "#fff",
        textShadow: "0 2px 12px rgba(34,34,44,0.55)",
      }}
    >
      {children}
    </div>
  </div>
);

export default NarrativeOverlay;
