CREATE TABLE IF NOT EXISTS public.hospitals (
    id uuid DEFAULT gen_random_uuid() PRIMARY KEY,
    name text NOT NULL,
    hospital_id text UNIQUE NOT NULL,
    city text NOT NULL,
    zone text,
    bed_capacity integer DEFAULT 0,
    current_status text DEFAULT 'normal',
    contact_email text,
    address text,
    latitude numeric,
    longitude numeric,
    created_at timestamp with time zone DEFAULT timezone('utc'::text, now()) NOT NULL,
    updated_at timestamp with time zone DEFAULT timezone('utc'::text, now()) NOT NULL
);

CREATE TABLE IF NOT EXISTS public.user_profiles (
    id uuid DEFAULT gen_random_uuid() PRIMARY KEY,
    user_id text UNIQUE NOT NULL REFERENCES public.users(user_id) ON DELETE CASCADE,
    role text DEFAULT 'user',
    city text,
    location text,
    phone text,
    notification_email boolean DEFAULT true,
    notification_sms boolean DEFAULT false,
    hospital_ref_id uuid REFERENCES public.hospitals(id),
    created_at timestamp with time zone DEFAULT timezone('utc'::text, now()) NOT NULL,
    updated_at timestamp with time zone DEFAULT timezone('utc'::text, now()) NOT NULL
);

CREATE TABLE IF NOT EXISTS public.patients (
    id uuid DEFAULT gen_random_uuid() PRIMARY KEY,
    hospital_id uuid REFERENCES public.hospitals(id) ON DELETE SET NULL,
    age integer,
    symptoms text[],
    diagnosis_date date,
    location text,
    city text,
    disease_type text DEFAULT 'dengue',
    severity text DEFAULT 'mild',
    status text DEFAULT 'active',
    anonymized boolean DEFAULT false,
    notes text,
    created_at timestamp with time zone DEFAULT timezone('utc'::text, now()) NOT NULL,
    updated_at timestamp with time zone DEFAULT timezone('utc'::text, now()) NOT NULL
);

CREATE TABLE IF NOT EXISTS public.hospital_reports (
    id uuid DEFAULT gen_random_uuid() PRIMARY KEY,
    hospital_id uuid NOT NULL REFERENCES public.hospitals(id) ON DELETE CASCADE,
    report_date date NOT NULL,
    dengue_cases integer DEFAULT 0,
    fever_cases integer DEFAULT 0,
    available_beds integer DEFAULT 0,
    icu_occupancy integer DEFAULT 0,
    emergency_cases integer DEFAULT 0,
    deaths integer DEFAULT 0,
    submitted_at timestamp with time zone DEFAULT timezone('utc'::text, now()) NOT NULL,
    created_at timestamp with time zone DEFAULT timezone('utc'::text, now()) NOT NULL
);

CREATE TABLE IF NOT EXISTS public.predictions (
    id uuid DEFAULT gen_random_uuid() PRIMARY KEY,
    region text NOT NULL,
    city text,
    prediction_date date NOT NULL,
    outbreak_probability numeric,
    risk_level text DEFAULT 'low',
    expected_cases integer,
    confidence_interval numeric,
    model_version text DEFAULT '1.0',
    inputs jsonb,
    forecast_7day jsonb,
    created_by text,
    created_at timestamp with time zone DEFAULT timezone('utc'::text, now()) NOT NULL
);

CREATE TABLE IF NOT EXISTS public.alerts (
    id uuid DEFAULT gen_random_uuid() PRIMARY KEY,
    region text NOT NULL,
    city text,
    risk_level text NOT NULL DEFAULT 'medium',
    message text NOT NULL,
    target_audience text DEFAULT 'all',
    status text DEFAULT 'active',
    created_by text,
    scheduled_at timestamp with time zone,
    created_at timestamp with time zone DEFAULT timezone('utc'::text, now()) NOT NULL,
    updated_at timestamp with time zone DEFAULT timezone('utc'::text, now()) NOT NULL
);

CREATE TABLE IF NOT EXISTS public.symptom_reports (
    id uuid DEFAULT gen_random_uuid() PRIMARY KEY,
    user_id text REFERENCES public.users(user_id) ON DELETE SET NULL,
    symptoms text[],
    location text,
    city text,
    age integer,
    days_of_symptoms integer,
    platelet_count numeric,
    ai_risk_score numeric,
    risk_level text,
    disease_flag text,
    recommended_action text,
    disease_breakdown jsonb,
    report_date date DEFAULT CURRENT_DATE,
    created_at timestamp with time zone DEFAULT timezone('utc'::text, now()) NOT NULL
);

