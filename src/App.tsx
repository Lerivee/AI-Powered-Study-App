import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import { Landing } from './pages/Landing';
import { Auth } from './pages/Auth';
import { Dashboard } from './pages/Dashboard';
import { Notes } from './pages/Notes';
import { Quiz } from './pages/Quiz';
import { Flashcards } from './pages/Flashcards';
import { Tutor } from './pages/Tutor';
import { Settings } from './pages/Settings';
function ProtectedRoute({
  children
}: {
  children: React.ReactNode;
}) {
  const {
    currentUser,
    loading
  } = useAuth();
  if (loading) {
    return <div className="min-h-screen flex items-center justify-center">
        Loading...
      </div>;
  }
  if (!currentUser) {
    return <Navigate to="/auth" />;
  }
  return <>{children}</>;
}
export function App() {
  return <AuthProvider>
      <Router>
        <Routes>
          <Route path="/" element={<Landing />} />
          <Route path="/auth" element={<Auth />} />

          <Route path="/dashboard" element={<ProtectedRoute>
                <Dashboard />
              </ProtectedRoute>} />

          <Route path="/notes" element={<ProtectedRoute>
                <Notes />
              </ProtectedRoute>} />

          <Route path="/quiz" element={<ProtectedRoute>
                <Quiz />
              </ProtectedRoute>} />

          <Route path="/flashcards" element={<ProtectedRoute>
                <Flashcards />
              </ProtectedRoute>} />

          <Route path="/tutor" element={<ProtectedRoute>
                <Tutor />
              </ProtectedRoute>} />

          <Route path="/settings" element={<ProtectedRoute>
                <Settings />
              </ProtectedRoute>} />
        </Routes>
      </Router>
    </AuthProvider>;
}