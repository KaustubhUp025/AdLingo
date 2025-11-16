import React, { useState, useRef } from 'react';
import { Button, Group, Stack, Text } from '@mantine/core';
import { motion } from 'framer-motion';

export function AudioRecorder({ onRecordingStop }) {
  const [isRecording, setIsRecording] = useState(false);
  const [audioBlob, setAudioBlob] = useState(null);

  const mediaRecorderRef = useRef(null);
  const audioChunksRef = useRef([]);

  const startRecording = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });

      const mediaRecorder = new MediaRecorder(stream);
      mediaRecorderRef.current = mediaRecorder;
      audioChunksRef.current = [];

      mediaRecorder.ondataavailable = (event) => {
        if (event.data.size > 0) {
          audioChunksRef.current.push(event.data);
        }
      };

      mediaRecorder.onstop = () => {
        const blob = new Blob(audioChunksRef.current, { type: 'audio/webm' });
        setAudioBlob(blob);
        audioChunksRef.current = [];

        if (onRecordingStop) {
          onRecordingStop(blob);
        }

        // Stop all tracks so the mic is released
        stream.getTracks().forEach((track) => track.stop());
      };

      mediaRecorder.start();
      setIsRecording(true);
    } catch (error) {
      console.error('Error starting audio recording:', error);
      alert('Unable to access microphone. Please check permissions.');
    }
  };

  const stopRecording = () => {
    if (mediaRecorderRef.current && isRecording) {
      mediaRecorderRef.current.stop();
      setIsRecording(false);
    }
  };

  const PulsingWrapper = motion.div;

  return (
    <Stack gap="sm">
      <Group>
        <Button
          onClick={startRecording}
          disabled={isRecording}
          variant="outline"
        >
          {isRecording ? 'Recording…' : 'Record'}
        </Button>

        <PulsingWrapper
          animate={
            isRecording
              ? {
                  scale: [1, 1.05, 1],
                  boxShadow: [
                    '0 0 0 0px rgba(255, 0, 0, 0.5)',
                    '0 0 0 10px rgba(255, 0, 0, 0)',
                    '0 0 0 0px rgba(255, 0, 0, 0)'
                  ]
                }
              : {}
          }
          transition={
            isRecording
              ? {
                duration: 1.2,
                repeat: Infinity,
                ease: 'easeInOut'
              }
              : {}
          }
        >
          <Button
            onClick={stopRecording}
            disabled={!isRecording}
            variant="filled"
            color="red"
          >
            Stop
          </Button>
        </PulsingWrapper>
      </Group>

      {audioBlob && (
        <Text size="xs" c="dimmed">
          Recording complete. Ready to generate your ad.
        </Text>
      )}
    </Stack>
  );
}
