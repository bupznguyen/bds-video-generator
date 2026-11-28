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

export const EcoScene2Roads: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // 3D Camera Tilt
  const tiltX = interpolate(frame, [0, 130], [28, 22], { extrapolateRight: "clamp" });
  const zoom = interpolate(frame, [0, 130], [1.12, 1.25], { extrapolateRight: "clamp" });
  const panY = interpolate(frame, [0, 130], [10, -20], { extrapolateRight: "clamp" });

  // Road lines draw progress
  const roadProgress = interpolate(frame, [5, 55], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Energy comet pulse traveling along road (looping)
  const comet1 = (frame * 18) % 1200;
  const comet2 = ((frame + 40) * 16) % 1200;

  // Springs
  const badgeSpring = spring({ frame: frame - 28, fps, config: { damping: 11, mass: 0.7 } });
  const label1Spring = spring({ frame: frame - 20, fps, config: { damping: 12, mass: 0.6 } });
  const label2Spring = spring({ frame: frame - 32, fps, config: { damping: 12, mass: 0.6 } });
  const label3Spring = spring({ frame: frame - 44, fps, config: { damping: 12, mass: 0.6 } });

  // Road paths
  const maiHacDePath = "M 0 580 L 260 560 L 480 540 L 720 520";
  const giaiPhongPath = "M 220 250 L 310 650 L 420 1100";
  const leDuanPath = "M 480 300 L 530 680 L 620 1150";

  return (
    <div
      style={{
        position: "relative",
        width: 720,
        height: 1280,
        overflow: "hidden",
        backgroundColor: "#050608",
      }}
    >
      <TechHUD title="MẠNG LƯỚI GIAO THÔNG HUYẾT MẠCH" coords="12°40'48N 108°02'30E" elevation="520M" />

      {/* 3D Tilted Perspective Container */}
      <div
        style={{
          width: "100%",
          height: "100%",
          perspective: 1200,
        }}
      >
        <div
          style={{
            width: "100%",
            height: "100%",
            transform: `rotateX(${tiltX}deg) scale(${zoom}) translateY(${panY}px)`,
            transformOrigin: "48% 52%",
            filter: "brightness(0.9) contrast(1.18) saturate(1.1)",
          }}
        >
          <Img
            src={staticFile("assets/daklak_satellite_map.jpg")}
            style={{ width: "100%", height: "100%", objectFit: "cover" }}
          />

          {/* Laser Road Network SVG */}
          <svg
            style={{
              position: "absolute",
              inset: 0,
              width: 720,
              height: 1280,
              pointerEvents: "none",
            }}
          >
            <defs>
              <filter id="intenseGoldGlow" x="-50%" y="-50%" width="200%" height="200%">
                <feGaussianBlur in="SourceGraphic" stdDeviation="3" result="b1" />
                <feGaussianBlur in="SourceGraphic" stdDeviation="10" result="b2" />
                <feGaussianBlur in="SourceGraphic" stdDeviation="22" result="b3" />
                <feMerge>
                  <feMergeNode in="b3" />
                  <feMergeNode in="b2" />
                  <feMergeNode in="b1" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
            </defs>

            {/* Project Site 3D Footprint Outline */}
            <polygon
              points="300,500 480,490 510,570 330,580"
              fill="rgba(255, 215, 0, 0.25)"
              stroke="#ffd700"
              strokeWidth="4"
              filter="url(#intenseGoldGlow)"
            />

            {/* Mai Hắc Đế Road Base */}
            <path
              d={maiHacDePath}
              fill="none"
              stroke="#ffd700"
              strokeWidth="7"
              strokeLinecap="round"
              strokeDasharray="1200"
              strokeDashoffset={1200 * (1 - roadProgress)}
              filter="url(#intenseGoldGlow)"
            />
            {/* White Core */}
            <path
              d={maiHacDePath}
              fill="none"
              stroke="#ffffff"
              strokeWidth="2.8"
              strokeLinecap="round"
              strokeDasharray="1200"
              strokeDashoffset={1200 * (1 - roadProgress)}
            />
            {/* Comet Traveling Energy Dot */}
            <path
              d={maiHacDePath}
              fill="none"
              stroke="#ffffff"
              strokeWidth="7"
              strokeLinecap="round"
              strokeDasharray="30 1170"
              strokeDashoffset={-comet1}
              filter="url(#intenseGoldGlow)"
            />

            {/* Giải Phóng Road */}
            <path
              d={giaiPhongPath}
              fill="none"
              stroke="#ffd700"
              strokeWidth="5.5"
              strokeLinecap="round"
              strokeDasharray="1200"
              strokeDashoffset={1200 * (1 - roadProgress)}
              filter="url(#intenseGoldGlow)"
            />
            <path
              d={giaiPhongPath}
              fill="none"
              stroke="#ffffff"
              strokeWidth="2"
              strokeLinecap="round"
              strokeDasharray="1200"
              strokeDashoffset={1200 * (1 - roadProgress)}
            />
            <path
              d={giaiPhongPath}
              fill="none"
              stroke="#ffffff"
              strokeWidth="6"
              strokeLinecap="round"
              strokeDasharray="25 1175"
              strokeDashoffset={-comet2}
              filter="url(#intenseGoldGlow)"
            />

            {/* Lê Duẩn (QL14) */}
            <path
              d={leDuanPath}
              fill="none"
              stroke="#ffd700"
              strokeWidth="5.5"
              strokeLinecap="round"
              strokeDasharray="1200"
              strokeDashoffset={1200 * (1 - roadProgress)}
              filter="url(#intenseGoldGlow)"
            />
            <path
              d={leDuanPath}
              fill="none"
              stroke="#ffffff"
              strokeWidth="2"
              strokeLinecap="round"
              strokeDasharray="1200"
              strokeDashoffset={1200 * (1 - roadProgress)}
            />
          </svg>
        </div>
      </div>

      {/* Road Labels (Floating Glassmorphism Badges) */}
      <div
        style={{
          position: "absolute",
          top: 680,
          left: 50,
          opacity: label1Spring,
          transform: `scale(${label1Spring})`,
          background: "rgba(12, 16, 24, 0.94)",
          border: "1.5px solid #ffd700",
          borderRadius: 8,
          padding: "6px 14px",
          color: "#ffffff",
          fontSize: 15,
          fontWeight: 800,
          letterSpacing: "1px",
          boxShadow: "0 4px 20px rgba(0,0,0,0.8), 0 0 15px rgba(255, 215, 0, 0.5)",
          display: "flex",
          alignItems: "center",
          gap: 6,
        }}
      >
        <span style={{ color: "#ffd700" }}>✦</span> ĐƯỜNG MAI HẮC ĐẾ
      </div>

      <div
        style={{
          position: "absolute",
          top: 320,
          left: 160,
          opacity: label2Spring,
          transform: `scale(${label2Spring})`,
          background: "rgba(12, 16, 24, 0.94)",
          border: "1.5px solid #ffd700",
          borderRadius: 8,
          padding: "6px 14px",
          color: "#ffffff",
          fontSize: 14,
          fontWeight: 800,
          letterSpacing: "1px",
          boxShadow: "0 4px 20px rgba(0,0,0,0.8), 0 0 15px rgba(255, 215, 0, 0.5)",
        }}
      >
        ĐƯỜNG GIẢI PHÓNG
      </div>

      <div
        style={{
          position: "absolute",
          top: 350,
          right: 40,
          opacity: label3Spring,
          transform: `scale(${label3Spring})`,
          background: "rgba(12, 16, 24, 0.94)",
          border: "1.5px solid #ffd700",
          borderRadius: 8,
          padding: "6px 14px",
          color: "#ffffff",
          fontSize: 14,
          fontWeight: 800,
          letterSpacing: "1px",
          boxShadow: "0 4px 20px rgba(0,0,0,0.8), 0 0 15px rgba(255, 215, 0, 0.5)",
        }}
      >
        ĐƯỜNG LÊ DUẨN (QL14)
      </div>

      {/* Center 3D Project Badge */}
      <div
        style={{
          position: "absolute",
          top: 550,
          left: "50%",
          transform: `translate(-50%, -50%) scale(${badgeSpring})`,
          opacity: badgeSpring,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          zIndex: 30,
        }}
      >
        <div
          style={{
            background: "linear-gradient(135deg, rgba(16,20,30,0.96), rgba(32,26,14,0.96))",
            border: "2px solid #ffd700",
            borderRadius: 16,
            padding: "12px 26px",
            display: "flex",
            alignItems: "center",
            gap: 14,
            boxShadow: "0 12px 35px rgba(0,0,0,0.9), 0 0 30px rgba(255, 215, 0, 0.6)",
          }}
        >
          <div
            style={{
              width: 44,
              height: 44,
              borderRadius: "50%",
              background: "linear-gradient(135deg, #ffe066, #ffd700)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontWeight: 950,
              color: "#000",
              fontSize: 22,
              boxShadow: "0 0 15px #ffd700",
            }}
          >
            🏢
          </div>
          <div>
            <div
              style={{
                fontSize: 23,
                fontWeight: 950,
                color: "#ffffff",
                letterSpacing: "1.5px",
                ...textGlowStyle("#ffd700"),
              }}
            >
              ECOPALACE ĐẮK LẮK
            </div>
            <div
              style={{
                fontSize: 13,
                fontWeight: 800,
                color: "#ffd700",
                letterSpacing: "1.2px",
              }}
            >
              SỐ 02 MAI HẮC ĐẾ • P. BUÔN MA THUỘT
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
