import { useState } from 'react';
import { useOutletContext } from 'react-router-dom';
import { 
  User, ShieldCheck, FileText, Activity, Link as LinkIcon, 
  Lock, Download, Plus, Droplets, Calendar, HeartPulse, Edit3, X, Save
} from 'lucide-react';

export default function HealthRecords() {
  const { lang } = useOutletContext() || { lang: 'en' };
  const [activeTab, setActiveTab] = useState('profile');
  const [isEditing, setIsEditing] = useState(false);

  // Profile Form State
  const [profileData, setProfileData] = useState({
    name: 'Aman Kumar',
    dob: '1995-08-15',
    bloodGroup: 'O+ Positive',
    allergies: 'Penicillin, Dust & Pollen',
    conditions: 'Mild Asthma'
  });

  const translations = {
    en: {
      title: "Patient Profile & Records",
      profile: "Personal Profile",
      records: "Health Records",
      blockchain: "Blockchain verification active. All records are cryptographically secured.",
      name: "Patient Name",
      id: "ABHA / Health ID",
      dob: "Date of Birth",
      blood: "Blood Group",
      allergies: "Known Allergies",
      history: "Medical History",
      conditions: "Chronic Conditions",
      addRecord: "Upload New Record",
      docName: "Document Name",
      date: "Date",
      provider: "Provider",
      networkStatus: "Network Status",
      action: "Action",
      verified: "Verified",
      txHash: "Tx Hash",
      download: "Download",
      editProfile: "Edit Profile",
      saveChanges: "Save Changes",
      cancel: "Cancel"
    },
    hi: {
      title: "रोगी प्रोफ़ाइल और रिकॉर्ड",
      profile: "व्यक्तिगत प्रोफ़ाइल",
      records: "स्वास्थ्य रिकॉर्ड",
      blockchain: "ब्लॉकचेन सत्यापन सक्रिय है। सभी रिकॉर्ड क्रिप्टोग्राफ़िक रूप से सुरक्षित हैं।",
      name: "रोगी का नाम",
      id: "आभा / स्वास्थ्य आईडी",
      dob: "जन्म तिथि",
      blood: "रक्त समूह",
      allergies: "ज्ञात एलर्जी",
      history: "चिकित्सकीय इतिहास",
      conditions: "पुरानी बीमारियाँ",
      addRecord: "नया रिकॉर्ड अपलोड करें",
      docName: "दस्तावेज़ का नाम",
      date: "तारीख",
      provider: "प्रदाता",
      networkStatus: "नेटवर्क स्थिति",
      action: "कार्य",
      verified: "सत्यापित",
      txHash: "Tx हैश",
      download: "डाउनलोड",
      editProfile: "प्रोफ़ाइल संपादित करें",
      saveChanges: "परिवर्तन सहेजें",
      cancel: "रद्द करें"
    },
    mr: {
      title: "रुग्ण प्रोफाइल आणि नोंदी",
      profile: "वैयक्तिक प्रोफाइल",
      records: "आरोग्य नोंदी",
      blockchain: "ब्लॉकचेन पडताळणी सक्रिय. सर्व नोंदी क्रिप्टोग्राफिक पद्धतीने सुरक्षित आहेत.",
      name: "रुग्णाचे नाव",
      id: "आभा / आरोग्य आयडी",
      dob: "जन्म तारीख",
      blood: "रक्तगट",
      allergies: "ज्ञात ऍलर्जी",
      history: "वैद्यकीय इतिहास",
      conditions: "जुनाट आजार",
      addRecord: "नवीन रेकॉर्ड अपलोड करा",
      docName: "दस्तऐवजाचे नाव",
      date: "तारीख",
      provider: "प्रदाता",
      networkStatus: "नेटवर्क स्थिती",
      action: "कृती",
      verified: "सत्यापित",
      txHash: "Tx हॅश",
      download: "डाउनलोड",
      editProfile: "प्रोफाइल संपादित करा",
      saveChanges: "बदल जतन करा",
      cancel: "रद्द करा"
    }
  };

  const t = translations[lang];

  const mockRecords = [
    { id: 1, name: "Consultation E-Prescription", date: "Oct 10, 2023", provider: "Dr. Ramesh Sharma", hash: "0x8F9a...2B4c", status: "Verified" },
    { id: 2, name: "Complete Blood Count (CBC)", date: "Sep 25, 2023", provider: "City Central Diagnostic", hash: "0x3D1e...9A8f", status: "Verified" },
    { id: 3, name: "COVID-19 Vaccination Cert", date: "Jan 12, 2022", provider: "Govt Hospital Network", hash: "0x7C2b...4E1d", status: "Verified" },
  ];

  const handleSave = () => {
    // API mock logic would go here
    setIsEditing(false);
  };

  return (
    <div className="fade-in" style={{ paddingBottom: '3rem' }}>
      
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem', flexWrap: 'wrap', gap: '1rem' }}>
        <div>
          <h1 className="page-title">{t.title}</h1>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', background: '#ecfdf5', color: '#059669', padding: '0.5rem 1rem', borderRadius: 'var(--radius-full)', fontSize: '0.9rem', marginTop: '0.5rem' }}>
            <ShieldCheck size={18} /> {t.blockchain}
          </div>
        </div>
      </div>

      <div style={{ display: 'flex', gap: '1rem', marginBottom: '2rem' }}>
        <button 
          onClick={() => setActiveTab('profile')} 
          className="btn" 
          style={{ background: activeTab === 'profile' ? 'var(--primary)' : 'white', color: activeTab === 'profile' ? 'white' : 'var(--text-secondary)', border: `1px solid ${activeTab === 'profile' ? 'var(--primary)' : 'var(--border)'}` }}
        >
          <User size={18} /> {t.profile}
        </button>
        <button 
          onClick={() => setActiveTab('records')} 
          className="btn" 
          style={{ background: activeTab === 'records' ? 'var(--primary)' : 'white', color: activeTab === 'records' ? 'white' : 'var(--text-secondary)', border: `1px solid ${activeTab === 'records' ? 'var(--primary)' : 'var(--border)'}` }}
        >
          <FileText size={18} /> {t.records}
        </button>
      </div>

      {activeTab === 'profile' && (
        <div className="grid-2">
           <div className="card" style={{ borderTop: '4px solid var(--primary)' }}>
              
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '2rem' }}>
                 <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
                    <div style={{ background: 'var(--primary-light)', padding: '1.5rem', borderRadius: '50%' }}>
                      <User size={48} color="var(--primary-dark)" />
                    </div>
                    <div>
                      {isEditing ? (
                        <input type="text" className="form-control" value={profileData.name} onChange={(e) => setProfileData({...profileData, name: e.target.value})} style={{ padding: '0.5rem', marginBottom: '0.5rem', fontSize: '1.25rem', fontWeight: 'bold' }} />
                      ) : (
                        <h2 style={{ fontSize: '1.5rem', marginBottom: '0.25rem' }}>{profileData.name}</h2>
                      )}
                      <p style={{ color: 'var(--text-secondary)' }}>{t.id}: 14-8854-9902-1245</p>
                    </div>
                 </div>
                 
                 {!isEditing ? (
                   <button onClick={() => setIsEditing(true)} className="btn btn-outline" style={{ padding: '0.5rem 1rem' }}>
                     <Edit3 size={16} /> {t.editProfile}
                   </button>
                 ) : (
                   <div style={{ display: 'flex', gap: '0.5rem' }}>
                     <button onClick={() => setIsEditing(false)} className="btn btn-outline" style={{ padding: '0.5rem', color: 'var(--text-secondary)' }}>
                       <X size={16} />
                     </button>
                     <button onClick={handleSave} className="btn btn-primary" style={{ padding: '0.5rem 1rem' }}>
                       <Save size={16} /> {t.saveChanges}
                     </button>
                   </div>
                 )}
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
                 <div>
                   <p style={{ color: 'var(--text-secondary)', fontSize: '0.85rem', marginBottom: '0.25rem' }}>{t.dob}</p>
                   {isEditing ? (
                     <input type="date" className="form-control" value={profileData.dob} onChange={(e) => setProfileData({...profileData, dob: e.target.value})} style={{ padding: '0.5rem' }} />
                   ) : (
                     <p style={{ fontWeight: '600', display: 'flex', alignItems: 'center', gap: '0.5rem' }}><Calendar size={16} color="var(--primary)"/> {profileData.dob}</p>
                   )}
                 </div>
                 <div>
                   <p style={{ color: 'var(--text-secondary)', fontSize: '0.85rem', marginBottom: '0.25rem' }}>{t.blood}</p>
                   {isEditing ? (
                     <select className="form-control" value={profileData.bloodGroup} onChange={(e) => setProfileData({...profileData, bloodGroup: e.target.value})} style={{ padding: '0.5rem' }}>
                       <option value="A+ Positive">A+ Positive</option>
                       <option value="A- Negative">A- Negative</option>
                       <option value="B+ Positive">B+ Positive</option>
                       <option value="B- Negative">B- Negative</option>
                       <option value="O+ Positive">O+ Positive</option>
                       <option value="O- Negative">O- Negative</option>
                       <option value="AB+ Positive">AB+ Positive</option>
                       <option value="AB- Negative">AB- Negative</option>
                     </select>
                   ) : (
                     <p style={{ fontWeight: '600', display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--danger)' }}><Droplets size={16}/> {profileData.bloodGroup}</p>
                   )}
                 </div>
              </div>
           </div>

           <div className="card">
              <h3 style={{ fontSize: '1.25rem', marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <HeartPulse color="var(--danger)" /> {t.history}
              </h3>
              
              <div style={{ marginBottom: '1.5rem' }}>
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.85rem', marginBottom: '0.5rem' }}>{t.allergies}</p>
                {isEditing ? (
                   <input type="text" className="form-control" value={profileData.allergies} onChange={(e) => setProfileData({...profileData, allergies: e.target.value})} style={{ padding: '0.5rem', width: '100%' }} placeholder="e.g. Penicillin, Dust" />
                ) : (
                   <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
                     {profileData.allergies.split(',').map((allergy, i) => (
                       <span key={i} className="badge badge-warning">{allergy.trim()}</span>
                     ))}
                   </div>
                )}
              </div>

              <div>
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.85rem', marginBottom: '0.5rem' }}>{t.conditions}</p>
                {isEditing ? (
                   <input type="text" className="form-control" value={profileData.conditions} onChange={(e) => setProfileData({...profileData, conditions: e.target.value})} style={{ padding: '0.5rem', width: '100%' }} placeholder="e.g. Asthma, Diabetes" />
                ) : (
                   <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
                     {profileData.conditions.split(',').map((condition, i) => (
                       <span key={i} className="badge badge-info">{condition.trim()}</span>
                     ))}
                   </div>
                )}
              </div>

              <div style={{ background: '#f8fafc', padding: '1rem', borderRadius: 'var(--radius-md)', border: '1px solid var(--border)', marginTop: '2rem' }}>
                 <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                   <Lock size={14} /> Profile encrypted with Zero-Knowledge Proofs
                 </p>
              </div>
           </div>
        </div>
      )}

      {activeTab === 'records' && (
        <div className="card">
           <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
             <h3 style={{ fontSize: '1.25rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
               <Activity color="var(--accent)" /> Encrypted Electronic Health Records
             </h3>
             <button className="btn btn-primary" style={{ padding: '0.5rem 1rem' }}>
               <Plus size={18} /> {t.addRecord}
             </button>
           </div>
           
           <div className="table-container">
             <table className="data-table">
               <thead>
                 <tr>
                   <th>{t.docName}</th>
                   <th>{t.date}</th>
                   <th>{t.provider}</th>
                   <th>{t.networkStatus}</th>
                   <th>{t.action}</th>
                 </tr>
               </thead>
               <tbody>
                 {mockRecords.map((rec) => (
                   <tr key={rec.id}>
                     <td style={{ fontWeight: '600' }}><FileText size={16} style={{ display: 'inline', marginRight: '0.5rem', color: 'var(--text-secondary)', verticalAlign: 'middle' }}/>{rec.name}</td>
                     <td>{rec.date}</td>
                     <td>{rec.provider}</td>
                     <td>
                       <div style={{ display: 'flex', flexDirection: 'column', gap: '0.25rem' }}>
                         <span className="badge badge-success" style={{ width: 'fit-content' }}>
                           <ShieldCheck size={12} /> {t.verified}
                         </span>
                         <span style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', fontFamily: 'monospace', display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                           <LinkIcon size={10} /> {t.txHash}: {rec.hash}
                         </span>
                       </div>
                     </td>
                     <td>
                       <button className="btn btn-outline" style={{ padding: '0.4rem 0.75rem', fontSize: '0.85rem', display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                         <Download size={14} /> {t.download}
                       </button>
                     </td>
                   </tr>
                 ))}
               </tbody>
             </table>
           </div>
           <p style={{ marginTop: '1.5rem', fontSize: '0.85rem', color: 'var(--text-secondary)', textAlign: 'center' }}>
             * Records are securely stored on the decentralized healthcare network. Doctors can only request access via OTP validation.
           </p>
        </div>
      )}

    </div>
  );
}
