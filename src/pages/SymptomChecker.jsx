import { useState } from 'react';
import { 
  Stethoscope, 
  Activity, 
  AlertTriangle, 
  Thermometer, 
  Search, 
  Mic, 
  CheckCircle,
  Clock,
  UserCircle,
  Video,
  Phone,
  MessageSquare,
  Pill,
  Store,
  ChevronRight,
  Info
} from 'lucide-react';

export default function SymptomChecker() {
  const [symptoms, setSymptoms] = useState('');
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [results, setResults] = useState(null);

  const analyzeSymptoms = (e) => {
    e.preventDefault();
    if (!symptoms.trim()) return;

    setIsAnalyzing(true);
    setResults(null);

    // AI Engine Simulation
    setTimeout(() => {
      const text = symptoms.toLowerCase();
      
      let severity = 'Low';
      let conditions = ['Viral Infection', 'Common Cold'];
      let specialist = 'General Physician';
      let medicines = [
        { name: 'Paracetamol 500mg', dose: '1 tablet after meals (SOS for fever)' },
        { name: 'Cetirizine 10mg', dose: '1 tablet at bed time (for cold/allergy)' }
      ];

      // Smart Inference logic based on inputs
      if (text.includes('chest') || text.includes('breath') || text.includes('heart')) {
        severity = 'High';
        conditions = ['Cardiovascular Event Risk', 'Severe Respiratory Infection'];
        specialist = 'Cardiologist / Pulmonologist';
        medicines = []; // No OTC for high severity
      } else if (text.includes('stomach') || text.includes('vomit') || text.includes('diarrhea')) {
        severity = 'Medium';
        conditions = ['Food Poisoning', 'Gastroenteritis'];
        specialist = 'Gastroenterologist';
        medicines = [
          { name: 'ORS Powder', dose: 'Mix in 1L water, sip continuously' },
          { name: 'Ondansetron 4mg', dose: '1 tablet for severe vomiting' }
        ];
      }

      setResults({
        severity,
        conditions,
        specialist,
        medicines,
        doctors: [
          { id: 1, name: 'Dr. R.K. Sharma', rating: 4.8, available: 'Available in 10 mins', type: specialist },
          { id: 2, name: 'Dr. Anjali Desai', rating: 4.9, available: 'Available in 30 mins', type: specialist }
        ],
        pharmacies: [
          { id: 1, name: 'Apollo Pharmacy', distance: '1.2 km', stock: 'In Stock' },
          { id: 2, name: 'Sanjeevni Medicos', distance: '2.5 km', stock: 'Low Stock' }
        ]
      });
      setIsAnalyzing(false);
    }, 2500);
  };

  return (
    <div style={{ maxWidth: '1200px', margin: '0 auto', animate: 'fadeInSlideUp 0.5s fade-in' }}>
      
      {/* Header */}
      <div className="page-header text-center" style={{ textAlign: 'center', marginBottom: '3rem' }}>
        <div style={{ display: 'inline-flex', padding: '1.25rem', background: 'var(--primary-light)', borderRadius: 'var(--radius-full)', marginBottom: '1.5rem', boxShadow: 'var(--shadow-md)' }}>
           <Activity size={40} color="var(--primary-dark)" />
        </div>
        <h1 className="page-title">AI Symptom Assistant</h1>
        <p className="page-subtitle" style={{ maxWidth: '600px', margin: '0 auto' }}>Describe what you are feeling, and our smart AI will generate potential conditions, connect you to relevant doctors, and locate nearby medicine.</p>
      </div>

      {/* Input Section */}
      <div className="card" style={{ maxWidth: '800px', margin: '0 auto 3rem auto', padding: '2rem 2.5rem', borderTop: '4px solid var(--primary)' }}>
        <form onSubmit={analyzeSymptoms}>
          <div style={{ position: 'relative', marginBottom: '1.5rem' }}>
            <textarea 
              value={symptoms}
              onChange={(e) => setSymptoms(e.target.value)}
              placeholder="E.g., I have been having a high fever for 3 days along with severe body ache and a dry cough..."
              className="form-control"
              style={{ minHeight: '140px', padding: '1.5rem', fontSize: '1.1rem', resize: 'vertical' }}
            />
            <button type="button" style={{ position: 'absolute', bottom: '1.5rem', right: '1.5rem', background: 'var(--background)', border: '1px solid var(--border)', borderRadius: '50%', width: '48px', height: '48px', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', transition: 'var(--transition)' }} title="Use Voice Input">
              <Mic size={24} color="var(--primary)" />
            </button>
          </div>
          <button type="submit" className="btn btn-primary btn-large" disabled={isAnalyzing || !symptoms.trim()} style={{ width: '100%', fontSize: '1.1rem' }}>
            {isAnalyzing ? (
              <span style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                <Activity className="spin-slow" size={24} /> Processing Smart Analysis...
              </span>
            ) : (
              <span style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                <Search size={24} /> Analyze Symptoms
              </span>
            )}
          </button>
        </form>
      </div>

      {/* Results Section */}
      {results && (
        <div className="fade-in delay-1" style={{ display: 'flex', flexDirection: 'column', gap: '2.5rem' }}>
          
          {/* Top Info Banner - Severity Driven */}
          {results.severity === 'High' ? (
            <div style={{ background: 'var(--danger-light)', borderLeft: '6px solid var(--danger)', padding: '1.5rem', borderRadius: 'var(--radius-md)', display: 'flex', alignItems: 'center', justifyContent: 'space-between', boxShadow: 'var(--shadow-md)' }}>
              <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
                <AlertTriangle size={36} color="var(--danger)" />
                <div>
                  <h3 style={{ color: 'var(--danger)', fontSize: '1.25rem', fontWeight: '700' }}>Critical Symptoms Detected</h3>
                  <p style={{ color: '#991b1b', fontWeight: '500' }}>Please seek emergency medical attention immediately.</p>
                </div>
              </div>
              <button className="btn btn-danger" style={{ padding: '0.75rem 2rem' }}><Phone size={18}/> Call 108 Now</button>
            </div>
          ) : (
             <div style={{ background: '#fef2f2', borderLeft: '6px solid var(--warning)', padding: '1.5rem', borderRadius: 'var(--radius-md)', display: 'flex', alignItems: 'start', gap: '1rem' }}>
                <Info size={24} color="var(--warning)" style={{ flexShrink: 0, marginTop: '2px' }} />
                <div>
                  <h4 style={{ color: '#9a3412', fontWeight: '700', marginBottom: '0.25rem' }}>AI-Assisted Guidance Only</h4>
                  <p style={{ color: '#c2410c', fontSize: '0.9rem' }}>This is an AI-generated assessment and does not govern a final medical diagnosis. Please consult the recommended doctors below for accurate confirmation.</p>
                </div>
             </div>
          )}

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 2fr', gap: '2rem' }}>
            
            {/* Left Column: Diagnostics */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
              <div className="card">
                <h3 style={{ fontSize: '1.25rem', marginBottom: '1.5rem', color: 'var(--text-primary)', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <Thermometer color="var(--accent)" /> AI Diagnosis
                </h3>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingBottom: '1rem', borderBottom: '1px solid var(--border-light)' }}>
                     <span style={{ color: 'var(--text-secondary)' }}>Severity Level</span>
                     <span className={`badge ${results.severity === 'High' ? 'badge-danger' : results.severity === 'Medium' ? 'badge-warning' : 'badge-success'}`} style={{ fontSize: '1rem' }}>
                       {results.severity}
                     </span>
                  </div>
                  <div>
                    <span style={{ color: 'var(--text-secondary)', display: 'block', marginBottom: '0.5rem' }}>Possible Conditions</span>
                    <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                      {results.conditions.map((cond, i) => (
                        <li key={i} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontWeight: '600', color: 'var(--text-primary)' }}>
                          <CheckCircle size={16} color="var(--secondary)" /> {cond}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>

              {/* Medicines Box */}
              {results.medicines.length > 0 && (
                <div className="card" style={{ borderTop: '4px solid var(--secondary)' }}>
                   <h3 style={{ fontSize: '1.25rem', marginBottom: '1.5rem', color: 'var(--text-primary)', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <Pill color="var(--secondary)" /> Suggested OTC Medicines
                   </h3>
                   <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                     {results.medicines.map((med, i) => (
                       <div key={i} style={{ background: 'var(--background)', padding: '1rem', borderRadius: 'var(--radius-sm)' }}>
                         <div style={{ fontWeight: '700', color: 'var(--text-primary)', marginBottom: '0.25rem' }}>{med.name}</div>
                         <div style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>{med.dose}</div>
                       </div>
                     ))}
                   </div>
                   <div style={{ marginTop: '1.5rem', textAlign: 'center' }}>
                      <button className="btn btn-outline" style={{ width: '100%', borderColor: 'var(--secondary)', color: 'var(--secondary)' }}>
                        Order these Medicines
                      </button>
                   </div>
                </div>
              )}
            </div>

            {/* Right Column: Actions (Doctors & Pharmacy) */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
              
             <div className="card" style={{ borderTop: '4px solid #8b5cf6', boxShadow: 'var(--shadow-lg)' }}>
                 <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
                   <h3 style={{ fontSize: '1.25rem', color: 'var(--text-primary)', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <UserCircle color="#8b5cf6" /> Immediate Consultation
                   </h3>
                   <span className="badge badge-info" style={{ background: '#ede9fe', color: '#8b5cf6' }}>Live Doctor Available</span>
                 </div>
                 
                 <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
                    <p style={{ color: 'var(--text-secondary)', marginBottom: '1.5rem' }}>Based on your {results.severity} severity symptoms, we have a {results.specialist} ready to assist you right now.</p>
                    
                    <button className="btn" style={{ background: '#8b5cf6', color: 'white', fontSize: '1.25rem', padding: '1.25rem 2rem', width: '100%', boxShadow: '0 10px 25px -5px rgba(139, 92, 246, 0.4)', borderRadius: 'var(--radius-lg)' }}>
                      Consult Now — 1 Click Connect
                    </button>
                 </div>
                 
                 <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '1rem' }}>
                   <button className="btn btn-outline" style={{ borderColor: '#8b5cf6', color: '#8b5cf6', flexDirection: 'column', padding: '1rem', gap: '0.5rem' }}>
                     <Video size={24} />
                     <span style={{ fontSize: '0.85rem' }}>Video Call</span>
                   </button>
                   <button className="btn btn-outline" style={{ borderColor: '#8b5cf6', color: '#8b5cf6', flexDirection: 'column', padding: '1rem', gap: '0.5rem' }}>
                     <Phone size={24} />
                     <span style={{ fontSize: '0.85rem' }}>Audio Call</span>
                   </button>
                   <button className="btn btn-outline" style={{ borderColor: '#8b5cf6', color: '#8b5cf6', flexDirection: 'column', padding: '1rem', gap: '0.5rem' }}>
                     <MessageSquare size={24} />
                     <span style={{ fontSize: '0.85rem' }}>Chat</span>
                   </button>
                 </div>

                 <div style={{ marginTop: '2rem', paddingTop: '1.5rem', borderTop: '1px solid var(--border-light)' }}>
                   <h4 style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '1rem' }}>Or choose a specific specialist</h4>
                   <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                     {results.doctors.map(doc => (
                       <div key={doc.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '1rem', border: '1px solid var(--border)', borderRadius: 'var(--radius-md)', background: 'var(--background)' }}>
                         <div>
                           <div style={{ fontWeight: '700', color: 'var(--text-primary)' }}>{doc.name}</div>
                           <div style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>⭐ {doc.rating} • {doc.available}</div>
                         </div>
                         <button className="btn btn-outline" style={{ padding: '0.5rem 1rem', fontSize: '0.85rem', borderColor: '#8b5cf6', color: '#8b5cf6' }}>Book</button>
                       </div>
                     ))}
                   </div>
                 </div>
              </div>

              <div className="card">
                <h3 style={{ fontSize: '1.25rem', marginBottom: '1.5rem', color: 'var(--text-primary)', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <Store color="var(--primary)" /> Nearby Pharmacy Stock
                </h3>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                  {results.pharmacies.map(pharm => (
                    <div key={pharm.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingBottom: '1rem', borderBottom: '1px solid var(--border-light)' }}>
                      <div>
                        <div style={{ fontWeight: '600' }}>{pharm.name}</div>
                        <div style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>{pharm.distance} away</div>
                      </div>
                      <div style={{ textAlign: 'right' }}>
                        <div style={{ fontSize: '0.85rem', fontWeight: '600', color: pharm.stock === 'In Stock' ? 'var(--secondary)' : 'var(--warning)', marginBottom: '0.5rem' }}>{pharm.stock}</div>
                        <button style={{ background: 'none', border: 'none', color: 'var(--primary)', fontWeight: '600', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                          Reserve <ChevronRight size={16} />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

            </div>

          </div>
        </div>
      )}

      <style>{`
        .spin-slow { animation: spin 2s linear infinite; }
      `}</style>
    </div>
  );
}
