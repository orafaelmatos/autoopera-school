import { 
  BrowserRouter as Router, 
  Routes, 
  Route, 
  Navigate 
} from "react-router-dom";
import Layout from "./Layout";
import Dashboard from "./pages/Dashboard";
import TeacherDashboard from "./pages/TeacherDashboard";
import TeacherCourses from "./pages/TeacherCourses";
import TeacherStudents from "./pages/TeacherStudents";
import StudentClasses from "./pages/StudentClasses";
import CalendarPage from "./pages/CalendarPage";
import Marketplace from "./pages/Marketplace";
import Achievements from "./pages/Achievements";
import DocumentsPage from "./pages/DocumentsPage";
import Payments from "./pages/Payments";
import Login from "./pages/Login";
import Register from "./pages/Register";
import ProtectedRoute from "./components/ProtectedRoute";
import { Toaster } from 'sonner';
import { authService } from "./auth";

function RootRedirect() {
  const { isAuthenticated, user } = authService.getState();
  if (!isAuthenticated) return <Navigate to="/login" replace />;
  return user?.role === 'TEACHER' ? <Navigate to="/admin" replace /> : <Navigate to="/dashboard" replace />;
}

export default function App() {
  return (
    <Router>
      <Toaster position="top-right" theme="dark" richColors />
      <Routes>
        {/* Auth Routes */}
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        
        <Route path="/" element={<RootRedirect />} />
        
        {/* Student Routes */}
        <Route 
          path="/dashboard" 
          element={
            <ProtectedRoute>
              <Layout>
                <Dashboard />
              </Layout>
            </ProtectedRoute>
          } 
        />
        <Route 
          path="/classes" 
          element={
            <ProtectedRoute>
              <Layout>
                <StudentClasses />
              </Layout>
            </ProtectedRoute>
          } 
        />
        <Route path="/calendar" element={<ProtectedRoute><Layout><CalendarPage /></Layout></ProtectedRoute>} />
        <Route path="/marketplace" element={<ProtectedRoute><Layout><Marketplace /></Layout></ProtectedRoute>} />
        <Route path="/achievements" element={<ProtectedRoute><Layout><Achievements /></Layout></ProtectedRoute>} />
        <Route path="/documents" element={<ProtectedRoute><Layout><DocumentsPage /></Layout></ProtectedRoute>} />
        <Route path="/payments" element={<ProtectedRoute><Layout><Payments /></Layout></ProtectedRoute>} />

        {/* Teacher Routes */}
        <Route 
          path="/admin" 
          element={
            <ProtectedRoute requireAdmin>
              <Layout isAdmin>
                <TeacherDashboard />
              </Layout>
            </ProtectedRoute>
          } 
        />
        <Route 
          path="/admin/students" 
          element={
            <ProtectedRoute requireAdmin>
              <Layout isAdmin>
                <TeacherStudents />
              </Layout>
            </ProtectedRoute>
          } 
        />
        <Route 
          path="/admin/courses" 
          element={
            <ProtectedRoute requireAdmin>
              <Layout isAdmin>
                <TeacherCourses />
              </Layout>
            </ProtectedRoute>
          } 
        />
        <Route path="/admin/schedule" element={<ProtectedRoute requireAdmin><Layout isAdmin><CalendarPage /></Layout></ProtectedRoute>} />
        <Route path="/admin/documents" element={<ProtectedRoute requireAdmin><Layout isAdmin><DocumentsPage /></Layout></ProtectedRoute>} />
        <Route path="/admin/payments" element={<ProtectedRoute requireAdmin><Layout isAdmin><Payments /></Layout></ProtectedRoute>} />
        <Route path="/admin/achievements" element={<ProtectedRoute requireAdmin><Layout isAdmin><Achievements /></Layout></ProtectedRoute>} />
      </Routes>
    </Router>
  );
}
