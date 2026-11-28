import React from "react";
import { Composition } from "remotion";
import { RealEstateVideo } from "./RealEstateVideo";
import { EcoPalaceVideo } from "./ecopalace/EcoPalaceVideo";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="EcoPalaceVideo"
        component={EcoPalaceVideo}
        durationInFrames={705}
        fps={30}
        width={720}
        height={1280}
      />
      <Composition
        id="RealEstateVideo"
        component={RealEstateVideo}
        durationInFrames={750}
        fps={30}
        width={720}
        height={1280}
      />
    </>
  );
};
