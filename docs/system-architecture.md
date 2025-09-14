# System Architecture

## Architecture Overview
The application follows a single-page application architecture with continuous background processing for screen recording. The system operates entirely in the browser without backend dependencies for the proof of concept.

## Component Hierarchy

### App Component
Root component managing global state and routing. Initializes the recording system and handles navigation between views.

### BackgroundRecorder Module
Core recording engine responsible for continuous screen capture and buffer management.

#### RecordingManager
Central controller for the recording lifecycle. Manages MediaRecorder instances, handles segment transitions, and maintains the rolling buffer.

#### PermissionHandler
Manages screen recording permissions. Handles initial permission requests and monitors permission state changes.

#### RecordingIndicator
Visual feedback component showing recording status. Provides minimal UI presence during normal operation.

### BugReportButton Component
Trigger component for bug reporting flow. Preserves current recording state and initiates navigation to report form.

### BugReportForm Module
Bug submission interface with video attachment capabilities.

#### VideoAttachments
Displays preserved video segments. Provides playback controls for reviewing captured content.

#### BugDetailsForm
Form inputs for bug description and metadata. Collects issue details from the user.

#### SubmitHandler
Processes form submission with attached videos. Manages data packaging for ticket creation.

## Data Flow

### Recording Flow
1. Application initialization triggers permission request
2. Upon approval, MediaStream is obtained via getDisplayMedia()
3. MediaRecorder instance created with stream
4. Recording starts with 3-second duration timer
5. On segment completion, data is stored as Blob
6. Previous segment moves to previousSegment slot
7. Current recording moves to currentSegment slot
8. New recording begins immediately
9. Old blob URLs are revoked to prevent memory leaks

### Bug Report Flow
1. User clicks "Report Bug" button
2. Current recording loop is paused
3. Both video segments are preserved in session storage
4. Navigation occurs to bug report route
5. Videos are retrieved and displayed in form
6. User completes bug details
7. Form submission packages videos with bug data

## Memory Management

### Blob Lifecycle
Each video segment exists as a Blob object in memory. Blobs are created by MediaRecorder and stored temporarily. When segments rotate, old blobs are dereferenced and URLs revoked.

### Resource Cleanup
MediaStream tracks are stopped when recording ends. MediaRecorder instances are properly terminated. Blob URLs are revoked after use to free memory.

### Performance Considerations
Only two video segments maintained at any time. Automatic garbage collection handles dereferenced blobs. No accumulation of video data over time.

## Error Handling

### Permission Denied
Graceful degradation when screen recording is denied. Application remains functional without recording feature.

### Recording Failure
Automatic retry mechanism for recording errors. User notification if persistent failure occurs.

### Browser Compatibility
Feature detection for required APIs. Fallback messaging for unsupported browsers.

## Security Considerations

### Permission Model
Explicit user consent required for screen access. Permission can be revoked at any time by user.

### Data Privacy
No server transmission in proof of concept. Videos stored only in browser memory. Data cleared on page refresh or navigation away.

## Scalability Paths

### Backend Integration
Future enhancement for server-side video storage. API endpoints for bug ticket creation. Video compression before transmission.

### Enhanced Features
Multiple segment buffer for longer context. Configurable recording duration. Audio capture capability. Annotation tools for recorded segments.