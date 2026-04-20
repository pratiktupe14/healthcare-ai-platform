import { useState, useEffect } from 'react';
import { NavLink, Outlet, useNavigate } from 'react-router-dom';
import { 
  HeartPulse, Stethoscope, Pill, FileText, PhoneCall, 
  Activity, Menu, X, Users, ShieldCheck, BarChart, LogOut, CalendarCheck, Globe
} from 'lucide-react';

const translations = {
  en: {
    dashboard: 'Dashboard',
    symptomChecker: 'Symptom Checker',
    consultDoctor: 'Consult Doctor',
    findMedicines: 'Find Medicines',
    healthRecords: 'Health Records',
    emergency: 'Emergency (108)',
    appointments: 'Appointments',
    patientQueue: 'Patient Queue',
    inventoryManagement: 'Inventory Management',
    digitalPrescriptions: 'Digital Prescriptions',
    systemControl: 'System Control',
    usageAnalytics: 'Usage Analytics',
    switchRole: 'Switch Role',
    logout: 'Logout',
    portal: 'Portal'
  },
  hi: {
    dashboard: 'डैशबोर्ड',
    symptomChecker: 'लक्षण चेकर',
    consultDoctor: 'डॉक्टर से परामर्श करें',
    findMedicines: 'दवाइयां खोजें',
    healthRecords: 'स्वास्थ्य रिकॉर्ड',
    emergency: 'आपातकाल (108)',
    appointments: 'नियुक्तियां',
    patientQueue: 'मरीजों की कतार',
    inventoryManagement: 'इन्वेंटरी प्रबंधन',
    digitalPrescriptions: 'डिजिटल नुस्खे',
    systemControl: 'सिस्टम नियंत्रण',
    usageAnalytics: 'उपयोग विश्लेषिकी',
    switchRole: 'भूमिका बदलें',
    logout: 'लॉग आउट',
    portal: 'पोर्टल'
  },
  mr: {
    dashboard: 'डॅशबोर्ड',
    symptomChecker: 'लक्षण तपासक',
    consultDoctor: 'डॉक्टरांचा सल्ला घ्या',
    findMedicines: 'औषधे शोधा',
    healthRecords: 'आरोग्य नोंदी',
    emergency: 'आणीबाणी (108)',
    appointments: 'नियुक्त्या',
    patientQueue: 'रुग्ण रांग',
    inventoryManagement: 'इन्व्हेंटरी व्यवस्थापन',
    digitalPrescriptions: 'डिजिटल प्रिस्क्रिप्शन',
    systemControl: 'सिस्टम नियंत्रण',
    usageAnalytics: 'वापर विश्लेषण',
    switchRole: 'भूमिका बदला',
    logout: 'लॉग आउट',
    portal: 'पोर्टल'
  }
};

