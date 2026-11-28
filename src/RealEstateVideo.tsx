import React from "react";
import { Series, Audio, staticFile } from "remotion";
import { Scene1MacroMap } from "./scenes/Scene1MacroMap";
import { Scene2RoadNetwork } from "./scenes/Scene2RoadNetwork";
import { Scene3Amenities } from "./scenes/Scene3Amenities";
import { Scene4DroneAR } from "./scenes/Scene4DroneAR";
import { Scene5Products } from "./scenes/Scene5Products";
import { Scene6Outro } from "./scenes/Scene6Outro";

export const RealEstateVideo: React.FC = () => {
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
      {/* Background Audio / Sound FX */}
      <Audio src={staticFile("assets/original_audio.mp3")} volume={0.9} />

      {/* Sequential Scenes */}
      <Series>
        {/* Scene 1: Macro Satellite Overview & City Boundary (3 seconds) */}
        <Series.Sequence durationInFrames={90}>
          <Scene1MacroMap />
        </Series.Sequence>

        {/* Scene 2: Road Network & Street Badges (4 seconds) */}
        <Series.Sequence durationInFrames={120}>
          <Scene2RoadNetwork />
        </Series.Sequence>

        {/* Scene 3: Radius Radar & Connecting Laser Beams (5 seconds) */}
        <Series.Sequence durationInFrames={150}>
          <Scene3Amenities />
        </Series.Sequence>

        {/* Scene 4: Drone Real Footage & Construction Badge (4 seconds) */}
        <Series.Sequence durationInFrames={120}>
          <Scene4DroneAR />
        </Series.Sequence>

        {/* Scene 5: 3-Stacked Product Cards (5 seconds) */}
        <Series.Sequence durationInFrames={150}>
          <Scene5Products />
        </Series.Sequence>

        {/* Scene 6: Architectural Wireframe & Outro Logo (4 seconds) */}
        <Series.Sequence durationInFrames={120}>
          <Scene6Outro />
        </Series.Sequence>
      </Series>
    </div>
  );
};
