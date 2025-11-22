/**
 * Zillow Frontend App
 * Root React component with routing setup for the Zillow platform
 */

import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './pages/Home';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        {/* Future routes will be added here */}
      </Routes>
    </Router>
  );
}

export default App;
