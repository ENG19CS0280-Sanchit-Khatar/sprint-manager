import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import LoginPage from '../pages/LoginPage.jsx';
import ProjectsPage from '../pages/ProjectsPage.jsx';
import ProjectsLayout from '../pages/ProjectsLayout.jsx';
import ProtectedRoute from '../features/auth/ProtectedRoute.tsx';
import Backlog from '../features/Backlog/Backlog.jsx';
import Board from '../features/Board/Board.jsx';
import Sprints from '../features/Sprints/Sprints.jsx';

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
        >
          <Route index element={<Navigate to="Board" replace />} />

          <Route path="backlog" element={<Backlog />} />
          <Route path="Board" element={<Board />} />
          <Route path="sprints" element={<Sprints />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
