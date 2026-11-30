import React from 'react';
import {Composition} from 'remotion';
import {Kompyuter, TOTAL} from './Kompyuter';
import {Smartfon, SMARTFON_TOTAL} from './Smartfon';

export const Root: React.FC = () => (
  <>
    <Composition id="kompyuter" component={Kompyuter} durationInFrames={TOTAL} fps={30} width={1920} height={1080} />
    <Composition id="smartfon" component={Smartfon} durationInFrames={SMARTFON_TOTAL} fps={30} width={1920} height={1080} />
  </>
);
