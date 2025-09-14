import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { RecordingProvider } from './context/RecordingContext';
import { MainPage } from './pages/MainPage';
import { BugReportPage } from './pages/BugReportPage';

function App() {
  return (
    <RecordingProvider>
      <Router>
        <Routes>
          <Route path="/" element={<MainPage />} />
          <Route path="/bug-report" element={<BugReportPage />} />
        </Routes>
      </Router>
    </RecordingProvider>
  );
}

export default App;
