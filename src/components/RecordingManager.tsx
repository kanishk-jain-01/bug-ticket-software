import { useEffect, useRef } from 'react';
import { useRecording } from '../context/RecordingContext';
import { RecordingStatus, ErrorType } from '../types/recording';

const SEGMENT_DURATION = 3000;

export function RecordingManager() {
  const {
    recordingStatus,
    hasPermission,
    setPermission,
    setError,
    updateSegments,
    startRecording,
    stopRecording,
  } = useRecording();

  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const mediaStreamRef = useRef<MediaStream | null>(null);
  const recordingTimerRef = useRef<NodeJS.Timeout | null>(null);
  const currentSegmentRef = useRef<Blob | null>(null);
  const previousSegmentRef = useRef<Blob | null>(null);

  const requestPermission = async (): Promise<boolean> => {
    try {
      const stream = await navigator.mediaDevices.getDisplayMedia({
        video: {
          frameRate: { ideal: 30, max: 60 },
          width: { ideal: 1920, max: 1920 },
          height: { ideal: 1080, max: 1080 }
        }
      });
      
      mediaStreamRef.current = stream;
      setPermission(true);
      return true;
    } catch (error) {
      console.error('Permission denied:', error);
      setError('Screen recording permission denied', ErrorType.PERMISSION_ERROR);
      setPermission(false);
      return false;
    }
  };

  const startSegmentRecording = () => {
    if (!mediaStreamRef.current) {
      setError('No media stream available', ErrorType.MEDIA_ERROR);
      return;
    }

    try {
      const mediaRecorder = new MediaRecorder(mediaStreamRef.current, {
        mimeType: 'video/webm;codecs=vp9',
      });

      const chunks: Blob[] = [];

      mediaRecorder.ondataavailable = (event) => {
        if (event.data.size > 0) {
          chunks.push(event.data);
        }
      };

      mediaRecorder.onstop = () => {
        const blob = new Blob(chunks, { type: 'video/webm' });
        
        if (currentSegmentRef.current) {
          previousSegmentRef.current = currentSegmentRef.current;
        }
        
        currentSegmentRef.current = blob;
        updateSegments(currentSegmentRef.current, previousSegmentRef.current);

        if (recordingStatus === RecordingStatus.RECORDING) {
          recordingTimerRef.current = setTimeout(() => {
            startSegmentRecording();
          }, 100);
        }
      };

      mediaRecorder.onerror = (event) => {
        console.error('MediaRecorder error:', event);
        setError('Recording failed', ErrorType.MEDIA_ERROR);
      };

      mediaRecorderRef.current = mediaRecorder;
      mediaRecorder.start();

      setTimeout(() => {
        if (mediaRecorder.state === 'recording') {
          mediaRecorder.stop();
        }
      }, SEGMENT_DURATION);

    } catch (error) {
      console.error('Failed to start recording:', error);
      setError('Failed to start recording', ErrorType.MEDIA_ERROR);
    }
  };


  useEffect(() => {
    const initialize = async () => {
      if (hasPermission && mediaStreamRef.current) {
        startRecording();
        startSegmentRecording();
      } else {
        const granted = await requestPermission();
        if (granted) {
          startRecording();
          startSegmentRecording();
        }
      }
    };

    initialize();

    return () => {
      if (recordingTimerRef.current) {
        clearTimeout(recordingTimerRef.current);
        recordingTimerRef.current = null;
      }

      if (mediaRecorderRef.current && mediaRecorderRef.current.state === 'recording') {
        mediaRecorderRef.current.stop();
      }

      if (mediaStreamRef.current) {
        mediaStreamRef.current.getTracks().forEach(track => track.stop());
        mediaStreamRef.current = null;
      }

      stopRecording();
      setPermission(false);
    };
  }, []);

  useEffect(() => {
    if (recordingStatus === RecordingStatus.PAUSED) {
      if (recordingTimerRef.current) {
        clearTimeout(recordingTimerRef.current);
        recordingTimerRef.current = null;
      }
    }
  }, [recordingStatus]);

  return null;
}