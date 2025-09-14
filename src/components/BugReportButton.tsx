import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useRecording } from '../context/RecordingContext';

export function BugReportButton() {
  const navigate = useNavigate();
  const { currentSegment, previousSegment, pauseRecording } = useRecording();

  const handleReportBug = () => {
    pauseRecording();

    const preserveVideoData = () => {
      const timestamp = Date.now();
      
      if (currentSegment) {
        const currentVideoUrl = URL.createObjectURL(currentSegment);
        sessionStorage.setItem('bug-report-current-video', currentVideoUrl);
        sessionStorage.setItem('bug-report-current-video-blob', JSON.stringify({
          type: currentSegment.type,
          size: currentSegment.size
        }));
      }

      if (previousSegment) {
        const previousVideoUrl = URL.createObjectURL(previousSegment);
        sessionStorage.setItem('bug-report-previous-video', previousVideoUrl);
        sessionStorage.setItem('bug-report-previous-video-blob', JSON.stringify({
          type: previousSegment.type,
          size: previousSegment.size
        }));
      }

      sessionStorage.setItem('bug-report-timestamp', timestamp.toString());
    };

    preserveVideoData();
    navigate('/bug-report');
  };

  return (
    <button
      onClick={handleReportBug}
      className="fixed top-4 right-4 bg-red-600 hover:bg-red-700 text-white font-semibold py-2 px-4 rounded-lg shadow-lg transition-colors duration-200 z-50"
    >
      Report Bug
    </button>
  );
}