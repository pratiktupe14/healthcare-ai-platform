import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { HeartPulse, KeyRound, Mail, ArrowLeft, UserCircle, Stethoscope, Pill, ShieldCheck, Lock } from 'lucide-react';
import { supabase } from '../supabaseClient';

export default function Auth({ role, setRole, setIsAuthenticated }) {
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState(null);
  
  const navigate = useNavigate();

  const handleAuth = async (e) => {
    e.preventDefault();
    setLoading(true);
    setErrorMsg(null);

    try {
      if (isLogin) {
        const { data, error } = await supabase.auth.signInWithPassword({
          email,
          password
        });
        if (error) throw error;
        
        setIsAuthenticated(true);
        navigate(`/${role}`);
      } else {
        const { data, error: signupError } = await supabase.auth.signUp({
          email,
          password,
          options: {
            data: { assigned_role: role }
          }
        });
        if (signupError) throw signupError;
        
        // Sync to profiles table
        if (data.user) {
          const { error: profileError } = await supabase
            .from('profiles')
            .upsert({
              id: data.user.id,
              role: role,
              full_name: email.split('@')[0], // Default name from email
            });
          if (profileError) console.error('Profile Sync Error:', profileError);
        }

        setIsAuthenticated(true);
        navigate(`/${role}`);
      }
    } catch (err) {
      console.error('Auth Error:', err);
      if (err.message === 'Failed to fetch') {
        setErrorMsg("Network Connection Error: Unable to reach the healthcare backend. Please ensure your internet is connected and the Supabase project is active.");
      } else {
        setErrorMsg(err.message || "Failed to authenticate.");
      }
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleAuth = async () => {
    try {
      const { data, error } = await supabase.auth.signInWithOAuth({
        provider: 'google',
        options: {
          redirectTo: window.location.origin,
          queryParams: {
            access_type: 'offline',
            prompt: 'consent',
          },
        },
      });
      if (error) throw error;
    } catch (err) {
      setErrorMsg(err.message || "Failed to authenticate with Google.");
    }
  };

  const handleChangeRole = () => {
    setRole(null);
    navigate('/');
  };

  const getRoleTheme = () => {
    switch(role) {
      case 'doctor': return { icon: <Stethoscope size={36} color="var(--accent)" />, color: 'var(--accent)', bg: 'var(--accent-light)' };
      case 'pharmacy': return { icon: <Pill size={36} color="var(--secondary-dark)" />, color: 'var(--secondary-dark)', bg: 'var(--secondary-light)' };
      case 'admin': return { icon: <ShieldCheck size={36} color="#d97706" />, color: '#d97706', bg: '#fef3c7' };
      default: return { icon: <UserCircle size={36} color="var(--primary-dark)" />, color: 'var(--primary-dark)', bg: 'var(--primary-light)' };
    }
  };

  const theme = getRoleTheme();

  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', minHeight: '100vh', padding: '1.5rem', position: 'relative' }}>
      
      {/* Background decoration */}
      <div style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '50vh', background: `linear-gradient(to bottom, ${theme.bg} 0%, rgba(255,255,255,0) 100%)`, zIndex: -1, opacity: 0.6 }}></div>

      <div className="card fade-in" style={{ maxWidth: '440px', width: '100%', padding: '3.5rem 2.5rem', boxShadow: 'var(--shadow-xl)' }}>
        
        {/* Header / Back */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '2.5rem' }}>
          <button 
            onClick={handleChangeRole}
            style={{ background: 'none', border: 'none', color: 'var(--text-secondary)', display: 'flex', alignItems: 'center', gap: '0.4rem', cursor: 'pointer', fontWeight: '500', transition: 'var(--transition)' }}
            onMouseOver={(e) => e.currentTarget.style.color = 'var(--text-primary)'}
            onMouseOut={(e) => e.currentTarget.style.color = 'var(--text-secondary)'}
          >
            <ArrowLeft size={18} /> Roles
          </button>
          
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', opacity: 0.6 }}>
            <HeartPulse size={20} color="var(--text-primary)" />
            <span style={{ fontWeight: '600', fontSize: '0.9rem', letterSpacing: '0.05em' }}>RURAL AI</span>
          </div>
        </div>

        {/* Dynamic Role Info */}
        <div style={{ textAlign: 'center', marginBottom: '2.5rem' }}>
          <div style={{ display: 'inline-flex', padding: '1.25rem', background: theme.bg, borderRadius: 'var(--radius-full)', marginBottom: '1.5rem' }}>
             {theme.icon}
          </div>
          <h2 style={{ fontSize: '1.75rem', fontWeight: '700', color: 'var(--text-primary)', marginBottom: '0.5rem' }}>
            {role ? role.charAt(0).toUpperCase() + role.slice(1) : 'Patient'} Portal
          </h2>
          <p style={{ color: 'var(--text-secondary)' }}>Centralized Supabase Authentication</p>
        </div>

        {/* Toggles */}
        <div style={{ display: 'flex', background: 'var(--background)', padding: '0.35rem', borderRadius: 'var(--radius-md)', marginBottom: '2.5rem' }}>
          <button 
            style={{ flex: 1, padding: '0.75rem', background: isLogin ? 'white' : 'transparent', color: isLogin ? 'var(--text-primary)' : 'var(--text-secondary)', border: 'none', borderRadius: 'var(--radius-sm)', fontWeight: '600', cursor: 'pointer', transition: 'var(--transition)', boxShadow: isLogin ? 'var(--shadow-sm)' : 'none' }}
            onClick={() => {setIsLogin(true); setErrorMsg(null);}}
          >
            Login
          </button>
          <button 
            style={{ flex: 1, padding: '0.75rem', background: !isLogin ? 'white' : 'transparent', color: !isLogin ? 'var(--text-primary)' : 'var(--text-secondary)', border: 'none', borderRadius: 'var(--radius-sm)', fontWeight: '600', cursor: 'pointer', transition: 'var(--transition)', boxShadow: !isLogin ? 'var(--shadow-sm)' : 'none' }}
            onClick={() => {setIsLogin(false); setErrorMsg(null);}}
          >
            Sign Up
          </button>
        </div>

        {errorMsg && (
          <div style={{ background: '#fef2f2', borderLeft: '4px solid var(--danger)', padding: '0.75rem 1rem', marginBottom: '1.5rem', color: 'var(--danger)', fontSize: '0.9rem', borderRadius: 'var(--radius-sm)' }}>
             {errorMsg}
          </div>
        )}

        <form onSubmit={handleAuth}>
          <div className="form-group" style={{ marginBottom: '1.5rem' }}>
            <div style={{ position: 'absolute', left: '1.25rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-secondary)', zIndex: 10 }}>
              <Mail size={20} />
            </div>
            <input 
              type="email" 
              className="form-control" 
              placeholder=" " 
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
            <label className="floating-label">Email Address</label>
          </div>

          <div className="form-group" style={{ marginBottom: '2.5rem' }}>
            <div style={{ position: 'absolute', left: '1.25rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-secondary)', zIndex: 10 }}>
              <Lock size={20} />
            </div>
            <input 
              type="password" 
              className="form-control" 
              placeholder=" " 
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              minLength="6"
            />
            <label className="floating-label">Password</label>
          </div>
          
          <button type="submit" className="btn btn-primary btn-large" disabled={loading} style={{ width: '100%', background: theme.color, boxShadow: `0 8px 20px ${theme.bg}`, marginBottom: '1rem' }}>
            {loading ? (
              <span style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <div style={{ width: '18px', height: '18px', border: '3px solid rgba(255,255,255,0.3)', borderTopColor: 'white', borderRadius: '50%', animation: 'spin 1s linear infinite' }}></div>
                Authenticating Backend...
              </span>
            ) : (isLogin ? 'Secure Login' : 'Create Account')}
          </button>
          <style>{`@keyframes spin { 100% { transform: rotate(360deg); } }`}</style>
        </form>

        <div style={{ display: 'flex', alignItems: 'center', margin: '1.5rem 0' }}>
            <div style={{ flex: 1, height: '1px', background: 'var(--border)' }}></div>
            <span style={{ padding: '0 1rem', color: 'var(--text-secondary)', fontSize: '0.85rem' }}>or continue with</span>
            <div style={{ flex: 1, height: '1px', background: 'var(--border)' }}></div>
        </div>

        <button 
          onClick={handleGoogleAuth}
          className="btn btn-outline" 
          style={{ width: '100%', display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '0.5rem', padding: '0.75rem', background: 'white' }}
        >
          <svg width="20" height="20" viewBox="0 0 48 48">
            <path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"/>
            <path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"/>
            <path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"/>
            <path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"/>
          </svg>
          Google
        </button>
        
        <p style={{ textAlign: 'center', marginTop: '2rem', fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
          Powered by Supabase PostgreSQL Framework
        </p>
      </div>
    </div>
  );
}
