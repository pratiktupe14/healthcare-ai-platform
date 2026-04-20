import { useState, useEffect } from 'react';
import { useNavigate, useOutletContext } from 'react-router-dom';
import { supabase } from '../supabaseClient';
import { 
  Stethoscope, Calendar, PhoneCall, Pill, FileText, 
  Clock, Bell, ChevronRight, Activity, MessageCircle, AlertCircle
} from 'lucide-react';

export default function PatientDashboard() {
  const navigate = useNavigate();
  const { lang } = useOutletContext() || { lang: 'en' };
  
  const [profile, setProfile] = useState(null);
  const [appointment, setAppointment] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        const { data: { user } } = await supabase.auth.getUser();
        if (!user) return;

        // 1. Fetch Profile
        const { data: profileData } = await supabase
          .from('profiles')
          .select('*')
          .eq('id', user.id)
          .single();
        
        setProfile(profileData);

        // 2. Fetch Latest Upcoming Appointment
        const { data: aptData } = await supabase
          .from('appointments')
          .select('*, profiles!appointments_doctor_id_fkey(full_name)')
          .eq('patient_id', user.id)
          .gte('scheduled_time', new Date().toISOString())
          .order('scheduled_time', { ascending: true })
          .limit(1)
          .maybeSingle();
        
        setAppointment(aptData);
      } catch (err) {
        console.error('Dashboard Data Fetch Error:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchDashboardData();
  }, []);

  const translations = {
    en: {
      welcome: "Welcome back,",
      subtitle: "Here is your health overview for today.",
      upcoming: "Upcoming Appointment",
      noApt: "No upcoming appointments",
      joinVideo: "Join Video Call",
      chatDoctor: "Chat with Doctor",
      aiSymptom: "AI Symptom Checker",
      aiDesc: "Analyze symptoms instantly.",
      checkNow: "Check Now",
      medReminders: "Medicine Reminders",
      takeDose: "Take Dose",
      records: "Recent Health Records",
      viewAll: "View All",
      prescriptions: "Prescriptions & Reports",
      orderMeds: "Order Medicines",
      findPharmacy: "Find nearest pharmacies",
      bookApt: "Book Appointment",
      emergency: "108 Emergency"
    },
    hi: {
      welcome: "वापसी पर स्वागत है,",
      subtitle: "यहाँ आज के लिए आपका स्वास्थ्य अवलोकन है।",
      upcoming: "आगामी नियुक्ति",
      noApt: "कोई आगामी नियुक्ति नहीं",
      joinVideo: "वीडियो कॉल से जुड़ें",
      chatDoctor: "डॉक्टर से बात करें",
      aiSymptom: "AI लक्षण चेकर",
      aiDesc: "तुरंत लक्षणों का विश्लेषण करें।",
      checkNow: "अभी जांचें",
      medReminders: "दवा अनुस्मारक",
      takeDose: "खुराक लें",
      records: "हाल के स्वास्थ्य रिकॉर्ड",
      viewAll: "सभी देखें",
      prescriptions: "नुस्खे और रिपोर्ट",
      orderMeds: "दवाइयां मंगाएं",
      findPharmacy: "निकटतम फार्मेसी खोजें",
      bookApt: "अपॉइंटमेंट बुक करें",
      emergency: "108 आपात स्थिति"
    },
    mr: {
      welcome: "परत आल्याबद्दल स्वागत आहे,",
      subtitle: "येथे आजसाठी आपला आरोग्य अहवाल आहे.",
      upcoming: "आगामी नियुक्ती",
      noApt: "कोणतीही आगामी नियुक्ती नाही",
      joinVideo: "व्हिडिओ कॉलमध्ये सामील व्हा",
      chatDoctor: "डॉक्टरांशी गप्पा मारा",
      aiSymptom: "AI लक्षण तपासक",
      aiDesc: "ताबडतोब लक्षणांचे विश्लेषण करा.",
      checkNow: "आता तपासा",
      medReminders: "औषध स्मरणपत्रे",
      takeDose: "डोस घ्या",
      records: "अलीकडील आरोग्य नोंदी",
      viewAll: "सर्व पहा",
      prescriptions: "प्रिस्क्रिप्शन आणि अहवाल",
      orderMeds: "औषधे मागवा",
      findPharmacy: "जवळचे फार्मसी शोधा",
      bookApt: "अपॉइंटमेंट बुक करा",
      emergency: "108 आणीबाणी"
    }
  };

  const t = translations[lang];

  return (
    <div className="fade-in" style={{ paddingBottom: '3rem' }}>
      
      {/* Header Profile Section */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem', flexWrap: 'wrap', gap: '1rem' }}>
        <div>
          <h1 className="page-title">{t.welcome} {profile?.full_name || 'User'}</h1>
          <p className="page-subtitle">{t.subtitle}</p>
        </div>
        <div style={{ display: 'flex', gap: '1rem' }}>
          <button className="btn btn-outline" style={{ background: 'var(--surface)' }}><Bell size={20} /> <span className="badge badge-danger" style={{marginLeft: '-10px', marginTop: '-10px', padding: '2px 6px'}}>2</span></button>
          <button onClick={() => navigate('/emergency')} className="btn btn-danger" style={{ fontWeight: 'bold' }}>
            <AlertCircle size={20} /> {t.emergency}
          </button>
        </div>
      </div>

      <div className="grid-2">
        {/* Left Column */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          
          {/* Upcoming Appointments Card */}
          <div className="card" style={{ background: appointment ? 'linear-gradient(135deg, var(--primary) 0%, var(--primary-dark) 100%)' : '#f8fafc', color: appointment ? 'white' : 'var(--text-secondary)', border: appointment ? 'none' : '1px dashed var(--border)', minHeight: '180px', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
            {appointment ? (
              <>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1.5rem' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', background: 'rgba(255,255,255,0.2)', padding: '0.25rem 0.75rem', borderRadius: 'var(--radius-full)', fontSize: '0.9rem', fontWeight: 'bold', color: 'white' }}>
                    <Calendar size={16} /> {t.upcoming}
                  </div>
                  <span style={{ fontWeight: 'bold', color: 'white' }}>{new Date(appointment.scheduled_time).toLocaleString([], { dateStyle: 'medium', timeStyle: 'short' })}</span>
                </div>
                
                <h2 style={{ fontSize: '1.5rem', marginBottom: '0.25rem', color: 'white' }}>{appointment.profiles?.full_name || 'Specialist'}</h2>
                <p style={{ opacity: 0.9, marginBottom: '1.5rem', color: 'white' }}>Village Health Network Consultation</p>
                
                <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
                  <button onClick={() => navigate('/consultation')} className="btn" style={{ background: 'white', color: 'var(--primary-dark)', flex: 1, padding: '0.75rem' }}>
                    <PhoneCall size={18} /> {t.joinVideo}
                  </button>
                  <button className="btn" style={{ background: 'rgba(255,255,255,0.2)', color: 'white', flex: 1, padding: '0.75rem' }}>
                    <MessageCircle size={18} /> {t.chatDoctor}
                  </button>
                </div>
              </>
            ) : (
              <div style={{ textAlign: 'center', padding: '2rem' }}>
                <Calendar size={40} style={{ margin: '0 auto 1rem', opacity: 0.3 }} />
                <p>{t.noApt}</p>
                <button onClick={() => navigate('/consultation')} className="btn btn-primary" style={{ marginTop: '1rem' }}>{t.bookApt}</button>
              </div>
            )}
          </div>

          {/* Quick Action Cards Grid */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
             
             {/* AI Symptom Checker */}
             <div onClick={() => navigate('/symptoms')} className="card card-interactive" style={{ textAlign: 'center', padding: '1.5rem 1rem' }}>
                <div style={{ background: 'var(--primary-light)', color: 'var(--primary-dark)', width: '48px', height: '48px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 1rem auto' }}>
                  <Stethoscope size={24} />
                </div>
                <h3 style={{ fontSize: '1rem', marginBottom: '0.25rem' }}>{t.aiSymptom}</h3>
                <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>{t.aiDesc}</p>
             </div>

             {/* Book Appointment Alternative */}
             <div onClick={() => navigate('/consultation')} className="card card-interactive" style={{ textAlign: 'center', padding: '1.5rem 1rem' }}>
                <div style={{ background: 'var(--secondary-light)', color: 'var(--secondary-dark)', width: '48px', height: '48px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 1rem auto' }}>
                  <Calendar size={24} />
                </div>
                <h3 style={{ fontSize: '1rem', marginBottom: '0.25rem' }}>{t.bookApt}</h3>
                <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>Top doctors near you</p>
             </div>

             {/* Order Medicines */}
             <div onClick={() => navigate('/patient-pharmacy')} className="card card-interactive" style={{ textAlign: 'center', padding: '1.5rem 1rem' }}>
                <div style={{ background: '#fef3c7', color: '#b45309', width: '48px', height: '48px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 1rem auto' }}>
                  <Pill size={24} />
                </div>
                <h3 style={{ fontSize: '1rem', marginBottom: '0.25rem' }}>{t.orderMeds}</h3>
                <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>{t.findPharmacy}</p>
             </div>

             {/* Health Records */}
             <div onClick={() => navigate('/records')} className="card card-interactive" style={{ textAlign: 'center', padding: '1.5rem 1rem' }}>
                <div style={{ background: 'var(--accent-light)', color: 'var(--accent)', width: '48px', height: '48px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 1rem auto' }}>
                  <FileText size={24} />
                </div>
                <h3 style={{ fontSize: '1rem', marginBottom: '0.25rem' }}>{t.records}</h3>
                <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>EHR & lab reports</p>
             </div>

          </div>
        </div>

        {/* Right Column */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
           
           {/* Medicine Reminders */}
           <div className="card">
             <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.25rem' }}>
               <h3 style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '1.1rem' }}>
                 <Clock color="var(--warning)" size={20} /> {t.medReminders}
               </h3>
               <span style={{ fontSize: '0.85rem', color: 'var(--primary)', fontWeight: 'bold', cursor: 'pointer' }}>+ Add</span>
             </div>
             
             <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '1rem', border: '1px solid var(--border)', borderRadius: 'var(--radius-md)', background: '#f8fafc' }}>
                   <div>
                     <p style={{ fontWeight: 'bold' }}>Paracetamol 500mg</p>
                     <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>After lunch • 2:00 PM</p>
                   </div>
                   <button className="btn btn-secondary" style={{ padding: '0.5rem 1rem' }}>{t.takeDose}</button>
                </div>
             </div>
           </div>

           {/* Health Records Mini-view */}
           <div className="card">
             <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.25rem' }}>
               <h3 style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '1.1rem' }}>
                 <FileText color="var(--accent)" size={20} /> {t.prescriptions}
               </h3>
               <span onClick={() => navigate('/records')} style={{ fontSize: '0.85rem', color: 'var(--primary)', fontWeight: 'bold', cursor: 'pointer' }}>{t.viewAll} <ChevronRight size={14} style={{display:'inline', verticalAlign:'middle'}}/></span>
             </div>
             
             <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', padding: '0.75rem', borderBottom: '1px solid var(--border-light)' }}>
                   <div style={{ background: 'var(--accent-light)', padding: '0.5rem', borderRadius: 'var(--radius-md)' }}>
                     <FileText size={20} color="var(--accent)" />
                   </div>
                   <div style={{ flex: 1 }}>
                     <p style={{ fontWeight: 'bold', fontSize: '0.9rem' }}>General Checkup E-Rx</p>
                     <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>Pending Sync • Oct 2023</p>
                   </div>
                </div>
             </div>
           </div>

        </div>
      </div>

    </div>
  );
}
