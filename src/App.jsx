import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { supabase } from './supabaseClient';

// Pages
import RoleSelection from './pages/RoleSelection';
import Auth from './pages/Auth';
import Landing from './pages/Landing'; // Now acts as Guest Dashboard
import Home from './pages/Home';
import SymptomChecker from './pages/SymptomChecker';
import Pharmacy from './pages/Pharmacy';
import Emergency from './pages/Emergency';
import DoctorDashboard from './pages/DoctorDashboard';
import AdminDashboard from './pages/AdminDashboard';
import DoctorConsultation from './pages/DoctorConsultation';
import ProtectedLayout from './components/ProtectedLayout';
import PatientDashboard from './pages/PatientDashboard';
import HealthRecords from './pages/HealthRecords';
import PatientPharmacy from './pages/PatientPharmacy';

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [role, setRole] = useState(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    console.log('App: Initializing session check...');
    let isMounted = true;
    
    const checkSession = async () => {
      setLoading(true);
      try {
        const { data: { session }, error } = await supabase.auth.getSession();
        if (error) throw error;
        
        if (isMounted) {
          if (session) {
            console.log('App: Session found', session.user.email);
            setIsAuthenticated(true);
            setRole(session.user.user_metadata?.assigned_role || 'patient');
          } else {
            console.log('App: No active session');
          }
        }
      } catch (err) {
        console.error('App: Session check error', err);
      } finally {
        if (isMounted) {
          setLoading(false);
          console.log('App: Initial load complete');
        }
      }
    };

    checkSession();

    // 2. Listen for auth changes
    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      console.log('App: Auth change event', _event);
      if (session) {
        setIsAuthenticated(true);
        setRole(session.user.user_metadata?.assigned_role || 'patient');
      } else {
        setIsAuthenticated(false);
        setRole(null);
      }
    });

    // Safety timeout: Force loading to end after 4s
    const timeout = setTimeout(() => {
      if (isMounted) {
        setLoading((prev) => {
          if (prev) console.warn('App: Session check timed out, forcing load completion');
          return false;
        });
      }
    }, 4000);

    return () => {
      isMounted = false;
      subscription.unsubscribe();
      clearTimeout(timeout);
    };
  }, []);

  const handleLogout = async () => {
    try {
      await supabase.auth.signOut();
      console.log('App: Signed out');
    } catch (err) {
      console.error('App: Sign out error', err);
    }
    setIsAuthenticated(false);
    setRole(null);
  };

  if (loading) {
    return (
      <div style={{ height: '100vh', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: '1.5rem', background: 'linear-gradient(135deg, #f8fafc 0%, #f1f5f9 100%)' }}>
        <div style={{ position: 'relative', width: '60px', height: '60px' }}>
          <div style={{ position: 'absolute', width: '100%', height: '100%', border: '4px solid #e2e8f0', borderRadius: '50%' }}></div>
          <div style={{ position: 'absolute', width: '100%', height: '100%', border: '4px solid transparent', borderTopColor: '#0ea5e9', borderRadius: '50%', animation: 'spin 1s ease-in-out infinite' }}></div>
        </div>
        <div style={{ textAlign: 'center' }}>
          <h2 style={{ fontSize: '1.25rem', fontWeight: '700', color: '#0f172a', marginBottom: '0.5rem' }}>Securing Your Session</h2>
          <p style={{ color: '#64748b', fontSize: '0.95rem' }}>Verifying your credentials with our health network...</p>
        </div>
        <style>{`@keyframes spin { 0% { transform: rotate(0deg); } 100% { transform: rotate(360deg); } }`}</style>
      </div>
    );
  }

  return (
    <Router>
      <Routes>
        {/* Boot Screen / Role Selection */}
        <Route path="/" element={
          (!isAuthenticated) ? <RoleSelection setRole={setRole} /> : <Navigate to={`/${role}`} />
        } />
        
        {/* Authentication flow */}
        <Route path="/auth" element={
          isAuthenticated ? <Navigate to={`/${role}`} /> : 
          (role ? <Auth role={role} setRole={setRole} setIsAuthenticated={setIsAuthenticated} /> : <Navigate to="/" />)
        } />

        {/* Guest View */}
        <Route path="/guest" element={<Landing />} />
        
        {/* Open feature routes for guests */}
        <Route path="/symptoms" element={<div style={{padding: '2rem'}}><SymptomChecker /></div>} />
        <Route path="/emergency" element={<div style={{padding: '2rem'}}><Emergency /></div>} />

        {/* Protected Dashboard Routes */}
        <Route path="/" element={
          isAuthenticated && role ? <ProtectedLayout role={role} onLogout={handleLogout} onSwitchRole={() => { setRole(null); setIsAuthenticated(false); }} /> : <Navigate to="/" />
        }>
          
          {/* Patient Routes */}
          {role === 'patient' && (
            <>
              <Route path="patient" element={<PatientDashboard />} />
              <Route path="patient-symptoms" element={<SymptomChecker />} />
              <Route path="consultation" element={<DoctorConsultation />} />
              <Route path="patient-pharmacy" element={<PatientPharmacy />} />
              <Route path="records" element={<HealthRecords />} />
              <Route path="patient-emergency" element={<Emergency />} />
            </>
          )}

          {/* Doctor Routes */}
          {role === 'doctor' && (
            <>
              <Route path="doctor" element={<DoctorDashboard />} />
              <Route path="patients" element={<div>Patient Queue View</div>} />
            </>
          )}

          {/* Pharmacy Routes */}
          {role === 'pharmacy' && (
            <>
              <Route path="pharmacy" element={<Pharmacy />} />
              <Route path="prescriptions" element={<Pharmacy />} />
            </>
          )}

          {/* Admin Routes */}
          {role === 'admin' && (
            <>
              <Route path="admin" element={<AdminDashboard />} />
              <Route path="analytics" element={<div>System Analytics</div>} />
            </>
          )}

        </Route>

        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
    </Router>
  );
}

export default App;
