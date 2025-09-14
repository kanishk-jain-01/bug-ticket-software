import React from 'react';
import { RecordingManager } from '../components/RecordingManager';
import { BugReportButton } from '../components/BugReportButton';
import { RecordingIndicator } from '../components/RecordingIndicator';
import { useRecording } from '../context/RecordingContext';

export function MainPage() {
  const { recordingStatus, hasPermission } = useRecording();

  return (
    <div className="min-h-screen bg-gray-100">
      <RecordingManager />
      <RecordingIndicator />
      <BugReportButton />
      
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-2xl mx-auto text-center">
          <h1 className="text-3xl font-bold text-gray-900 mb-6">
            Screen Recording Bug Reporter
          </h1>
          
          <div className="bg-white rounded-lg shadow-md p-6 mb-8">
            <h2 className="text-xl font-semibold text-gray-800 mb-4">
              How it works
            </h2>
            <div className="text-gray-600 space-y-3 text-left">
              <p>
                <strong>Continuous Recording:</strong> This application continuously records your screen in 3-second segments in the background.
              </p>
              <p>
                <strong>Rolling Buffer:</strong> Only the last two segments (6 seconds total) are kept in memory at any time.
              </p>
              <p>
                <strong>Bug Reporting:</strong> When you encounter a bug, click "Report Bug" to preserve the current recordings and create a support ticket with visual context.
              </p>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-md p-6">
            <h2 className="text-xl font-semibold text-gray-800 mb-4">
              Current Status
            </h2>
            <div className="space-y-2">
              <div className="flex justify-between items-center">
                <span className="text-gray-600">Recording Permission:</span>
                <span className={`font-medium ${hasPermission ? 'text-green-600' : 'text-red-600'}`}>
                  {hasPermission ? 'Granted' : 'Not Granted'}
                </span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-600">Recording Status:</span>
                <span className={`font-medium ${
                  recordingStatus === 'recording' ? 'text-green-600' : 
                  recordingStatus === 'error' ? 'text-red-600' : 'text-orange-600'
                }`}>
                  {recordingStatus.charAt(0).toUpperCase() + recordingStatus.slice(1)}
                </span>
              </div>
            </div>
          </div>

          {!hasPermission && (
            <div className="mt-8 p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
              <p className="text-yellow-800">
                Please allow screen recording permission when prompted to enable automatic bug context capture.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}