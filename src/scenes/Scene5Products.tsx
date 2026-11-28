import React from "react";
import {
  spring,
  useCurrentFrame,
  useVideoConfig,
  Img,
  staticFile,
} from "remotion";
import { textGlowStyle } from "../components/NeonGlowStyles";

export const Scene5Products: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Title spring
  const titleSpring = spring({
    frame: frame - 5,
    fps,
    config: { damping: 11, mass: 0.7 },
  });

  // Card sequential springs
  const card1Spring = spring({
    frame: frame - 18,
    fps,
    config: { damping: 12, mass: 0.7 },
  });
  const card2Spring = spring({
    frame: frame - 32,
    fps,
    config: { damping: 12, mass: 0.7 },
  });
  const card3Spring = spring({
    frame: frame - 46,
    fps,
    config: { damping: 12, mass: 0.7 },
  });

  return (
    <div
      style={{
        position: "relative",
        width: 720,
        height: 1280,
        overflow: "hidden",
        backgroundColor: "#090a0f",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "flex-start",
        paddingTop: 110,
        backgroundImage:
          "radial-gradient(circle at 50% 30%, rgba(255, 215, 0, 0.08) 0%, transparent 60%), linear-gradient(rgba(255,255,255,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.03) 1px, transparent 1px)",
        backgroundSize: "100% 100%, 40px 40px, 40px 40px",
      }}
    >
      {/* Title */}
      <div
        style={{
          opacity: titleSpring,
          transform: `scale(${titleSpring})`,
          textAlign: "center",
          marginBottom: 40,
        }}
      >
        <div
          style={{
            fontSize: 48,
            fontWeight: 950,
            color: "#ffd700",
            fontStyle: "italic",
            letterSpacing: "2px",
            textTransform: "uppercase",
            ...textGlowStyle("#eab308"),
          }}
        >
          232 SẢN PHẨM
        </div>
      </div>

      {/* Cards Container */}
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          gap: 22,
          width: 580,
        }}
      >
        {/* Card 1: 134 LIỀN KỀ */}
        <div
          style={{
            opacity: card1Spring,
            transform: `translateY(${(1 - card1Spring) * 60}px) scale(${card1Spring})`,
            position: "relative",
            width: "100%",
            height: 190,
            borderRadius: 14,
            overflow: "hidden",
            border: "2px solid rgba(255, 215, 0, 0.7)",
            boxShadow: "0 10px 25px rgba(0,0,0,0.8), 0 0 15px rgba(255, 215, 0, 0.3)",
          }}
        >
          <Img
            src={staticFile("assets/frame_011.jpg")}
            style={{ width: "100%", height: "100%", objectFit: "cover" }}
          />
          {/* Badge */}
          <div
            style={{
              position: "absolute",
              bottom: 12,
              left: 14,
              background: "rgba(10, 12, 16, 0.92)",
              border: "1.5px solid #ffd700",
              color: "#ffd700",
              fontWeight: 900,
              fontSize: 18,
              padding: "4px 14px",
              borderRadius: 6,
              letterSpacing: "1px",
              boxShadow: "0 0 10px rgba(255, 215, 0, 0.4)",
            }}
          >
            134 LIỀN KỀ
          </div>
        </div>

        {/* Card 2: 54 SHOPHOUSE */}
        <div
          style={{
            opacity: card2Spring,
            transform: `translateY(${(1 - card2Spring) * 60}px) scale(${card2Spring})`,
            position: "relative",
            width: "100%",
            height: 190,
            borderRadius: 14,
            overflow: "hidden",
            border: "2px solid rgba(255, 215, 0, 0.7)",
            boxShadow: "0 10px 25px rgba(0,0,0,0.8), 0 0 15px rgba(255, 215, 0, 0.3)",
          }}
        >
          <Img
            src={staticFile("assets/frame_009.jpg")}
            style={{ width: "100%", height: "100%", objectFit: "cover" }}
          />
          {/* Badge */}
          <div
            style={{
              position: "absolute",
              bottom: 12,
              left: 14,
              background: "rgba(10, 12, 16, 0.92)",
              border: "1.5px solid #ffd700",
              color: "#ffd700",
              fontWeight: 900,
              fontSize: 18,
              padding: "4px 14px",
              borderRadius: 6,
              letterSpacing: "1px",
              boxShadow: "0 0 10px rgba(255, 215, 0, 0.4)",
            }}
          >
            54 SHOPHOUSE 7,5×20M
          </div>
        </div>

        {/* Card 3: 44 BIỆT THỰ */}
        <div
          style={{
            opacity: card3Spring,
            transform: `translateY(${(1 - card3Spring) * 60}px) scale(${card3Spring})`,
            position: "relative",
            width: "100%",
            height: 190,
            borderRadius: 14,
            overflow: "hidden",
            border: "2px solid rgba(255, 215, 0, 0.7)",
            boxShadow: "0 10px 25px rgba(0,0,0,0.8), 0 0 15px rgba(255, 215, 0, 0.3)",
          }}
        >
          <Img
            src={staticFile("assets/frame_008.jpg")}
            style={{ width: "100%", height: "100%", objectFit: "cover" }}
          />
          {/* Badge */}
          <div
            style={{
              position: "absolute",
              bottom: 12,
              left: 14,
              background: "rgba(10, 12, 16, 0.92)",
              border: "1.5px solid #ffd700",
              color: "#ffd700",
              fontWeight: 900,
              fontSize: 18,
              padding: "4px 14px",
              borderRadius: 6,
              letterSpacing: "1px",
              boxShadow: "0 0 10px rgba(255, 215, 0, 0.4)",
            }}
          >
            44 BIỆT THỰ
          </div>
        </div>
      </div>
    </div>
  );
};
