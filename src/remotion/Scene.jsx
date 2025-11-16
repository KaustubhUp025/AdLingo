import React from 'react';
import {
  AbsoluteFill,
  OffthreadVideo,
  useCurrentFrame,
  interpolate
} from 'remotion';

const SCENE_DURATION = 150;
const FADE_IN = 20;
const FADE_OUT = 20;

export const Scene = ({ videoUrl, textSnippet }) => {
  const frame = useCurrentFrame();

  const opacity = interpolate(
    frame,
    [0, FADE_IN, SCENE_DURATION - FADE_OUT, SCENE_DURATION],
    [0, 1, 1, 0],
    {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp'
    }
  );

  return (
    <AbsoluteFill style={{ backgroundColor: 'black' }}>
      {videoUrl && (
        <OffthreadVideo
          src={videoUrl}
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover'
          }}
        />
      )}

      <AbsoluteFill
        style={{
          justifyContent: 'flex-end',
          alignItems: 'center',
          padding: 64,
          pointerEvents: 'none'
        }}
      >
        <div
          style={{
            maxWidth: '80%',
            textAlign: 'center',
            fontSize: 48,
            fontWeight: 700,
            lineHeight: 1.1,
            color: 'white',
            textShadow: '0 4px 12px rgba(0,0,0,0.6)',
            opacity
          }}
        >
          {textSnippet}
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

export default Scene;
