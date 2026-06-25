import React from 'react';
// import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'; // Removed Router
import Scene from './components/3d/Scene';
import GlassLayout from './components/layout/GlassLayout';
import Dashboard from './pages/Dashboard';
import Employees from './pages/Employees';
import About from './pages/About';

function App() {
  return (
    <>
      <Scene />
      <GlassLayout>
        {/* Stacked Sections for Single Page Layout */}
        <div id="dashboard">
          <Dashboard />
        </div>
        <div id="employees">
          <Employees />
        </div>
        <div id="about">
          <About />
        </div>
      </GlassLayout>
    </>
  );
}

export default App;
