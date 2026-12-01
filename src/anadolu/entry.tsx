import React from "react";
import { Composition, registerRoot } from "remotion";
import { Main, mainDuration } from "./Main";
import { Kurz, kurzDuration } from "./Kurz";
import { Short1, Short2 } from "./Short";
import timings from "./timings.json";

const Root: React.FC = () => (
  <>
    <Composition
      id="Anadolu"
      component={Main}
      width={960}
      height={540}
      fps={30}
      durationInFrames={mainDuration()}
    />
    <Composition
      id="AnadoluKurz"
      component={Kurz}
      width={960}
      height={540}
      fps={30}
      durationInFrames={kurzDuration()}
    />
    <Composition
      id="AnadoluShorts1"
      component={Short1}
      width={720}
      height={1280}
      fps={30}
      durationInFrames={timings.shorts[0].frames}
    />
    <Composition
      id="AnadoluShorts2"
      component={Short2}
      width={720}
      height={1280}
      fps={30}
      durationInFrames={timings.shorts[1].frames}
    />
  </>
);

registerRoot(Root);
