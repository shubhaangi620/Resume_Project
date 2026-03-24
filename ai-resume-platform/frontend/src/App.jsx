import React, { useEffect, Suspense, lazy } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import useStore from './store/useStore';

// Lazy load components
const AppLayout = lazy(() => import('./components/AppLayout'));
const Landing = lazy(() => import('./pages/Landing'));
const Login = lazy(() => import('./pages/Login'));
const Register = lazy(() => import('./pages/Register'));
const ForgotPassword = lazy(() => import('./pages/ForgotPassword'));
const Dashboard = lazy(() => import('./pages/Dashboard'));
const ResumeUpload = lazy(() => import('./pages/ResumeUpload'));
const Analysis = lazy(() => import('./pages/Analysis'));
const Jobs = lazy(() => import('./pages/Jobs'));
const ResumeBuilder = lazy(() => import('./pages/ResumeBuilder'));
const Roadmap = lazy(() => import('./pages/Roadmap'));
const InterviewPrep = lazy(() => import('./pages/InterviewPrep'));
const Settings = lazy(() => import('./pages/Settings'));

// Loading fallback
const LoadingFallback = () => (
  <div style={{ 
    display: 'flex', 
    justifyContent: 'center', 
    alignItems: 'center', 
    height: '100vh',
    background: '#0a0d14',
    color: '#fff',
    fontFamily: 'Arial'
  }}>
    <div style={{ textAlign: 'center' }}>
      <div style={{ fontSize: '40px', marginBottom: '20px' }}>⚡</div>
      <div>Loading...</div>
    </div>
  </div>
);

const ProtectedRoute = ({ children }) => {
  const isAuthenticated = useStore(s => s.isAuthenticated);
  return isAuthenticated ? children : <Navigate to="/login" replace />;
};

const PublicRoute = ({ children }) => {
  const isAuthenticated = useStore(s => s.isAuthenticated);
  return isAuthenticated ? <Navigate to="/dashboard" replace /> : children;
};

function AppRoutes() {
  return (
    <Suspense fallback={<LoadingFallback />}>
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/login" element={<PublicRoute><Login /></PublicRoute>} />
        <Route path="/register" element={<PublicRoute><Register /></PublicRoute>} />
        <Route path="/forgot-password" element={<PublicRoute><ForgotPassword /></PublicRoute>} />
        <Route element={<ProtectedRoute><AppLayout /></ProtectedRoute>}>
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/upload" element={<ResumeUpload />} />
          <Route path="/analysis" element={<Analysis />} />
          <Route path="/analysis/:id" element={<Analysis />} />
          <Route path="/jobs" element={<Jobs />} />
          <Route path="/builder" element={<ResumeBuilder />} />
          <Route path="/builder/:id" element={<ResumeBuilder />} />
          <Route path="/roadmap" element={<Roadmap />} />
          <Route path="/interview" element={<InterviewPrep />} />
          <Route path="/settings" element={<Settings />} />
        </Route>
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Suspense>
  );
}

// Error Boundary Component
class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, errorInfo) {
    console.error('Error caught by boundary:', error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div style={{ 
          padding: '40px', 
          maxWidth: '600px', 
          margin: '100px auto', 
          background: '#1e1e2e',
          color: '#fff',
          borderRadius: '12px',
          fontFamily: 'Arial'
        }}>
          <h1 style={{ color: '#f43f5e', marginBottom: '20px' }}>⚠️ Something went wrong</h1>
          <p style={{ marginBottom: '15px' }}>The application encountered an error.</p>
          <details style={{ background: '#2a2a3a', padding: '15px', borderRadius: '8px', marginTop: '20px' }}>
            <summary style={{ cursor: 'pointer', marginBottom: '10px' }}>Error details</summary>
            <pre style={{ fontSize: '12px', overflow: 'auto' }}>
              {this.state.error?.toString()}
            </pre>
          </details>
          <button 
            onClick={() => window.location.reload()} 
            style={{
              marginTop: '20px',
              padding: '10px 20px',
              background: '#3b82f6',
              color: '#fff',
              border: 'none',
              borderRadius: '8px',
              cursor: 'pointer',
              fontSize: '16px'
            }}
          >
            Reload Page
          </button>
        </div>
      );
    }

    return this.props.children;
  }
}

export default function App() {
  const initTheme = useStore(s => s.initTheme);
  
  useEffect(() => { 
    try {
      initTheme(); 
    } catch (err) {
      console.error('Theme init error:', err);
    }
  }, [initTheme]);

  return (
    <ErrorBoundary>
      <BrowserRouter>
        <Toaster
          position="top-right"
          toastOptions={{
            style: {
              background: '#1e1e2e',
              color: '#f0f0ff',
              border: '1px solid rgba(99,102,241,0.3)',
              fontFamily: 'Inter, sans-serif',
              fontSize: '14px',
            },
            success: { iconTheme: { primary: '#10b981', secondary: '#0a0a0f' } },
            error: { iconTheme: { primary: '#f43f5e', secondary: '#0a0a0f' } }
          }}
        />
        <AppRoutes />
      </BrowserRouter>
    </ErrorBoundary>
  );
}
