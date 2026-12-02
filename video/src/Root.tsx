import React from 'react';
import {Composition} from 'remotion';
import {Kompyuter, TOTAL} from './Kompyuter';
import {Smartfon, SMARTFON_TOTAL} from './Smartfon';
import {Mikrochip, MIKROCHIP_TOTAL} from './Mikrochip';
import {Avtomobil, AVTOMOBIL_TOTAL} from './Avtomobil';
import {Batareyalar, BATAREYALAR_TOTAL} from './Batareyalar';
import {Aes, AES_TOTAL} from './Aes';
import {Yadro, YADRO_TOTAL} from './Yadro';
import {QuyoshShamol, QUYOSH_TOTAL} from './QuyoshShamol';
import {Samolyot, SAMOLYOT_TOTAL} from './Samolyot';
import {Raketa, RAKETA_TOTAL} from './Raketa';
import {Gps, GPS_TOTAL} from './Gps';
import {Internet, INTERNET_TOTAL} from './Internet';
import {Bankomat, BANKOMAT_TOTAL} from './Bankomat';
import {SuniyIntellekt, AI_TOTAL} from './SuniyIntellekt';
import {Kvant, KVANT_TOTAL} from './Kvant';
import {Robotlar, ROBOT_TOTAL} from './Robotlar';
import {Printer3D, PRINTER_TOTAL} from './Printer3D';
import {Tibbiy, TIBBIY_TOTAL} from './Tibbiy';

export const Root: React.FC = () => (
  <>
    <Composition id="kompyuter" component={Kompyuter} durationInFrames={TOTAL} fps={30} width={1920} height={1080} />
    <Composition id="smartfon" component={Smartfon} durationInFrames={SMARTFON_TOTAL} fps={30} width={1920} height={1080} />
    <Composition id="mikrochip" component={Mikrochip} durationInFrames={MIKROCHIP_TOTAL} fps={30} width={1920} height={1080} />
    <Composition id="avtomobil" component={Avtomobil} durationInFrames={AVTOMOBIL_TOTAL} fps={30} width={1920} height={1080} />
    <Composition id="batareyalar" component={Batareyalar} durationInFrames={BATAREYALAR_TOTAL} fps={30} width={1920} height={1080} />
    <Composition id="aes" component={Aes} durationInFrames={AES_TOTAL} fps={30} width={1920} height={1080} />
    <Composition id="yadro" component={Yadro} durationInFrames={YADRO_TOTAL} fps={30} width={1920} height={1080} />
    <Composition id="quyosh-shamol" component={QuyoshShamol} durationInFrames={QUYOSH_TOTAL} fps={30} width={1920} height={1080} />
    <Composition id="samolyot" component={Samolyot} durationInFrames={SAMOLYOT_TOTAL} fps={30} width={1920} height={1080} />
    <Composition id="raketa" component={Raketa} durationInFrames={RAKETA_TOTAL} fps={30} width={1920} height={1080} />
    <Composition id="gps" component={Gps} durationInFrames={GPS_TOTAL} fps={30} width={1920} height={1080} />
    <Composition id="internet" component={Internet} durationInFrames={INTERNET_TOTAL} fps={30} width={1920} height={1080} />
    <Composition id="bankomat" component={Bankomat} durationInFrames={BANKOMAT_TOTAL} fps={30} width={1920} height={1080} />
    <Composition id="suniy-intellekt" component={SuniyIntellekt} durationInFrames={AI_TOTAL} fps={30} width={1920} height={1080} />
    <Composition id="kvant-kompyuter" component={Kvant} durationInFrames={KVANT_TOTAL} fps={30} width={1920} height={1080} />
    <Composition id="robotlar" component={Robotlar} durationInFrames={ROBOT_TOTAL} fps={30} width={1920} height={1080} />
    <Composition id="3d-printer" component={Printer3D} durationInFrames={PRINTER_TOTAL} fps={30} width={1920} height={1080} />
    <Composition id="tibbiy-texnika" component={Tibbiy} durationInFrames={TIBBIY_TOTAL} fps={30} width={1920} height={1080} />
  </>
);
