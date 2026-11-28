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

export const EcoScene5Products: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Title spring
  const titleSpring = spring({ frame: frame - 5, fps, config: { damping: 11, mass: 0.7 } });

  // Number counting from 0 to 158
  const countProgress = interpolate(frame, [10, 50], [0, 158], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const displayCount = Math.floor(countProgress);

  // Card springs
  const card1Spring = spring({ frame: frame - 15, fps, config: { damping: 12, mass: 0.7 } });
  const card2Spring = spring({ frame: frame - 28, fps, config: { damping: 12, mass: 0.7 } });
  const card3Spring = spring({ frame: frame - 40, fps, config: { damping: 12, mass: 0.7 } });

  // Sheen light sweep (0% -> 100%)
  const sheenPos = (frame * 15) % 800;

  return (
    <div
      style={{
        position: "relative",
        width: 720,
        height: 1280,
        overflow: "hidden",
        backgroundColor: "#07080c",
      }}
    >
      <TechHUD title="CƠ CẤU SẢN PHẨM & QUY MÔ DỰ ÁN" coords="12°40'55N 108°02'38E" showScanner={false} />

      {/* Background 3D Render */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          filter: "brightness(0.5) blur(1.5px)",
          transform: "scale(1.12)",
        }}
      >
        <Img
          src={staticFile("assets/ecopalace_render.png")}
          style={{ width: "100%", height: "100%", objectFit: "cover" }}
        />
      </div>

      {/* Futuristic Mesh Gradient Overlay */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "linear-gradient(180deg, rgba(7,8,12,0.85) 0%, rgba(7,8,12,0.3) 45%, rgba(7,8,12,0.92) 100%)",
        }}
      />

      {/* Main Container */}
      <div
        style={{
          position: "relative",
          zIndex: 10,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          paddingTop: 110,
        }}
      >
        {/* Title & Counter */}
        <div
          style={{
            opacity: titleSpring,
            transform: `scale(${titleSpring})`,
            textAlign: "center",
            marginBottom: 35,
          }}
        >
          <div
            style={{
              fontSize: 16,
              letterSpacing: "5px",
              color: "#a1a1aa",
              fontWeight: 800,
              textTransform: "uppercase",
              marginBottom: 6,
            }}
          >
            QUY MÔ DỰ ÁN
          </div>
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
            {displayCount} CĂN HỘ NOXH
          </div>
        </div>

        {/* 3 Floating 3D Cards */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: 22,
            width: 610,
            perspective: 1000,
          }}
        >
          {/* Card 1: 2 TÒA CAO 5 TẦNG */}
          <div
            style={{
              opacity: card1Spring,
              transform: `translateY(${(1 - card1Spring) * 60}px) scale(${card1Spring})`,
              background: "linear-gradient(135deg, rgba(16, 22, 34, 0.94), rgba(22, 18, 12, 0.94))",
              border: "2px solid #ffd700",
              borderRadius: 16,
              padding: "20px 24px",
              display: "flex",
              alignItems: "center",
              gap: 18,
              boxShadow: "0 12px 35px rgba(0,0,0,0.85), 0 0 20px rgba(255, 215, 0, 0.35)",
              position: "relative",
              overflow: "hidden",
            }}
          >
            <div style={{ fontSize: 40, filter: "drop-shadow(0 0 8px rgba(255,215,0,0.6))" }}>🏢</div>
            <div>
              <div style={{ color: "#ffd700", fontWeight: 950, fontSize: 21, letterSpacing: "1px" }}>
                2 TÒA CAO 5 TẦNG
              </div>
              <div style={{ color: "#e4e4e7", fontSize: 14, marginTop: 4, lineHeight: "1.4" }}>
                Mật độ xây dựng chuẩn mực, không gian thoáng đãng ngập tràn ánh sáng.
              </div>
            </div>
          </div>

          {/* Card 2: TIỆN ÍCH ĐẠI ĐÔ THỊ */}
          <div
            style={{
              opacity: card2Spring,
              transform: `translateY(${(1 - card2Spring) * 60}px) scale(${card2Spring})`,
              background: "linear-gradient(135deg, rgba(16, 22, 34, 0.94), rgba(22, 18, 12, 0.94))",
              border: "2px solid #ffd700",
              borderRadius: 16,
              padding: "20px 24px",
              display: "flex",
              alignItems: "center",
              gap: 18,
              boxShadow: "0 12px 35px rgba(0,0,0,0.85), 0 0 20px rgba(255, 215, 0, 0.35)",
              position: "relative",
              overflow: "hidden",
            }}
          >
            <div style={{ fontSize: 40, filter: "drop-shadow(0 0 8px rgba(0,240,255,0.6))" }}>🌳</div>
            <div>
              <div style={{ color: "#ffd700", fontWeight: 950, fontSize: 21, letterSpacing: "1px" }}>
                TIỆN ÍCH ĐẠI ĐÔ THỊ
              </div>
              <div style={{ color: "#e4e4e7", fontSize: 14, marginTop: 4, lineHeight: "1.4" }}>
                Hưởng trọn công viên cây xanh, hồ cảnh quan & TTTM đẳng cấp EcoPalace.
              </div>
            </div>
          </div>

          {/* Card 3: CHỦ ĐẦU TƯ ECOPARK */}
          <div
            style={{
              opacity: card3Spring,
              transform: `translateY(${(1 - card3Spring) * 60}px) scale(${card3Spring})`,
              background: "linear-gradient(135deg, rgba(16, 22, 34, 0.94), rgba(22, 18, 12, 0.94))",
              border: "2px solid #ffd700",
              borderRadius: 16,
              padding: "20px 24px",
              display: "flex",
              alignItems: "center",
              gap: 18,
              boxShadow: "0 12px 35px rgba(0,0,0,0.85), 0 0 20px rgba(255, 215, 0, 0.35)",
              position: "relative",
              overflow: "hidden",
            }}
          >
            <div style={{ fontSize: 40, filter: "drop-shadow(0 0 8px rgba(255,215,0,0.6))" }}>🏆</div>
            <div>
              <div style={{ color: "#ffd700", fontWeight: 950, fontSize: 21, letterSpacing: "1px" }}>
                CHỦ ĐẦU TƯ ECOPARK
              </div>
              <div style={{ color: "#e4e4e7", fontSize: 14, marginTop: 4, lineHeight: "1.4" }}>
                Công ty CP Đầu tư Ecopark Hải Dương phát triển uy tín & tiềm lực.
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
