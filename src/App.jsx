import React, { useState, useEffect } from 'react';
import '@mantine/core/styles.css';
import {
  Button,
  Loader,
  Alert,
  Stack,
  Group,
  Text,
  Card,
} from '@mantine/core';

import { AppLayout } from './components/AppLayout';
import { AudioRecorder } from './components/AudioRecorder';
import { LanguageSelector } from './components/LanguageSelector';

import { Player } from '@remotion/player';
import { RemotionRoot } from './remotion/Root';

function App() {
  const [audioBlob, setAudioBlob] = useState(null);
  const [targetLanguages, setTargetLanguages] = useState([]);

  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  const [videoData, setVideoData] = useState(null);

  const handleRecordingStop = (blob) => {
    setAudioBlob(blob);
    setError(null);
    setVideoData(null);
  };

  const handleLanguagesChange = (value) => {
    setTargetLanguages(value);
    setError(null);
  };

  // ------------------------------------------------------------------
  // 🔥 REAL API CALL
  // ------------------------------------------------------------------
  const handleGenerate = async () => {
    try {
      setError(null);

      if (!audioBlob) {
        setError('Please record audio before generating.');
        return;
      }

      if (!targetLanguages || targetLanguages.length === 0) {
        setError('Please select at least one target language.');
        return;
      }

      setIsLoading(true);

      const formData = new FormData();
      formData.append('audio', audioBlob, 'audio.webm');
      formData.append('targetLanguages', JSON.stringify(targetLanguages));

      const response = await fetch('http://localhost:3000/api/generate', {
        method: 'POST',
        body: formData,
      });

      if (!response.ok) {
        const errJson = await response.json().catch(() => ({}));
        throw new Error(errJson.details || errJson.error || 'Generation failed');
      }

      const json = await response.json();
      setVideoData(json);
    } catch (err) {
      console.error('Generate error:', err);
      setError(err.message || 'Failed to generate ad.');
    } finally {
      setIsLoading(false);
    }
  };

  // ------------------------------------------------------------------
  // 🔊 TTS on translated script
  // ------------------------------------------------------------------
  useEffect(() => {
    if (!videoData) return;
    if (typeof window === 'undefined') return;

    const synth = window.speechSynthesis;
    if (!synth) return;

    synth.cancel();

    const utterance = new SpeechSynthesisUtterance(videoData.translatedScript);

    const voices = synth.getVoices();
    const match = voices.find((v) =>
      v.lang?.toLowerCase().startsWith(videoData.langCode.toLowerCase())
    );
    if (match) utterance.voice = match;

    synth.speak(utterance);
  }, [videoData]);

  // ------------------------------------------------------------------
  // UI RENDER
  // ------------------------------------------------------------------
  return (
    <AppLayout>
      <Stack gap="md">
        {/* STEP 1 - AUDIO */}
        <Card withBorder shadow="sm" radius="md" padding="md">
          <Stack gap="md">
            <Text fw={500}>Step 1: Record your ad script</Text>
            <AudioRecorder onRecordingStop={handleRecordingStop} />
            {audioBlob && (
              <Text size="xs" c="dimmed">
                Audio captured. You can re-record if needed.
              </Text>
            )}
          </Stack>
        </Card>

        {/* STEP 2 - LANGUAGES */}
        <Card withBorder shadow="sm" radius="md" padding="md">
          <Stack gap="md">
            <Text fw={500}>Step 2: Choose target languages</Text>
            <LanguageSelector
              value={targetLanguages}
              onChange={handleLanguagesChange}
            />
          </Stack>
        </Card>

        {/* GENERATE BUTTON */}
        <Group>
          <Button
            onClick={handleGenerate}
            loading={isLoading}
            disabled={isLoading}
          >
            Generate Ad
          </Button>
        </Group>

        {/* LOADING */}
        {isLoading && (
          <Group gap="xs">
            <Loader size="sm" />
            <Text size="sm" c="dimmed">
              Generating your multilingual video ad…
            </Text>
          </Group>
        )}

        {/* ERROR */}
        {error && (
          <Alert color="red" title="Error">
            {error}
          </Alert>
        )}

        {/* REMOTION PLAYER */}
        {videoData && (
          <Card withBorder shadow="sm" radius="md" padding="md">
            <Stack gap="md">
              <Text fw={500}>Preview</Text>

              <Player
                component={RemotionRoot}
                inputProps={videoData}
                durationInFrames={300}
                fps={30}
                style={{
                  width: 360,
                  height: 640,
                  background: 'black',
                  borderRadius: '12px',
                  overflow: 'hidden',
                }}
                controls
              />

              <Text size="xs" c="dimmed">
                This preview uses Remotion to show your generated ad with stock
                footage + translated script.
              </Text>
            </Stack>
          </Card>
        )}
      </Stack>
    </AppLayout>
  );
}

export default App;
