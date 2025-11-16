import React, { useMemo } from 'react';
import { Sequence } from 'remotion';
import { Scene } from './Scene';

const SCENE_DURATION = 150; // frames

export const Video = ({ translatedScript, videoUrls = [], langCode }) => {
  const scenes = useMemo(() => {
    if (!videoUrls.length) {
      return [
        {
          videoUrl: null,
          textSnippet: translatedScript
        }
      ];
    }

    const words = translatedScript.split(/\s+/);
    const chunkSize = Math.ceil(words.length / videoUrls.length) || words.length;

    const snippets = [];
    for (let i = 0; i < videoUrls.length; i++) {
      const chunkWords = words.slice(i * chunkSize, (i + 1) * chunkSize);
      snippets.push(chunkWords.join(' ') || translatedScript);
    }

    return videoUrls.map((url, index) => ({
      videoUrl: url,
      textSnippet: snippets[index] || translatedScript
    }));
  }, [translatedScript, videoUrls]);

  return (
    <>
      {scenes.map((scene, index) => (
        <Sequence
          key={index}
          from={index * SCENE_DURATION}
          durationInFrames={SCENE_DURATION}
        >
          <Scene
            videoUrl={scene.videoUrl}
            textSnippet={scene.textSnippet}
          />
        </Sequence>
      ))}
    </>
  );
};

export default Video;
