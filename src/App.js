import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import MainLayout from './components/layout/MainLayout';
import ERDashboard from './components/dashboards/ERDashboard';
import ICUDashboard from './components/dashboards/ICUDashboard';
import PharmacyDashboard from './components/dashboards/PharmacyDashboard';
import LabsDashboard from './components/dashboards/LabsDashboard';
import HealthinkDashboard from './components/dashboards/HealthinkDashboard';
import SchedulePage from './components/pages/SchedulePage';
import HistoryPage from './components/pages/HistoryPage';
import ActivityPage from './components/pages/ActivityPage';

function App() {
  return (
    <Router>
      <Routes>
        <Route 
          path="/" 
          element={
            <MainLayout>
              <HealthinkDashboard />
            </MainLayout>
          } 
        />
        <Route path="/schedule" element={<MainLayout><SchedulePage /></MainLayout>} />
        <Route path="/history" element={<MainLayout><HistoryPage /></MainLayout>} />
        <Route path="/activity" element={<MainLayout><ActivityPage /></MainLayout>} />
        <Route 
          path="/er" 
          element={
            <MainLayout>
              <ERDashboard />
            </MainLayout>
          } 
        />
        <Route 
          path="/icu" 
          element={
            <MainLayout>
              <ICUDashboard />
            </MainLayout>
          } 
        />
        <Route 
          path="/pharmacy" 
          element={
            <MainLayout>
              <PharmacyDashboard />
            </MainLayout>
          } 
        />
        <Route 
          path="/labs" 
          element={
            <MainLayout>
              <LabsDashboard />
            </MainLayout>
          } 
        />
      </Routes>
    </Router>
  );
}

export default App;