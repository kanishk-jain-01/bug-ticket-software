export enum RecordingStatus {
  IDLE = 'idle',
  INITIALIZING = 'initializing',
  RECORDING = 'recording',
  PAUSED = 'paused',
  ERROR = 'error',
}

export enum ErrorType {
  PERMISSION_ERROR = 'permission_error',
  MEDIA_ERROR = 'media_error',
  STORAGE_ERROR = 'storage_error',
  SUBMISSION_ERROR = 'submission_error',
}

export interface RecordingState {
  isRecording: boolean;
  recordingStatus: RecordingStatus;
  hasPermission: boolean;
  currentSegment: Blob | null;
  previousSegment: Blob | null;
  errorMessage: string | null;
  errorType: ErrorType | null;
}

export interface StoredVideoData {
  timestamp: number;
  currentVideo: string;
  previousVideo: string;
  metadata: {
    duration: number;
    mimeType: string;
  };
}