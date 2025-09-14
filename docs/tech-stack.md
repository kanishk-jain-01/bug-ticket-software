# Tech Stack

## Core Technologies

### TypeScript
Primary programming language providing type safety and enhanced developer experience. Used throughout the application for all component logic, state management, and API interactions.

### React
Frontend framework for building the user interface and managing component lifecycle. Provides the foundation for the single-page application architecture.

### Tailwind CSS v3
Utility-first CSS framework for styling components. Enables rapid UI development with consistent design patterns and responsive layouts.

### Shadcn/ui
Component library built on Radix UI primitives. Provides accessible, customizable UI components that integrate seamlessly with Tailwind CSS.

## Browser APIs

### getDisplayMedia()
Web API for capturing screen content. Initiates screen sharing permission and provides MediaStream for recording.

### MediaRecorder
Browser API for recording MediaStream data. Handles encoding video segments and generating blob data for the recorded content.

### MediaStream
Represents the stream of media content from screen capture. Managed throughout the recording lifecycle.

### Blob API
Used for handling video data in memory. Enables storage and manipulation of recorded video segments.

### URL.createObjectURL()
Creates temporary URLs for blob data. Used for video playback and data transfer between components.

## Development Tools

### Vite or Create React App
Build tool for development and production bundling. Provides hot module replacement and optimized production builds.

### ESLint
Code linting for maintaining code quality and consistency.

### Prettier
Code formatting to ensure consistent style across the codebase.

## Data Handling

### SessionStorage
Browser storage for temporary data persistence. Used for preserving video blobs during navigation between views.

### React Router
Client-side routing for navigation between application views. Manages state transfer between recording view and bug report form.