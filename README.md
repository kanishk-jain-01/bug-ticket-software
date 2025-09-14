# Project - Screen Recording Bug Reporter

A browser-based continuous screen recording system designed for tech support agents to automatically capture visual context when reporting bugs. The application maintains a rolling buffer of screen recordings to provide immediate visual context for support tickets.

## Overview

This application continuously records the user's screen in 3-second segments while they work. At any given time, the system maintains two video segments: the current recording and the previous one. When a user encounters a bug and clicks the "Report Bug" button, both segments are preserved and attached to the bug report, providing 6 seconds of visual context leading up to the issue.

## Features

- **Continuous Background Recording**: Automatically captures screen content in 3-second segments
- **Rolling Buffer System**: Maintains only the last two segments (6 seconds total) for memory efficiency
- **Seamless Bug Reporting**: One-click bug reporting with automatic video attachment
- **Browser-Based Solution**: No installation required, works entirely in the browser
- **Real-Time Status Indicators**: Visual feedback on recording status and permissions
- **Memory Management**: Automatic cleanup of video data after bug report submission

## Technology Stack

- **Frontend**: React 19 with TypeScript
- **Styling**: Tailwind CSS v4
- **Routing**: React Router DOM v7
- **Build Tool**: Create React App
- **Browser APIs**: MediaRecorder, getDisplayMedia, Blob API
- **State Management**: React Context with useReducer

## Prerequisites

- Node.js (version 16 or higher)
- Modern web browser with support for:
  - MediaRecorder API
  - getDisplayMedia API
  - WebRTC

## Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd ticket-project
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm start
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

## Usage

1. **Initial Setup**: When you first open the application, you'll be prompted to grant screen recording permission
2. **Automatic Recording**: Once permission is granted, the application automatically starts recording your screen in 3-second segments
3. **Status Monitoring**: The recording indicator in the top-left corner shows the current recording status
4. **Bug Reporting**: When you encounter a bug, click the "Report Bug" button in the top-right corner
5. **Report Creation**: Fill out the bug report form with title and description, then submit to preserve the video context

## Project Structure

```
src/
├── components/           # Reusable UI components
│   ├── BugReportButton.tsx
│   ├── RecordingIndicator.tsx
│   └── RecordingManager.tsx
├── context/             # React Context for state management
│   └── RecordingContext.tsx
├── pages/               # Main application pages
│   ├── MainPage.tsx
│   └── BugReportPage.tsx
├── types/               # TypeScript type definitions
│   └── recording.ts
└── App.tsx              # Main application component
```

## Available Scripts

### `npm start`
Runs the app in development mode. The page will reload when you make changes.

### `npm test`
Launches the test runner in interactive watch mode.

### `npm run build`
Builds the app for production to the `build` folder. The build is optimized for performance.

### `npm run eject`
**Note: This is a one-way operation. Once you eject, you can't go back!**

Ejects from Create React App, giving you full control over the build configuration.

## Browser Compatibility

This application requires modern browser support for:
- MediaRecorder API (Chrome 47+, Firefox 25+, Safari 14+)
- getDisplayMedia API (Chrome 72+, Firefox 66+, Safari 13+)
- WebRTC (for screen capture)

## Security Considerations

- Screen recording requires explicit user permission
- Video data is stored temporarily in browser memory and session storage
- No video data is transmitted to external servers
- All recording data is cleared after bug report submission

## Development

The application uses React Context for state management with a reducer pattern to handle recording states, permissions, and error handling. The core recording logic is implemented in the `RecordingManager` component using the MediaRecorder API.

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## License

This project is licensed under the MIT License.
