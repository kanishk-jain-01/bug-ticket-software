# State Management

## State Architecture
The application uses React's built-in state management with Context API for global state and component-level state for localized concerns. No external state management library is required for the proof of concept.

## Global State

### RecordingContext
Provides application-wide access to recording state and controls.

#### State Properties
- `isRecording`: Boolean indicating if recording is active
- `recordingStatus`: Enum of IDLE, INITIALIZING, RECORDING, PAUSED, ERROR
- `hasPermission`: Boolean for screen recording permission status
- `currentSegment`: Blob or null for current video segment
- `previousSegment`: Blob or null for previous video segment
- `errorMessage`: String for error state communication

#### Actions
- `startRecording()`: Initiates recording system
- `stopRecording()`: Halts recording and cleanup
- `pauseRecording()`: Temporarily stops recording for bug report
- `resumeRecording()`: Continues recording after pause
- `resetError()`: Clears error state

## Component-Level State

### RecordingManager State
Local state managing the recording loop mechanics.

#### Internal State
- `mediaRecorder`: MediaRecorder instance reference
- `mediaStream`: MediaStream from screen capture
- `recordingTimer`: Timer ID for 3-second intervals
- `segmentBuffer`: Temporary storage during segment transition
- `isTransitioning`: Boolean for segment rotation status

### BugReportForm State
Form-specific state for bug submission.

#### Form State
- `bugTitle`: String for issue title
- `bugDescription`: String for detailed description
- `preservedCurrentVideo`: Blob of current segment at report time
- `preservedPreviousVideo`: Blob of previous segment at report time
- `isSubmitting`: Boolean for submission status
- `submissionError`: Error message for failed submissions

## State Transitions

### Recording Lifecycle States
```
IDLE -> INITIALIZING -> RECORDING -> RECORDING (loop)
                     -> PAUSED -> RECORDING
                     -> ERROR -> IDLE
```

### Segment Rotation Flow
```
1. Recording Completes (3s elapsed)
2. Store current recording in buffer
3. Move previous to be discarded
4. Move current to previous slot
5. Move buffer to current slot
6. Start new recording
7. Clear buffer
```

## Data Persistence

### Session Storage Schema
Used for preserving video data during navigation.

```typescript
interface StoredVideoData {
  timestamp: number;
  currentVideo: string; // Base64 encoded
  previousVideo: string; // Base64 encoded
  metadata: {
    duration: number;
    mimeType: string;
  };
}
```

### Storage Keys
- `bug-report-current-video`: Current segment blob URL
- `bug-report-previous-video`: Previous segment blob URL
- `bug-report-timestamp`: When videos were preserved
- `recording-permission-granted`: Permission state cache

## State Synchronization

### Cross-Component Communication
RecordingContext ensures consistent state across components. Event emitters notify components of recording state changes. React Router state passes data during navigation.

### Memory Management
Blob URLs revoked when segments rotate. Previous segment dereferenced after rotation. Session storage cleared after successful submission.

## Error State Management

### Error Categories
- `PERMISSION_ERROR`: User denied screen recording
- `MEDIA_ERROR`: MediaRecorder or MediaStream failure
- `STORAGE_ERROR`: Session storage capacity exceeded
- `SUBMISSION_ERROR`: Bug report submission failed

### Recovery Strategies
Permission errors prompt re-request dialog. Media errors trigger automatic retry with backoff. Storage errors clear old data and retry. Submission errors preserve form data for retry.

## Performance Optimization

### State Update Batching
Multiple state updates grouped in single render cycle. Segment rotation performed in single transaction. UI updates deferred during recording transitions.

### Memory Efficiency
Only essential state maintained in memory. Blob data transferred to session storage when needed. Automatic cleanup of unreferenced video data.

## Testing Considerations

### State Verification Points
Recording state transitions properly sequenced. Video segments correctly preserved during bug report. Memory cleanup occurs after segment rotation. Error states properly propagated to UI.

### Edge Cases
Recording permission revoked mid-session. Browser tab backgrounded during recording. Session storage quota exceeded. Multiple rapid bug report triggers.