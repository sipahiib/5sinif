import React from 'react';
import {Composition} from 'remotion';
import {ZitAnlam, RemotionVideoConfig} from './index';
import {SomutSoyut, SomutSoyutConfig} from './somut-soyut/SomutSoyut';
import {LessonVideo} from './LessonVideo';
import {getLesson, getLessonDurationInFrames} from './lesson-manifest';
import {Nokta, NoktaConfig} from './nokta/Nokta';
import {DogruParcasi, DogruParcasiConfig} from './dogruparcasi/DogruParcasi';
import {Kurz as MezopotamyaKurz, kurzDuration as mezopotamyaKurzDuration, Main as Mezopotamya, mainDuration as mezopotamyaDuration, Short as MezopotamyaShort} from './mezopotamya/Video';
import mezopotamyaTimings from './mezopotamya/timings.json';
import {Main as GeoNicelikler, mainDuration as geoNiceliklerDuration} from './geo-nicelikler/Main';
import {Kurz as GeoNiceliklerKurz, kurzDuration as geoNiceliklerKurzDuration} from './geo-nicelikler/Kurz';
import {Short as GeoNiceliklerShort} from './geo-nicelikler/Short';
import geoNiceliklerTimings from './geo-nicelikler/timings.json';
import {Main as Anadolu, mainDuration as anadoluDuration} from './anadolu/Main';
import {Kurz as AnadoluKurz, kurzDuration as anadoluKurzDuration} from './anadolu/Kurz';
import {Short1 as AnadoluShort1, Short2 as AnadoluShort2} from './anadolu/Short';
import anadoluTimings from './anadolu/timings.json';

const genericLesson = getLesson('ay');

export const Root = () => (
  <>
    <Composition
      id={RemotionVideoConfig.id}
      component={ZitAnlam}
      durationInFrames={RemotionVideoConfig.durationInFrames}
      fps={RemotionVideoConfig.fps}
      width={RemotionVideoConfig.width}
      height={RemotionVideoConfig.height}
    />
    <Composition
      id={SomutSoyutConfig.id}
      component={SomutSoyut}
      durationInFrames={SomutSoyutConfig.durationInFrames}
      fps={SomutSoyutConfig.fps}
      width={SomutSoyutConfig.width}
      height={SomutSoyutConfig.height}
    />
    <Composition
      id="Lesson"
      component={LessonVideo}
      durationInFrames={getLessonDurationInFrames(genericLesson, 30)}
      fps={30}
      width={960}
      height={540}
      defaultProps={{lesson: genericLesson}}
    />
    <Composition
      id={NoktaConfig.id}
      component={Nokta}
      durationInFrames={NoktaConfig.durationInFrames}
      fps={NoktaConfig.fps}
      width={NoktaConfig.width}
      height={NoktaConfig.height}
    />
    <Composition
      id={DogruParcasiConfig.id}
      component={DogruParcasi}
      durationInFrames={DogruParcasiConfig.durationInFrames}
      fps={DogruParcasiConfig.fps}
      width={DogruParcasiConfig.width}
      height={DogruParcasiConfig.height}
    />
    <Composition id="Mezopotamya" component={Mezopotamya} durationInFrames={mezopotamyaDuration()} fps={30} width={960} height={540}/>
    <Composition id="MezopotamyaKurz" component={MezopotamyaKurz} durationInFrames={mezopotamyaKurzDuration()} fps={30} width={960} height={540}/>
    <Composition id="MezopotamyaShorts" component={MezopotamyaShort} durationInFrames={mezopotamyaTimings.shorts[0].frames} fps={30} width={1080} height={1920}/>
    <Composition id="GeoNicelikler" component={GeoNicelikler} durationInFrames={geoNiceliklerDuration()} fps={30} width={960} height={540}/>
    <Composition id="GeoNiceliklerKurz" component={GeoNiceliklerKurz} durationInFrames={geoNiceliklerKurzDuration()} fps={30} width={960} height={540}/>
    <Composition id="GeoNiceliklerShorts" component={GeoNiceliklerShort} durationInFrames={geoNiceliklerTimings.shorts[0].frames} fps={30} width={720} height={1280}/>
    <Composition id="Anadolu" component={Anadolu} durationInFrames={anadoluDuration()} fps={30} width={960} height={540}/>
    <Composition id="AnadoluKurz" component={AnadoluKurz} durationInFrames={anadoluKurzDuration()} fps={30} width={960} height={540}/>
    <Composition id="AnadoluShorts1" component={AnadoluShort1} durationInFrames={anadoluTimings.shorts[0].frames} fps={30} width={720} height={1280}/>
    <Composition id="AnadoluShorts2" component={AnadoluShort2} durationInFrames={anadoluTimings.shorts[1].frames} fps={30} width={720} height={1280}/>
  </>
);
