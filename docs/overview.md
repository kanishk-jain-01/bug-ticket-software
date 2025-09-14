# High-Level Overview

## Purpose
A browser-based continuous screen recording system designed for tech support agents to automatically capture context when reporting bugs. The application maintains a rolling buffer of screen recordings to provide visual context for support tickets.

## Core Functionality
The application continuously records the user's screen in 3-second segments while they work. At any given time, the system maintains two video segments: the current recording and the previous one. When a user encounters a bug and clicks the "Report Bug" button, both segments are preserved and attached to the bug report, providing 6 seconds of visual context leading up to the issue.

## Key Features
1. Automatic background screen recording without user intervention
2. Rolling buffer system maintaining only the last two 3-second segments
3. Seamless integration with bug reporting workflow
4. Memory-efficient continuous operation
5. Browser-based solution requiring no installation

## Target Users
Tech support agents who need to quickly capture and report bugs with visual context during their daily workflow.

## Technical Approach
The application leverages modern browser APIs for screen capture and recording. It uses the MediaRecorder API with getDisplayMedia() to capture screen content, implementing a continuous recording loop that automatically manages video segments. The system operates entirely in the browser without requiring server infrastructure for the proof of concept.

## Benefits
1. Eliminates the need to recreate bugs for recording
2. Captures unexpected issues as they occur
3. Provides immediate visual context for bug reports
4. Reduces time spent documenting issues
5. Improves communication between support and development teams