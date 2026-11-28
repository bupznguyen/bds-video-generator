import React from "react";
import { interpolate, useCurrentFrame } from "remotion";

export const TechHUD: React.FC<{
  title?: string;
  coords?: string;
  elevation?: string;
  showScanner?: boolean;
}> = ({
  title = "GIS SATELLITE RECONNAISSANCE",
  coords = "12°41'02\"N 108°02'17\"E",
  elevation = "536M",
  showScanner = true,
}) => {
  const frame = useCurrentFrame();

  // Rotating compass angle
  const compassAngle = (frame * 1.5) % 360;

  // Scanner vertical line
  const scanY = interpolate(frame % 75, [0, 75], [0, 1280]);

  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        pointerEvents: "none",
        zIndex: 20,
      }}
    >
      {/* Top Header HUD Bar */}
      <div
        style={{
          position: "absolute",
          top: 30,
          left: 30,
          right: 30,
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          color: "rgba(0, 240, 255, 0.8)",
          fontFamily: "monospace",
          fontSize: 12,
          letterSpacing: "1.5px",
          borderBottom: "1px solid rgba(0, 240, 255, 0.25)",
          paddingBottom: 8,
          textShadow: "0 0 8px rgba(0, 240, 255, 0.6)",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <div
            style={{
              width: 8,
              height: 8,
              borderRadius: "50%",
              backgroundColor: "#00f0ff",
              boxShadow: "0 0 10px #00f0ff",
            }}
          />
          <span>{title}</span>
        </div>
        <div>
          <span>GPS: {coords}</span>
        </div>
        <div>
          <span>ALT: {elevation}</span>
        </div>
      </div>

      {/* Rotating Mini Compass in top-right */}
      <div
        style={{
          position: "absolute",
          top: 70,
          right: 30,
          width: 44,
          height: 44,
          borderRadius: "50%",
          border: "1.5px dashed rgba(0, 240, 255, 0.4)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <div
          style={{
            transform: `rotate(${compassAngle}deg)`,
            width: 32,
            height: 2,
            backgroundColor: "#00f0ff",
            boxShadow: "0 0 6px #00f0ff",
          }}
        />
        <span
          style={{
            position: "absolute",
            top: 2,
            fontSize: 8,
            color: "#00f0ff",
            fontFamily: "monospace",
            fontWeight: 900,
          }}
        >
          N
        </span>
      </div>

      {/* 4 Corner Targeting Brackets */}
      {/* Top Left */}
      <div
        style={{
          position: "absolute",
          top: 25,
          left: 25,
          width: 25,
          height: 25,
          borderTop: "2px solid #00f0ff",
          borderLeft: "2px solid #00f0ff",
          filter: "drop-shadow(0 0 6px #00f0ff)",
        }}
      />
      {/* Top Right */}
      <div
        style={{
          position: "absolute",
          top: 25,
          right: 25,
          width: 25,
          height: 25,
          borderTop: "2px solid #00f0ff",
          borderRight: "2px solid #00f0ff",
          filter: "drop-shadow(0 0 6px #00f0ff)",
        }}
      />
      {/* Bottom Left */}
      <div
        style={{
          position: "absolute",
          bottom: 25,
          left: 25,
          width: 25,
          height: 25,
          borderBottom: "2px solid #00f0ff",
          borderLeft: "2px solid #00f0ff",
          filter: "drop-shadow(0 0 6px #00f0ff)",
        }}
      />
      {/* Bottom Right */}
      <div
        style={{
          position: "absolute",
          bottom: 25,
          right: 25,
          width: 25,
          height: 25,
          borderBottom: "2px solid #00f0ff",
          borderRight: "2px solid #00f0ff",
          filter: "drop-shadow(0 0 6px #00f0ff)",
        }}
      />

      {/* Laser Scanning Line */}
      {showScanner && (
        <div
          style={{
            position: "absolute",
            left: 0,
            right: 0,
            top: scanY,
            height: 2,
            background:
              "linear-gradient(90deg, transparent, rgba(0,240,255,0.8) 50%, transparent)",
            boxShadow: "0 0 15px rgba(0, 240, 255, 0.9)",
          }}
        />
      )}
    </div>
  );
};
