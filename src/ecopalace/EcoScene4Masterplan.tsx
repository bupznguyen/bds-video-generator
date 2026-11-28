import React from "react";
import {
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
  Img,
  staticFile,
} from "remotion";
import { textGlowStyle } from "../components/NeonGlowStyles";
import { TechHUD } from "../components/TechHUD";

export const EcoScene4Masterplan: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Smooth cinematic slow zoom & slight vertical drift
  const zoom = interpolate(frame, [0, 120], [1.02, 1.12], { extrapolateRight: "clamp" });
  const panY = interpolate(frame, [0, 120], [0, -20], { extrapolateRight: "clamp" });

  // Spring animations for UI elements
  const badgeSpring = spring({ frame: frame - 10, fps, config: { damping: 12, mass: 0.6 } });
  const pin1Spring = spring({ frame: frame - 20, fps, config: { damping: 12, mass: 0.5 } });
  const pin2Spring = spring({ frame: frame - 32, fps, config: { damping: 12, mass: 0.5 } });

  // Laser scanner sweeping vertically across architecture
  const scanProgress = interpolate(frame, [15, 75], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const scanY = interpolate(scanProgress, [0, 1], [180, 780]);
  const scanOpacity = interpolate(frame, [15, 22, 68, 78], [0, 1, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <div
      style={{
        position: "relative",
        width: 720,
        height: 1280,
        overflow: "hidden",
        backgroundColor: "#000",
      }}
    >
      <TechHUD title="QUY HOẠCH KIẾN TRÚC & PHÁP LÝ DỰ ÁN" coords="12°40'55N 108°02'38E" />

      {/* Hero 3D Architectural Render */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          transform: `scale(${zoom}) translateY(${panY}px)`,
          transformOrigin: "50% 35%",
        }}
      >
        <Img
          src={staticFile("assets/ecopalace_render.png")}
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            filter: "contrast(1.08) saturate(1.1)",
          }}
        />
      </div>

      {/* Subtle Blueprint Grid Scan Overlay */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage:
            "linear-gradient(rgba(0, 240, 255, 0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(0, 240, 255, 0.04) 1px, transparent 1px)",
          backgroundSize: "40px 40px",
          pointerEvents: "none",
        }}
      />

      {/* Holographic Laser Scan Line */}
      {scanOpacity > 0 && (
        <div
          style={{
            position: "absolute",
            top: scanY,
            left: 0,
            right: 0,
            height: 3,
            background: "linear-gradient(90deg, transparent, #00f0ff 30%, #ffffff 50%, #00f0ff 70%, transparent)",
            boxShadow: "0 0 20px #00f0ff, 0 0 40px #00f0ff",
            opacity: scanOpacity,
            zIndex: 15,
            pointerEvents: "none",
          }}
        />
      )}

      {/* AR Building Pin 1: Left Building (Tòa CT1) */}
      <div
        style={{
          position: "absolute",
          top: 250,
          left: 120,
          opacity: pin1Spring,
          transform: `scale(${pin1Spring})`,
          zIndex: 25,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
        }}
      >
        <div
          style={{
            background: "rgba(10, 16, 26, 0.92)",
            border: "1.5px solid #00f0ff",
            borderRadius: 8,
            padding: "6px 14px",
            color: "#ffffff",
            fontSize: 13,
            fontWeight: 800,
            boxShadow: "0 4px 20px rgba(0,0,0,0.8), 0 0 15px rgba(0,240,255,0.4)",
            textAlign: "center",
            letterSpacing: "0.5px",
          }}
        >
          <div style={{ color: "#00f0ff", fontSize: 11, fontWeight: 700 }}>✦ TÒA CT1</div>
          <div style={{ color: "#ffffff", fontSize: 13, fontWeight: 900 }}>CAO 5 TẦNG</div>
        </div>
        {/* Leader Line down to roof */}
        <div
          style={{
            width: 2,
            height: 40,
            background: "linear-gradient(180deg, #00f0ff, transparent)",
          }}
        />
        <div
          style={{
            width: 10,
            height: 10,
            borderRadius: "50%",
            background: "#00f0ff",
            boxShadow: "0 0 12px #00f0ff",
          }}
        />
      </div>

      {/* AR Building Pin 2: Right Building (Tòa CT2) */}
      <div
        style={{
          position: "absolute",
          top: 190,
          right: 90,
          opacity: pin2Spring,
          transform: `scale(${pin2Spring})`,
          zIndex: 25,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
        }}
      >
        <div
          style={{
            background: "rgba(10, 16, 26, 0.92)",
            border: "1.5px solid #00f0ff",
            borderRadius: 8,
            padding: "6px 14px",
            color: "#ffffff",
            fontSize: 13,
            fontWeight: 800,
            boxShadow: "0 4px 20px rgba(0,0,0,0.8), 0 0 15px rgba(0,240,255,0.4)",
            textAlign: "center",
            letterSpacing: "0.5px",
          }}
        >
          <div style={{ color: "#00f0ff", fontSize: 11, fontWeight: 700 }}>✦ TÒA CT2</div>
          <div style={{ color: "#ffffff", fontSize: 13, fontWeight: 900 }}>CAO 5 TẦNG</div>
        </div>
        {/* Leader Line down to roof */}
        <div
          style={{
            width: 2,
            height: 40,
            background: "linear-gradient(180deg, #00f0ff, transparent)",
          }}
        />
        <div
          style={{
            width: 10,
            height: 10,
            borderRadius: "50%",
            background: "#00f0ff",
            boxShadow: "0 0 12px #00f0ff",
          }}
        />
      </div>

      {/* Floating Status Badge (Bottom) */}
      <div
        style={{
          position: "absolute",
          bottom: 170,
          left: 0,
          right: 0,
          textAlign: "center",
          opacity: badgeSpring,
          transform: `scale(${badgeSpring})`,
          zIndex: 30,
        }}
      >
        <div
          style={{
            display: "inline-block",
            background: "linear-gradient(135deg, rgba(14,18,28,0.96), rgba(30,16,16,0.96))",
            border: "2px solid #ffd700",
            borderRadius: 16,
            padding: "16px 28px",
            boxShadow: "0 12px 40px rgba(0,0,0,0.9), 0 0 25px rgba(255, 215, 0, 0.5)",
            maxWidth: 620,
          }}
        >
          <div
            style={{
              fontSize: 14,
              fontWeight: 900,
              color: "#ffd700",
              letterSpacing: "2px",
              textTransform: "uppercase",
              marginBottom: 4,
            }}
          >
            ✦ ĐỘNG THỔ: 31/12/2025 ✦
          </div>
          <div
            style={{
              fontSize: 25,
              fontWeight: 950,
              color: "#ffffff",
              letterSpacing: "1px",
              textTransform: "uppercase",
              ...textGlowStyle("#ffffff"),
            }}
          >
            2 TÒA NHÀ Ở XÃ HỘI ECOPALACE
          </div>
          <div
            style={{
              fontSize: 13,
              fontWeight: 800,
              color: "#00f0ff",
              marginTop: 6,
              letterSpacing: "1px",
            }}
          >
            PHÁP LÝ HOÀN CHỈNH • GPXD SỐ 610/GPXD
          </div>
        </div>
      </div>
    </div>
  );
};
