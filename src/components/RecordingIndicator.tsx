import React from 'react';
import { useRecording } from '../context/RecordingContext';
import { RecordingStatus } from '../types/recording';

export function RecordingIndicator() {
  const { recordingStatus, hasPermission, errorMessage } = useRecording();

  if (!hasPermission) {
    return (
      <div className="fixed top-4 left-4 bg-yellow-500 text-white text-sm px-3 py-1 rounded-full z-50">
        No Recording Permission
      </div>
    );
  }

  if (recordingStatus === RecordingStatus.ERROR) {
    return (
      <div className="fixed top-4 left-4 bg-red-500 text-white text-sm px-3 py-1 rounded-full z-50">
        Recording Error: {errorMessage}
      </div>
    );
  }

  if (recordingStatus === RecordingStatus.RECORDING) {
    return (
      <div className="fixed top-4 left-4 bg-green-500 text-white text-sm px-3 py-1 rounded-full z-50 flex items-center space-x-2">
        <div className="w-2 h-2 bg-white rounded-full animate-pulse"></div>
        <span>Recording</span>
      </div>
    );
  }

  if (recordingStatus === RecordingStatus.PAUSED) {
    return (
      <div className="fixed top-4 left-4 bg-orange-500 text-white text-sm px-3 py-1 rounded-full z-50">
        Recording Paused
      </div>
    );
  }

  return null;
}