import React from "react";
import { Series, Audio, staticFile } from "remotion";
import { EcoScene1Macro } from "./EcoScene1Macro";
import { EcoScene2Roads } from "./EcoScene2Roads";
import { EcoScene3Amenities } from "./EcoScene3Amenities";
import { EcoScene4Masterplan } from "./EcoScene4Masterplan";
import { EcoScene5Products } from "./EcoScene5Products";
import { EcoScene6Outro } from "./EcoScene6Outro";

export const EcoPalaceVideo: React.FC = () => {
  return (
    <div
      style={{
        width: 720,
        height: 1280,
        backgroundColor: "#000000",
        fontFamily:
          "-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif",
      }}
    >
      {/* High-Fidelity Vieneu Audio Mixed with Clean BGM */}
      <Audio src={staticFile("assets/ecopalace_mixed_audio.mp3")} volume={1.0} />

      <Series>
        {/* Scene 1: Macro Satellite Map & BMT City Boundary (3.5s) */}
        <Series.Sequence durationInFrames={105}>
          <EcoScene1Macro />
        </Series.Sequence>

        {/* Scene 2: 3D Tilted Satellite Map & Major Arterials (4s) */}
        <Series.Sequence durationInFrames={120}>
          <EcoScene2Roads />
        </Series.Sequence>

        {/* Scene 3: 3D Radius Radar & Connecting Laser Beams (4.5s) */}
        <Series.Sequence durationInFrames={135}>
          <EcoScene3Amenities />
        </Series.Sequence>

        {/* Scene 4: Aerial Master Plan & 3D Holographic Footprint (4s) */}
        <Series.Sequence durationInFrames={120}>
          <EcoScene4Masterplan />
        </Series.Sequence>

        {/* Scene 5: 3D Render & Product Counter Animation (4s) */}
        <Series.Sequence durationInFrames={120}>
          <EcoScene5Products />
        </Series.Sequence>

        {/* Scene 6: Architectural Blueprint & Outro (3.5s) */}
        <Series.Sequence durationInFrames={105}>
          <EcoScene6Outro />
        </Series.Sequence>
      </Series>
    </div>
  );
};
