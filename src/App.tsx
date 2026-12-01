/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AppProvider } from './context/AppContext';
import { AppLayout } from './components/layout/AppLayout';
import { LandingPage } from './pages/LandingPage';
import { Dashboard } from './pages/Dashboard';
import { ExplorePage } from './pages/ExplorePage';
import { CampusMapPage } from './pages/CampusMapPage';
import { AcademicGuidePage } from './pages/AcademicGuidePage';
import { NoticesPage } from './pages/NoticesPage';
import { ClubsEventsPage } from './pages/ClubsEventsPage';
import { ResourcesPage } from './pages/ResourcesPage';
import { OpportunitiesPage } from './pages/OpportunitiesPage';
import { FacultyPage } from './pages/FacultyPage';
import { MentorsPage } from './pages/MentorsPage';
import { ProjectFinderPage } from './pages/ProjectFinderPage';
import { LostFoundPage } from './pages/LostFoundPage';
import { ReportProblemPage } from './pages/ReportProblemPage';
import { FacilitiesPage } from './pages/FacilitiesPage';
import { RoadmapPage } from './pages/RoadmapPage';
import { AiAssistantPage } from './pages/AiAssistantPage';
import { ProfilePage } from './pages/ProfilePage';
import { AuthPage } from './pages/AuthPage';

export default function App() {
  return (
    <AppProvider>
      <BrowserRouter>
        <Routes>
          {/* Landing Page */}
          <Route path="/" element={<LandingPage />} />

          {/* Authentication Routes */}
          <Route path="/login" element={<AuthPage />} />
          <Route path="/register" element={<AuthPage />} />
          <Route path="/forgot-password" element={<AuthPage />} />
          <Route path="/auth" element={<AuthPage />} />

          {/* Main App Layout */}
          <Route element={<AppLayout />}>
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/explore" element={<ExplorePage />} />
            <Route path="/map" element={<CampusMapPage />} />
            <Route path="/academic-guide" element={<AcademicGuidePage />} />
            <Route path="/notices" element={<NoticesPage />} />
            <Route path="/clubs" element={<ClubsEventsPage />} />
            <Route path="/resources" element={<ResourcesPage />} />
            <Route path="/opportunities" element={<OpportunitiesPage />} />
            <Route path="/faculty" element={<FacultyPage />} />
            <Route path="/mentors" element={<MentorsPage />} />
            <Route path="/projects" element={<ProjectFinderPage />} />
            <Route path="/lost-found" element={<LostFoundPage />} />
            <Route path="/report-problem" element={<ReportProblemPage />} />
            <Route path="/facilities" element={<FacilitiesPage />} />
            <Route path="/roadmap" element={<RoadmapPage />} />
            <Route path="/ai-assistant" element={<AiAssistantPage />} />
            <Route path="/profile" element={<ProfilePage />} />
          </Route>

          {/* Fallback */}
          <Route path="*" element={<Navigate to="/dashboard" replace />} />
        </Routes>
      </BrowserRouter>
    </AppProvider>
  );
}
