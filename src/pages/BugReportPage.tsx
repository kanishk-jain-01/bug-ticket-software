import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

interface VideoData {
  url: string;
  type: string;
  size: number;
}

export function BugReportPage() {
  const navigate = useNavigate();
  const [bugTitle, setBugTitle] = useState('');
  const [bugDescription, setBugDescription] = useState('');
  const [currentVideo, setCurrentVideo] = useState<VideoData | null>(null);
  const [previousVideo, setPreviousVideo] = useState<VideoData | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [timestamp, setTimestamp] = useState<string>('');

  useEffect(() => {
    const currentVideoUrl = sessionStorage.getItem('bug-report-current-video');
    const previousVideoUrl = sessionStorage.getItem('bug-report-previous-video');
    const currentVideoBlob = sessionStorage.getItem('bug-report-current-video-blob');
    const previousVideoBlob = sessionStorage.getItem('bug-report-previous-video-blob');
    const reportTimestamp = sessionStorage.getItem('bug-report-timestamp');

    if (currentVideoUrl && currentVideoBlob) {
      const blobData = JSON.parse(currentVideoBlob);
      setCurrentVideo({
        url: currentVideoUrl,
        type: blobData.type,
        size: blobData.size
      });
    }

    if (previousVideoUrl && previousVideoBlob) {
      const blobData = JSON.parse(previousVideoBlob);
      setPreviousVideo({
        url: previousVideoUrl,
        type: blobData.type,
        size: blobData.size
      });
    }

    if (reportTimestamp) {
      const date = new Date(parseInt(reportTimestamp));
      setTimestamp(date.toLocaleString());
    }
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const reportData = {
        title: bugTitle,
        description: bugDescription,
        timestamp,
        hasCurrentVideo: !!currentVideo,
        hasPreviousVideo: !!previousVideo,
        videoMetadata: {
          current: currentVideo ? { type: currentVideo.type, size: currentVideo.size } : null,
          previous: previousVideo ? { type: previousVideo.type, size: previousVideo.size } : null,
        }
      };

      console.log('Bug report submitted:', reportData);
      
      sessionStorage.removeItem('bug-report-current-video');
      sessionStorage.removeItem('bug-report-previous-video');
      sessionStorage.removeItem('bug-report-current-video-blob');
      sessionStorage.removeItem('bug-report-previous-video-blob');
      sessionStorage.removeItem('bug-report-timestamp');

      if (currentVideo) URL.revokeObjectURL(currentVideo.url);
      if (previousVideo) URL.revokeObjectURL(previousVideo.url);

      alert('Bug report submitted successfully!');
      navigate('/');
      
    } catch (error) {
      console.error('Failed to submit bug report:', error);
      alert('Failed to submit bug report. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleCancel = () => {
    sessionStorage.removeItem('bug-report-current-video');
    sessionStorage.removeItem('bug-report-previous-video');
    sessionStorage.removeItem('bug-report-current-video-blob');
    sessionStorage.removeItem('bug-report-previous-video-blob');
    sessionStorage.removeItem('bug-report-timestamp');

    if (currentVideo) URL.revokeObjectURL(currentVideo.url);
    if (previousVideo) URL.revokeObjectURL(previousVideo.url);

    navigate('/');
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-4xl mx-auto px-4">
        <div className="bg-white rounded-lg shadow-md p-6">
          <div className="flex justify-between items-center mb-6">
            <h1 className="text-2xl font-bold text-gray-900">Report Bug</h1>
            <button
              onClick={handleCancel}
              className="text-gray-500 hover:text-gray-700"
            >
              Cancel
            </button>
          </div>

          {timestamp && (
            <div className="mb-4 text-sm text-gray-600">
              Captured at: {timestamp}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label htmlFor="title" className="block text-sm font-medium text-gray-700 mb-2">
                Bug Title *
              </label>
              <input
                type="text"
                id="title"
                value={bugTitle}
                onChange={(e) => setBugTitle(e.target.value)}
                required
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="Brief description of the issue"
              />
            </div>

            <div>
              <label htmlFor="description" className="block text-sm font-medium text-gray-700 mb-2">
                Description *
              </label>
              <textarea
                id="description"
                rows={6}
                value={bugDescription}
                onChange={(e) => setBugDescription(e.target.value)}
                required
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="Detailed description of the bug, steps to reproduce, expected behavior, etc."
              />
            </div>

            <div>
              <h3 className="text-lg font-medium text-gray-900 mb-4">Attached Videos</h3>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {previousVideo && (
                  <div className="border border-gray-200 rounded-lg p-4">
                    <h4 className="font-medium text-gray-700 mb-2">Previous Segment (3s)</h4>
                    <video
                      controls
                      className="w-full h-48 bg-gray-100 rounded"
                      src={previousVideo.url}
                    />
                    <p className="text-xs text-gray-500 mt-1">
                      Size: {(previousVideo.size / 1024 / 1024).toFixed(2)} MB
                    </p>
                  </div>
                )}

                {currentVideo && (
                  <div className="border border-gray-200 rounded-lg p-4">
                    <h4 className="font-medium text-gray-700 mb-2">Current Segment (3s)</h4>
                    <video
                      controls
                      className="w-full h-48 bg-gray-100 rounded"
                      src={currentVideo.url}
                    />
                    <p className="text-xs text-gray-500 mt-1">
                      Size: {(currentVideo.size / 1024 / 1024).toFixed(2)} MB
                    </p>
                  </div>
                )}
              </div>

              {!currentVideo && !previousVideo && (
                <div className="text-gray-500 text-center py-8">
                  No video recordings available
                </div>
              )}
            </div>

            <div className="flex justify-end space-x-4">
              <button
                type="button"
                onClick={handleCancel}
                className="px-6 py-2 border border-gray-300 rounded-md text-gray-700 hover:bg-gray-50 transition-colors duration-200"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={isSubmitting || !bugTitle.trim() || !bugDescription.trim()}
                className="px-6 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 disabled:bg-gray-400 disabled:cursor-not-allowed transition-colors duration-200"
              >
                {isSubmitting ? 'Submitting...' : 'Submit Bug Report'}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}