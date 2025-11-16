import React from 'react';
import { Composition } from 'remotion';
import { Video } from './Video';

export const RemotionRoot = () => {
  return (
    <>
      <Composition
        id="AdLingoVideo"
        component={Video}
        durationInFrames={300}
        fps={30}
        width={1080}
        height={1920} // vertical
        defaultProps={{
          translatedScript: 'Default text',
          videoUrls: [],
          langCode: 'en'
        }}
      />
    </>
  );
};

export default RemotionRoot;
