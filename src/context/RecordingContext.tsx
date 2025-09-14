import React, { createContext, useContext, useReducer, useCallback } from 'react';
import { RecordingState, RecordingStatus, ErrorType } from '../types/recording';

interface RecordingActions {
  startRecording: () => void;
  stopRecording: () => void;
  pauseRecording: () => void;
  resumeRecording: () => void;
  resetError: () => void;
  updateSegments: (current: Blob | null, previous: Blob | null) => void;
  setError: (message: string, type: ErrorType) => void;
  setPermission: (hasPermission: boolean) => void;
}

interface RecordingContextType extends RecordingState, RecordingActions {}

const initialState: RecordingState = {
  isRecording: false,
  recordingStatus: RecordingStatus.IDLE,
  hasPermission: false,
  currentSegment: null,
  previousSegment: null,
  errorMessage: null,
  errorType: null,
};

type RecordingAction =
  | { type: 'START_RECORDING' }
  | { type: 'STOP_RECORDING' }
  | { type: 'PAUSE_RECORDING' }
  | { type: 'RESUME_RECORDING' }
  | { type: 'SET_STATUS'; payload: RecordingStatus }
  | { type: 'UPDATE_SEGMENTS'; payload: { current: Blob | null; previous: Blob | null } }
  | { type: 'SET_ERROR'; payload: { message: string; type: ErrorType } }
  | { type: 'RESET_ERROR' }
  | { type: 'SET_PERMISSION'; payload: boolean };

function recordingReducer(state: RecordingState, action: RecordingAction): RecordingState {
  switch (action.type) {
    case 'START_RECORDING':
      return {
        ...state,
        isRecording: true,
        recordingStatus: RecordingStatus.RECORDING,
        errorMessage: null,
        errorType: null,
      };
    case 'STOP_RECORDING':
      return {
        ...state,
        isRecording: false,
        recordingStatus: RecordingStatus.IDLE,
      };
    case 'PAUSE_RECORDING':
      return {
        ...state,
        isRecording: false,
        recordingStatus: RecordingStatus.PAUSED,
      };
    case 'RESUME_RECORDING':
      return {
        ...state,
        isRecording: true,
        recordingStatus: RecordingStatus.RECORDING,
      };
    case 'SET_STATUS':
      return {
        ...state,
        recordingStatus: action.payload,
      };
    case 'UPDATE_SEGMENTS':
      return {
        ...state,
        currentSegment: action.payload.current,
        previousSegment: action.payload.previous,
      };
    case 'SET_ERROR':
      return {
        ...state,
        recordingStatus: RecordingStatus.ERROR,
        errorMessage: action.payload.message,
        errorType: action.payload.type,
        isRecording: false,
      };
    case 'RESET_ERROR':
      return {
        ...state,
        errorMessage: null,
        errorType: null,
        recordingStatus: RecordingStatus.IDLE,
      };
    case 'SET_PERMISSION':
      return {
        ...state,
        hasPermission: action.payload,
      };
    default:
      return state;
  }
}

const RecordingContext = createContext<RecordingContextType | undefined>(undefined);

export function RecordingProvider({ children }: { children: React.ReactNode }) {
  const [state, dispatch] = useReducer(recordingReducer, initialState);

  const startRecording = useCallback(() => {
    dispatch({ type: 'START_RECORDING' });
  }, []);

  const stopRecording = useCallback(() => {
    dispatch({ type: 'STOP_RECORDING' });
  }, []);

  const pauseRecording = useCallback(() => {
    dispatch({ type: 'PAUSE_RECORDING' });
  }, []);

  const resumeRecording = useCallback(() => {
    dispatch({ type: 'RESUME_RECORDING' });
  }, []);

  const resetError = useCallback(() => {
    dispatch({ type: 'RESET_ERROR' });
  }, []);

  const updateSegments = useCallback((current: Blob | null, previous: Blob | null) => {
    dispatch({ type: 'UPDATE_SEGMENTS', payload: { current, previous } });
  }, []);

  const setError = useCallback((message: string, type: ErrorType) => {
    dispatch({ type: 'SET_ERROR', payload: { message, type } });
  }, []);

  const setPermission = useCallback((hasPermission: boolean) => {
    dispatch({ type: 'SET_PERMISSION', payload: hasPermission });
  }, []);

  const value: RecordingContextType = {
    ...state,
    startRecording,
    stopRecording,
    pauseRecording,
    resumeRecording,
    resetError,
    updateSegments,
    setError,
    setPermission,
  };

  return (
    <RecordingContext.Provider value={value}>
      {children}
    </RecordingContext.Provider>
  );
}

export function useRecording() {
  const context = useContext(RecordingContext);
  if (context === undefined) {
    throw new Error('useRecording must be used within a RecordingProvider');
  }
  return context;
}