export default function ProtectedLayout({ role, onLogout, onSwitchRole }) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [lang, setLang] = useState(localStorage.getItem('rh_lang') || 'en');
  const navigate = useNavigate();

  const handleLangChange = (e) => {
    const newLang = e.target.value;
    setLang(newLang);
    localStorage.setItem('rh_lang', newLang);
  };

  const handleLogoutClick = () => {
    onLogout();
    navigate('/auth');
  };

  const t = translations[lang];

  const getNavLinks = () => {
    switch(role) {
      case 'patient':
        return (
          <>
            <NavLink to="/patient" className={({isActive}) => `nav-item ${isActive ? 'active' : ''}`} onClick={() => setSidebarOpen(false)}>
              <Activity size={20} /> {t.dashboard}
            </NavLink>
            <NavLink to="/symptoms" className={({isActive}) => `nav-item ${isActive ? 'active' : ''}`} onClick={() => setSidebarOpen(false)}>
              <Stethoscope size={20} /> {t.symptomChecker}
            </NavLink>
            <NavLink to="/consultation" className={({isActive}) => `nav-item ${isActive ? 'active' : ''}`} onClick={() => setSidebarOpen(false)}>
              <PhoneCall size={20} /> {t.consultDoctor}
            </NavLink>
            <NavLink to="/patient-pharmacy" className={({isActive}) => `nav-item ${isActive ? 'active' : ''}`} onClick={() => setSidebarOpen(false)}>
              <Pill size={20} /> {t.findMedicines}
            </NavLink>
            <NavLink to="/records" className={({isActive}) => `nav-item ${isActive ? 'active' : ''}`} onClick={() => setSidebarOpen(false)}>
              <FileText size={20} /> {t.healthRecords}
            </NavLink>
            <NavLink to="/emergency" className="nav-item emergency" onClick={() => setSidebarOpen(false)}>
              <PhoneCall size={20} /> {t.emergency}
            </NavLink>
          </>
        );
      case 'doctor':
        return (
          <>
            <NavLink to="/doctor" className={({isActive}) => `nav-item ${isActive ? 'active' : ''}`} onClick={() => setSidebarOpen(false)}>
              <CalendarCheck size={20} /> {t.appointments}
            </NavLink>
            <NavLink to="/patients" className={({isActive}) => `nav-item ${isActive ? 'active' : ''}`} onClick={() => setSidebarOpen(false)}>
              <Users size={20} /> {t.patientQueue}
            </NavLink>
          </>
        );
      case 'pharmacy':
        return (
          <>
            <NavLink to="/pharmacy" className={({isActive}) => `nav-item ${isActive ? 'active' : ''}`} onClick={() => setSidebarOpen(false)}>
              <Pill size={20} /> {t.inventoryManagement}
            </NavLink>
            <NavLink to="/prescriptions" className={({isActive}) => `nav-item ${isActive ? 'active' : ''}`} onClick={() => setSidebarOpen(false)}>
              <FileText size={20} /> {t.digitalPrescriptions}
            </NavLink>
          </>
        );
      case 'admin':
        return (
          <>
            <NavLink to="/admin" className={({isActive}) => `nav-item ${isActive ? 'active' : ''}`} onClick={() => setSidebarOpen(false)}>
              <ShieldCheck size={20} /> {t.systemControl}
            </NavLink>
            <NavLink to="/analytics" className={({isActive}) => `nav-item ${isActive ? 'active' : ''}`} onClick={() => setSidebarOpen(false)}>
              <BarChart size={20} /> {t.usageAnalytics}
            </NavLink>
          </>
        );
      default: return null;
    }
  };

  const getThemeColor = () => {
    if(role === 'doctor') return '#8b5cf6';
    if(role === 'pharmacy') return 'var(--secondary)';
    if(role === 'admin') return 'var(--accent)';
    return 'var(--primary)';
  };

  return (
    <div className="app-container">
      {/* Mobile Header */}
      <div className="mobile-header md:hidden">
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <HeartPulse size={28} color={getThemeColor()} />
          <h2 style={{ margin: 0, color: getThemeColor(), fontWeight: 'bold' }}>
            {role.charAt(0).toUpperCase() + role.slice(1)} {t.portal}
          </h2>
        </div>
        <button onClick={() => setSidebarOpen(!sidebarOpen)} style={{ background: 'none', border: 'none' }}>
          {sidebarOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Sidebar */}
      <aside className={`sidebar ${sidebarOpen ? 'open' : ''}`}>
        <div className="sidebar-header" style={{ borderBottomColor: getThemeColor(), background: '#f8fafc' }}>
          <HeartPulse size={30} color={getThemeColor()} />
          <h1 style={{ color: getThemeColor(), WebkitTextFillColor: getThemeColor() }}>
            Rural Health<br/><span style={{fontSize:'0.8rem', opacity: 0.8}}>{role.toUpperCase()}</span>
          </h1>
        </div>
        
        <nav className="nav-links">
          {getNavLinks()}
          <div style={{ marginTop: role === 'patient' ? '0' : 'auto', paddingTop: '1rem', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
            <button 
              onClick={onSwitchRole}
              className="btn btn-outline" 
              style={{ width: '100%', borderColor: 'var(--primary)', color: 'var(--primary)' }}
            >
              <Users size={18} /> {t.switchRole}
            </button>
            <button 
              onClick={handleLogoutClick}
              className="btn btn-outline" 
              style={{ width: '100%', borderColor: 'var(--border)', color: 'var(--text-secondary)' }}
            >
              <LogOut size={18} /> {t.logout}
            </button>
          </div>
        </nav>
      </aside>

      {/* Main Content Area with Top Navbar */}
      <main className="main-content" style={{ padding: '0', background: 'var(--background)' }}>
        
        {/* Top Navbar */}
        <header style={{ 
          display: 'flex', 
          justifyContent: 'flex-end', 
          alignItems: 'center', 
          padding: '1rem 2rem', 
          background: 'var(--surface)', 
          borderBottom: '1px solid var(--border)',
          position: 'sticky',
          top: 0,
          zIndex: 40
        }}>
           <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', padding: '0.5rem 1rem', background: 'var(--background)', borderRadius: 'var(--radius-full)', border: '1px solid var(--border-light)' }}>
             <Globe size={18} color="var(--text-secondary)" />
             <select 
               value={lang} 
               onChange={handleLangChange}
               style={{ border: 'none', background: 'transparent', outline: 'none', fontWeight: '500', color: 'var(--text-primary)', cursor: 'pointer' }}
             >
               <option value="en">English</option>
               <option value="hi">हिंदी (Hindi)</option>
               <option value="mr">मराठी (Marathi)</option>
             </select>
           </div>
        </header>

        {/* Dashboard Content */}
        <div style={{ padding: '1.5rem 2rem' }}>
          <Outlet context={{ lang }} />
        </div>
      </main>
    </div>
  );
}
