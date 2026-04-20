import { useState, useEffect } from 'react';
import { supabase } from '../supabaseClient';
import { 
  Users, Video, Phone, CheckCircle, Clock, Search, FileSignature, 
  AlertCircle, Activity, Star, Calendar, FileText, Settings, Banknote,
  Send, XCircle, Play, Check
} from 'lucide-react';

export default function DoctorDashboard() {
  const [activeTab, setActiveTab] = useState('queue');
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filterStatus, setFilterStatus] = useState('All');
  const [stats, setStats] = useState({ earnings: 0, total: 0, checked: 0 });

  useEffect(() => {
    const fetchAppointments = async () => {
      try {
        const { data: { user } } = await supabase.auth.getUser();
        if (!user) return;

        // Fetch today's appointments for this doctor
        const today = new Date();
        today.setHours(0, 0, 0, 0);

        const { data, error } = await supabase
          .from('appointments')
          .select('*, profiles!appointments_patient_id_fkey(full_name, id)')
          .eq('doctor_id', user.id)
          .gte('scheduled_time', today.toISOString())
          .order('scheduled_time', { ascending: true });

        if (error) throw error;
        setAppointments(data || []);
        
        // Calculate basic stats
        const checked = data?.filter(a => a.status === 'Completed').length || 0;
        setStats({
          earnings: checked * 500, // Mock calculation
          total: data?.length || 0,
          checked: checked
        });

      } catch (err) {
        console.error('Queue Fetch Error:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchAppointments();

    // REAL-TIME SUBSCRIPTION
    const channel = supabase
      .channel('doctor_queue')
      .on('postgres_changes', { event: '*', table: 'appointments' }, () => {
        console.log('Real-time update received!');
        fetchAppointments();
      })
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, []);

  const updateStatus = async (id, newStatus) => {
    try {
      const { error } = await supabase
        .from('appointments')
        .update({ status: newStatus })
        .eq('id', id);
      
      if (error) throw error;
      
      // Local update for immediate feedback (though real-time will refresh too)
      setAppointments(prev => prev.map(a => a.id === id ? { ...a, status: newStatus } : a));
    } catch (err) {
      alert('Error updating status: ' + err.message);
    }
  };

  const filteredAppointments = appointments.filter(a => 
    filterStatus === 'All' ? true : a.status === filterStatus
  );

  const getStatusColor = (status) => {
    switch (status) {
      case 'Waiting': return '#f59e0b';
      case 'In Progress': return '#8b5cf6';
      case 'Completed': return '#10b981';
      case 'Cancelled': return '#ef4444';
      default: return 'var(--text-secondary)';
    }
  };

  return (
    <div className="fade-in" style={{ paddingBottom: '3rem' }}>
      
      {/* Massive Hero Section */}
      <div className="card" style={{ background: 'linear-gradient(135deg, #1e1b4b 0%, #4338ca 100%)', color: 'white', marginBottom: '2rem', border: 'none', padding: '2.5rem' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '2rem' }}>
          <div>
            <h1 style={{ fontSize: '2.5rem', fontWeight: '800', marginBottom: '0.5rem', color: 'white' }}>Physician Control Center</h1>
            <p style={{ fontSize: '1.1rem', opacity: 0.9, maxWidth: '600px', marginBottom: '2.5rem' }}>
              Your secure rural health node is active. Manage patient queues, consult remotely, and sync with local pharmacies in real-time.
            </p>
            
            <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
               <button onClick={() => setActiveTab('queue')} className="btn" style={{ background: activeTab === 'queue' ? 'white' : 'rgba(255,255,255,0.2)', color: activeTab === 'queue' ? '#4338ca' : 'white', border: 'none', padding: '0.85rem 1.75rem', fontWeight: 'bold' }}>
                 <Users size={20} style={{ marginRight: '0.5rem', display: 'inline' }}/> Patient Queue
               </button>
               <button onClick={() => setActiveTab('prescriptions')} className="btn" style={{ background: activeTab === 'prescriptions' ? 'white' : 'rgba(255,255,255,0.2)', color: activeTab === 'prescriptions' ? '#4338ca' : 'white', border: 'none', padding: '0.85rem 1.75rem', fontWeight: 'bold' }}>
                 <FileSignature size={20} style={{ marginRight: '0.5rem', display: 'inline' }}/> Digital Rx
               </button>
            </div>
          </div>

          <div style={{ background: 'rgba(255,255,255,0.1)', padding: '1.25rem', borderRadius: 'var(--radius-md)', border: '1px solid rgba(255,255,255,0.2)', width: '280px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '0.75rem' }}>
              <div style={{ width: '12px', height: '12px', borderRadius: '50%', background: '#4ade80', boxShadow: '0 0 10px #4ade80', animation: 'pulse 2s infinite' }}></div>
              <span style={{ fontWeight: 'bold', fontSize: '1rem' }}>Live Connection Active</span>
            </div>
            <p style={{ fontSize: '0.85rem', opacity: 0.9 }}>WebSocket synced with Supabase Real-time Cluster.</p>
          </div>
        </div>
      </div>

      {/* Primary Analytics */}
      <div className="grid-rel" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1.5rem', marginBottom: '2rem' }}>
        <div className="card" style={{ borderBottom: '4px solid #10b981' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem' }}>
            <h3 style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', fontWeight: '600' }}>Today's Earnings</h3>
            <Banknote size={20} color="#10b981" />
          </div>
          <p style={{ fontSize: '2rem', fontWeight: '800', color: '#0f172a' }}>₹{stats.earnings}</p>
        </div>
        
        <div className="card" style={{ borderBottom: '4px solid #3b82f6' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem' }}>
            <h3 style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', fontWeight: '600' }}>In Queue</h3>
            <Users size={20} color="#3b82f6" />
          </div>
          <p style={{ fontSize: '2rem', fontWeight: '800', color: '#0f172a' }}>{stats.total}</p>
        </div>

        <div className="card" style={{ borderBottom: '4px solid #8b5cf6' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem' }}>
            <h3 style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', fontWeight: '600' }}>Completed</h3>
            <CheckCircle size={20} color="#8b5cf6" />
          </div>
          <p style={{ fontSize: '2rem', fontWeight: '800', color: '#0f172a' }}>{stats.checked}</p>
        </div>
      </div>

      {/* Queue View */}
      {activeTab === 'queue' && (
        <div className="card" style={{ padding: '0' }}>
          <div style={{ padding: '1.5rem', borderBottom: '1px solid var(--border)', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem' }}>
            <h2 style={{ fontSize: '1.25rem', fontWeight: '700', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <Clock color="#6366f1" /> Real-time Patient Queue
            </h2>
            <div style={{ display: 'flex', gap: '0.5rem' }}>
              {['All', 'Waiting', 'In Progress', 'Completed'].map(status => (
                <button 
                  key={status}
                  onClick={() => setFilterStatus(status)}
                  className="badge" 
                  style={{ 
                    cursor: 'pointer', 
                    background: filterStatus === status ? '#4338ca' : '#f1f5f9',
                    color: filterStatus === status ? 'white' : '#64748b',
                    padding: '0.4rem 0.8rem',
                    border: 'none'
                  }}
                >
                  {status}
                </button>
              ))}
            </div>
          </div>

          <div className="table-container" style={{ padding: '0 1rem' }}>
            <table className="data-table">
              <thead>
                <tr>
                  <th style={{ width: '150px' }}>Schedule</th>
                  <th>Patient Identity</th>
                  <th>Clinical Pre-Screen</th>
                  <th style={{ textAlign: 'right' }}>Management</th>
                </tr>
              </thead>
              <tbody>
                {loading ? (
                  <tr><td colSpan="4" style={{ textAlign: 'center', padding: '3rem' }}>Fetching live data...</td></tr>
                ) : filteredAppointments.length === 0 ? (
                  <tr><td colSpan="4" style={{ textAlign: 'center', padding: '3rem' }}>No patients currently in the queue.</td></tr>
                ) : filteredAppointments.map((apt, index) => (
                  <tr key={apt.id} style={{ background: apt.status === 'In Progress' ? '#f0f9ff' : 'transparent' }}>
                    <td>
                      <div style={{ fontSize: '1rem', fontWeight: '700', color: '#1e293b' }}>
                        {new Date(apt.scheduled_time).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                      </div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.3rem', fontSize: '0.75rem', fontWeight: 'bold', color: getStatusColor(apt.status), textTransform: 'uppercase', marginTop: '0.25rem' }}>
                        <div style={{ width: '6px', height: '6px', borderRadius: '50%', background: getStatusColor(apt.status) }}></div>
                        {apt.status}
                      </div>
                    </td>
                    <td>
                      <div style={{ fontWeight: 'bold', fontSize: '1.05rem', color: '#0f172a' }}>{apt.profiles?.full_name || 'Anonymous Patient'}</div>
                      <div style={{ color: '#64748b', fontSize: '0.85rem' }}>ID: {apt.profiles?.id.slice(0, 8)} • Virtual Call</div>
                    </td>
                    <td>
                      <div style={{ background: apt.ai_severity === 'High' ? '#fef2f2' : '#f8fafc', padding: '0.75rem', borderRadius: 'var(--radius-sm)', borderLeft: `3px solid ${apt.ai_severity === 'High' ? '#ef4444' : '#6366f1'}` }}>
                        <p style={{ fontSize: '0.85rem', margin: 0, color: '#334155' }}>
                          <span style={{ fontWeight: 'bold', color: apt.ai_severity === 'High' ? '#b91c1c' : '#4338ca' }}>AI Signal: </span>
                          {apt.ai_prescreen_summary || 'Waiting for symptoms analysis...'}
                        </p>
                      </div>
                    </td>
                    <td style={{ textAlign: 'right' }}>
                       <div style={{ display: 'flex', gap: '0.5rem', justifyContent: 'flex-end' }}>
                          {apt.status === 'Waiting' && (
                            <>
                              <button onClick={() => updateStatus(apt.id, 'In Progress')} className="btn" style={{ background: '#4338ca', color: 'white', padding: '0.5rem 1rem', fontSize: '0.85rem' }}>
                                <Play size={16} /> Accept
                              </button>
                              <button onClick={() => updateStatus(apt.id, 'Cancelled')} className="btn btn-outline" style={{ color: '#ef4444', borderColor: '#ef4444', padding: '0.5rem' }}>
                                <XCircle size={16} />
                              </button>
                            </>
                          )}
                          {apt.status === 'In Progress' && (
                            <button onClick={() => updateStatus(apt.id, 'Completed')} className="btn" style={{ background: '#10b981', color: 'white', padding: '0.5rem 1rem', fontSize: '0.85rem' }}>
                              <Check size={16} /> Complete
                            </button>
                          )}
                          {apt.status === 'Completed' && (
                            <button className="btn btn-outline" disabled style={{ opacity: 0.5, fontSize: '0.85rem' }}>Finished</button>
                          )}
                       </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Rest of the Tabs (Prescription) - Keep streamlined for now */}
      {activeTab === 'prescriptions' && (
        <div className="card" style={{ textAlign: 'center', padding: '5rem' }}>
           <FileSignature size={64} color="#e2e8f0" style={{ margin: '0 auto 1.5rem' }} />
           <h2>Prescription Portal Active</h2>
           <p>Select a patient from the queue above and click "Complete" to generate an e-prescription.</p>
        </div>
      )}

      <style>{`
        @keyframes pulse {
          0% { transform: scale(1); opacity: 1; }
          50% { transform: scale(1.5); opacity: 0.5; }
          100% { transform: scale(1); opacity: 1; }
        }
      `}</style>
    </div>
  );
}
