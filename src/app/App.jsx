import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import LoginPage from "../pages/LoginPage.jsx";
import ProjectsPage from "../pages/ProjectsPage.jsx";
import ProjectsLayout from "../pages/ProjectsLayout.jsx";
import ProtectedRoute from "../features/auth/ProtectedRoute.tsx";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Navigate to="/login" replace />} />
        <Route path="/login" element={<LoginPage />} />
        <Route 
  path="/projects" 
  element={
    <ProtectedRoute>
      <ProjectsPage />
    </ProtectedRoute>
  }
/>

<Route 
  path="/project/:projectId/*" 
  element={
    <ProtectedRoute>
      <ProjectsLayout />
    </ProtectedRoute>
  }
/>

      </Routes>
    </BrowserRouter>
  );
}
