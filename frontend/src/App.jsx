import React from 'react';
import { Routes, Route } from 'react-router-dom';
import './App.css';

// Import page components
import Home from './pages/Home';
import Assistant from './pages/Assistant';
import ARView from './pages/ARView';

function App() {
  return (
    <div className="App">
      <main className="main-content">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/assistant" element={<Assistant />} />
          <Route path="/ar-view" element={<ARView />} />
        </Routes>
      </main>
    </div>
  );
}

export default App;