CREATE TABLE IF NOT EXISTS public.audit_log (
    id uuid DEFAULT gen_random_uuid() PRIMARY KEY,
    admin_id text,
    action text NOT NULL,
    resource_type text,
    resource_id text,
    details jsonb,
    ip_address text,
    created_at timestamp with time zone DEFAULT timezone('utc'::text, now()) NOT NULL
);

CREATE INDEX IF NOT EXISTS hospital_reports_hospital_id_idx ON public.hospital_reports(hospital_id);
CREATE INDEX IF NOT EXISTS hospital_reports_date_idx ON public.hospital_reports(report_date);
CREATE INDEX IF NOT EXISTS patients_hospital_id_idx ON public.patients(hospital_id);
CREATE INDEX IF NOT EXISTS patients_disease_type_idx ON public.patients(disease_type);
CREATE INDEX IF NOT EXISTS predictions_region_idx ON public.predictions(region);
CREATE INDEX IF NOT EXISTS alerts_region_idx ON public.alerts(region);
CREATE INDEX IF NOT EXISTS alerts_status_idx ON public.alerts(status);
CREATE INDEX IF NOT EXISTS symptom_reports_user_id_idx ON public.symptom_reports(user_id);
CREATE INDEX IF NOT EXISTS symptom_reports_city_idx ON public.symptom_reports(city);

INSERT INTO public.hospitals (name, hospital_id, city, zone, bed_capacity, current_status, contact_email, address, latitude, longitude)
VALUES
    ('City General Hospital', 'HOSP001', 'Metro City', 'North Zone', 500, 'normal', 'info@citygeneral.com', '123 Main St, Metro City', 3.1390, 101.6869),
    ('Metro Medical Center', 'HOSP002', 'Metro City', 'South Zone', 350, 'high_load', 'contact@metromedical.com', '456 Health Ave, Metro City', 3.1500, 101.7100),
    ('Riverside Community Hospital', 'HOSP003', 'Riverside', 'East Zone', 200, 'normal', 'care@riversidehosp.com', '789 River Rd, Riverside', 3.1200, 101.6500),
    ('Central District Hospital', 'HOSP004', 'Metro City', 'Central Zone', 600, 'emergency', 'admin@centraldistrict.com', '101 Central Blvd, Metro City', 3.1600, 101.7200),
    ('Lakeside Health Institute', 'HOSP005', 'Lakeside', 'West Zone', 250, 'normal', 'info@lakesidehealth.com', '202 Lake Dr, Lakeside', 3.1100, 101.6300)
ON CONFLICT (hospital_id) DO NOTHING;

INSERT INTO public.alerts (region, city, risk_level, message, target_audience, status, created_by)
VALUES
    ('North Zone', 'Metro City', 'high', 'Dengue outbreak detected in North Zone. 45 confirmed cases in the last 7 days. Residents advised to eliminate standing water and use mosquito repellent.', 'all', 'active', 'system'),
    ('South Zone', 'Metro City', 'medium', 'Elevated dengue risk in South Zone. Increased surveillance underway. Monitor for symptoms.', 'all', 'active', 'system'),
    ('East Zone', 'Riverside', 'low', 'Routine dengue advisory for East Zone. Standard preventive measures recommended.', 'all', 'active', 'system')
ON CONFLICT DO NOTHING;

INSERT INTO public.predictions (region, city, prediction_date, outbreak_probability, risk_level, expected_cases, confidence_interval, model_version, inputs)
VALUES
    ('North Zone', 'Metro City', CURRENT_DATE, 0.78, 'high', 67, 0.85, '1.0', '{"temperature": 32, "humidity": 78, "rainfall": 120}'),
    ('South Zone', 'Metro City', CURRENT_DATE, 0.54, 'medium', 34, 0.82, '1.0', '{"temperature": 31, "humidity": 75, "rainfall": 95}'),
    ('East Zone', 'Riverside', CURRENT_DATE, 0.23, 'low', 12, 0.79, '1.0', '{"temperature": 30, "humidity": 72, "rainfall": 60}'),
    ('Central Zone', 'Metro City', CURRENT_DATE, 0.65, 'high', 45, 0.80, '1.0', '{"temperature": 33, "humidity": 80, "rainfall": 140}'),
    ('West Zone', 'Lakeside', CURRENT_DATE, 0.31, 'low', 18, 0.77, '1.0', '{"temperature": 29, "humidity": 70, "rainfall": 50}')
ON CONFLICT DO NOTHING;
