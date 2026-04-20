import { useState } from 'react';
import { 
  Video, 
  Phone, 
  MessageSquare, 
  UserCircle,
  CalendarCheck,
  Search,
  Clock,
  Filter
} from 'lucide-react';

export default function DoctorConsultation() {
  const [activeTab, setActiveTab] = useState('instant');

  const doctors = [
    { id: 1, name: 'Dr. R.K. Sharma', specialty: 'General Physician', rating: '4.8', available: 'Available Now' },
    { id: 2, name: 'Dr. Anjali Desai', specialty: 'General Physician', rating: '4.9', available: 'Available in 10m' },
    { id: 3, name: 'Dr. Vivek Singh', specialty: 'Pediatrician', rating: '4.7', available: 'Available Now' },
  ];

  return (
    <div className="fade-in" style={{ maxWidth: '1200px', margin: '0 auto' }}>
      
      {/* Page Header */}
      <div className="page-header text-center" style={{ textAlign: 'center', marginBottom: '3rem' }}>
        <h1 className="page-title">Doctor Consultation</h1>
        <p className="page-subtitle">Connect with top healthcare professionals immediately.</p>
      </div>

      <div style={{ display: 'flex', gap: '1rem', marginBottom: '2rem', background: 'var(--surface)', padding: '0.5rem', borderRadius: 'var(--radius-full)', maxWidth: '400px', margin: '0 auto 3rem auto', boxShadow: 'var(--shadow-sm)' }}>
        <button 
          onClick={() => setActiveTab('instant')}
          style={{ flex: 1, background: activeTab === 'instant' ? 'var(--primary)' : 'transparent', color: activeTab === 'instant' ? 'white' : 'var(--text-secondary)', border: 'none', borderRadius: 'var(--radius-full)', padding: '0.75rem', fontWeight: '600', cursor: 'pointer', transition: 'var(--transition)' }}
        >
          Instant Connect
        </button>
        <button 
          onClick={() => setActiveTab('schedule')}
          style={{ flex: 1, background: activeTab === 'schedule' ? 'var(--primary)' : 'transparent', color: activeTab === 'schedule' ? 'white' : 'var(--text-secondary)', border: 'none', borderRadius: 'var(--radius-full)', padding: '0.75rem', fontWeight: '600', cursor: 'pointer', transition: 'var(--transition)' }}
        >
          Book Appointment
        </button>
      </div>

      {activeTab === 'instant' ? (
        <div className="grid-2">
          
          {/* Main Action Card */}
          <div className="card fade-in delay-1" style={{ display: 'flex', flexDirection: 'column', gap: '2rem', borderTop: '4px solid var(--primary)', alignSelf: 'start', position: 'sticky', top: '100px' }}>
            <div style={{ textAlign: 'center', marginBottom: '1rem' }}>
              <div style={{ display: 'inline-flex', padding: '1.5rem', background: 'var(--primary-light)', borderRadius: 'var(--radius-full)', marginBottom: '1.5rem' }}>
                <Phone size={48} color="var(--primary-dark)" />
              </div>
              <h2 style={{ fontSize: '1.75rem', color: 'var(--text-primary)', marginBottom: '0.5rem', fontWeight: '700' }}>Talk to a Doctor Now</h2>
              <p style={{ color: 'var(--text-secondary)' }}>Our routing system will connect you to the first available General Physician within 60 seconds.</p>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <button className="btn btn-primary btn-large" style={{ display: 'flex', justifyContent: 'center', gap: '1rem', background: '#e0f2fe', color: '#0284c7', boxShadow: 'none', border: '2px solid var(--primary)' }}>
                <Video size={24} /> Connect via Video Call
              </button>
              <button className="btn btn-primary btn-large" style={{ display: 'flex', justifyContent: 'center', gap: '1rem', background: 'var(--primary)', color: 'white' }}>
                <Phone size={24} /> Connect via Audio Call
              </button>
              <button className="btn btn-outline btn-large" style={{ display: 'flex', justifyContent: 'center', gap: '1rem' }}>
                <MessageSquare size={24} /> Start a Secure Chat
              </button>
            </div>
            
            <div style={{ textAlign: 'center', fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
              Estimated wait time: <span style={{ fontWeight: '700', color: 'var(--primary)' }}>Less than 1 minute</span>
            </div>
          </div>

          {/* Available Doctors List */}
          <div className="fade-in delay-2" style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.5rem' }}>
              <h3 style={{ fontSize: '1.25rem', color: 'var(--text-primary)' }}>Available Specialists</h3>
              <button className="btn btn-outline" style={{ padding: '0.5rem 1rem', fontSize: '0.85rem' }}><Filter size={16}/> Filter</button>
            </div>

            {doctors.map(doc => (
              <div key={doc.id} className="card card-interactive" style={{ padding: '1.5rem', display: 'flex', gap: '1.5rem', alignItems: 'center' }}>
                <div style={{ width: '64px', height: '64px', background: 'var(--border-light)', borderRadius: 'var(--radius-md)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <UserCircle size={40} color="var(--text-secondary)" />
                </div>
                
                <div style={{ flex: 1 }}>
                  <h4 style={{ fontSize: '1.15rem', fontWeight: '700', color: 'var(--text-primary)' }}>{doc.name}</h4>
                  <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', marginBottom: '0.5rem' }}>{doc.specialty}</p>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                    <span style={{ display: 'flex', alignItems: 'center', gap: '0.25rem', fontSize: '0.85rem', color: '#b45309', fontWeight: '600' }}>⭐ {doc.rating}</span>
                    <span style={{ display: 'flex', alignItems: 'center', gap: '0.25rem', fontSize: '0.85rem', color: 'var(--secondary-dark)' }}><Clock size={14}/> {doc.available}</span>
                  </div>
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                  <button className="btn" style={{ padding: '0.5rem', background: '#e0f2fe', color: '#0284c7' }} title="Video Call"><Video size={18} /></button>
                  <button className="btn btn-primary" style={{ padding: '0.5rem' }} title="Audio Call"><Phone size={18} /></button>
                </div>
              </div>
            ))}
          </div>

        </div>
      ) : (
        <div className="card fade-in" style={{ textAlign: 'center', padding: '4rem 2rem' }}>
          <CalendarCheck size={64} color="var(--border)" style={{ margin: '0 auto 1.5rem auto' }} />
          <h2 style={{ fontSize: '1.5rem', color: 'var(--text-primary)', marginBottom: '1rem' }}>Schedule an Appointment</h2>
          <p style={{ color: 'var(--text-secondary)', maxWidth: '500px', margin: '0 auto 2rem auto' }}>Browse our directory of verified specialists and choose a time that works best for you and your family.</p>
          
          <div style={{ display: 'flex', maxWidth: '600px', margin: '0 auto', gap: '1rem' }}>
            <div style={{ position: 'relative', flex: 1 }}>
              <div style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-secondary)' }}><Search size={20} /></div>
              <input type="text" className="form-control" placeholder="Search by name, specialty, or condition..." style={{ paddingLeft: '3rem', width: '100%', marginBottom: 0 }} />
            </div>
            <button className="btn btn-primary" style={{ shrink: 0 }}>Search Doctors</button>
          </div>
        </div>
      )}
    </div>
  );
}
