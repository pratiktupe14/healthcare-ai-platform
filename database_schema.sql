-- RURAL HEALTH AI : Master Database Schema (Supabase / Postgres)
-- This encapsulates the Patient, Doctor, and Pharmacy ecosystems.

-- 1. USERS & ROLES
CREATE TABLE profiles (
    id UUID REFERENCES auth.users(id) PRIMARY KEY,
    role VARCHAR(50) CHECK (role IN ('patient', 'doctor', 'pharmacy', 'admin')),
    full_name VARCHAR(255) NOT NULL,
    phone_number VARCHAR(20) UNIQUE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 2. PATIENTS TABLE (Extended Profile)
CREATE TABLE patients (
    user_id UUID REFERENCES profiles(id) PRIMARY KEY,
    blood_group VARCHAR(5),
    date_of_birth DATE,
    address TEXT,
    emergency_contact VARCHAR(20)
);

-- 3. DOCTORS TABLE (Extended Profile)
CREATE TABLE doctors (
    user_id UUID REFERENCES profiles(id) PRIMARY KEY,
    specialty VARCHAR(100) NOT NULL,
    license_number VARCHAR(100) UNIQUE NOT NULL,
    rating DECIMAL(2,1) DEFAULT 5.0,
    is_available BOOLEAN DEFAULT TRUE,
    consultation_fee DECIMAL(10,2) DEFAULT 0.00
);

-- 4. PHARMACY INVENTORY
CREATE TABLE inventory (
    id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
    pharmacy_id UUID REFERENCES profiles(id),
    medicine_name VARCHAR(255) NOT NULL,
    category VARCHAR(50) CHECK (category IN ('Tablets', 'Syrups', 'Injections', 'Topical', 'Other')),
    batch_number VARCHAR(100) NOT NULL,
    stock_quantity INTEGER DEFAULT 0,
    expiry_date DATE NOT NULL,
    mrp_price DECIMAL(10,2) NOT NULL,
    status VARCHAR(50) GENERATED ALWAYS AS (
        CASE 
            WHEN stock_quantity = 0 THEN 'Out of Stock'
            WHEN stock_quantity < 50 THEN 'Low Stock'
            ELSE 'In Stock'
        END
    ) STORED,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 5. APPOINTMENTS & AI PRE-SCREENING QUEUE
CREATE TABLE appointments (
    id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
    patient_id UUID REFERENCES profiles(id),
    doctor_id UUID REFERENCES profiles(id),
    scheduled_time TIMESTAMP WITH TIME ZONE NOT NULL,
    consultation_type VARCHAR(20) CHECK (consultation_type IN ('Video', 'Audio', 'Chat', 'In-Person')),
    status VARCHAR(20) DEFAULT 'Waiting' CHECK (status IN ('Waiting', 'Up Next', 'In Progress', 'Completed', 'Cancelled')),
    
    -- AI Generated Fields
    ai_severity VARCHAR(20) DEFAULT 'Low',
    ai_prescreen_summary TEXT,
    ai_predicted_conditions TEXT[],
    
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 6. DIGITAL PRESCRIPTIONS
CREATE TABLE prescriptions (
    id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
    appointment_id UUID REFERENCES appointments(id),
    doctor_id UUID REFERENCES profiles(id),
    patient_id UUID REFERENCES profiles(id),
    clinical_notes TEXT,
    status VARCHAR(20) DEFAULT 'Pending' CHECK (status IN ('Pending', 'Ready', 'Delivered')),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 7. PRESCRIPTION ITEMS (Mapping Drugs to the Prescription)
CREATE TABLE prescription_items (
    id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
    prescription_id UUID REFERENCES prescriptions(id) ON DELETE CASCADE,
    medicine_name VARCHAR(255) NOT NULL,    
    dosage_instruction VARCHAR(255) NOT NULL,
    duration_days INTEGER NOT NULL
);

-- 8. ANALYTICS & TRANSACTIONS
CREATE TABLE transactions (
    id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
    prescription_id UUID REFERENCES prescriptions(id),
    pharmacy_id UUID REFERENCES profiles(id),
    total_amount DECIMAL(10,2) NOT NULL,
    payment_mode VARCHAR(50) DEFAULT 'Cash',
    payment_status VARCHAR(20) DEFAULT 'Pending',
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Enable RLS (Row Level Security) for HIPAA/Data Security
ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE patients ENABLE ROW LEVEL SECURITY;
ALTER TABLE doctors ENABLE ROW LEVEL SECURITY;
ALTER TABLE inventory ENABLE ROW LEVEL SECURITY;
ALTER TABLE appointments ENABLE ROW LEVEL SECURITY;
ALTER TABLE prescriptions ENABLE ROW LEVEL SECURITY;
