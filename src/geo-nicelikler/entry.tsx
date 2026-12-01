import React from "react";
import { Composition, registerRoot } from "remotion";
import { Main, mainDuration } from "./Main";
import { Kurz, kurzDuration } from "./Kurz";
import { Short } from "./Short";
import timings from "./timings.json";

const Root: React.FC = () => (
  <>
    <Composition
      id="GeoNicelikler"
      component={Main}
      width={960}
      height={540}
      fps={30}
      durationInFrames={mainDuration()}
    />
    <Composition
      id="GeoNiceliklerKurz"
      component={Kurz}
      width={960}
      height={540}
      fps={30}
      durationInFrames={kurzDuration()}
    />
    <Composition
      id="GeoNiceliklerShorts"
      component={Short}
      width={720}
      height={1280}
      fps={30}
      durationInFrames={timings.shorts[0].frames}
    />
  </>
);

registerRoot(Root);
