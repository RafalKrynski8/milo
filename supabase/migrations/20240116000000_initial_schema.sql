-- -----------------------------------------------------------------------------
-- 🏗️ PROJECT MILO - INITIAL SCHEMA MIGRATION
-- Date: 2026-01-16
-- -----------------------------------------------------------------------------

-- 1. SCHEMAS
-- -----------------------------------------------------------------------------
CREATE SCHEMA IF NOT EXISTS app;
CREATE SCHEMA IF NOT EXISTS ref;

-- 2. EXTENSIONS & UTILS
-- -----------------------------------------------------------------------------
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Function to automatically update updated_at timestamp
CREATE OR REPLACE FUNCTION public.handle_updated_at()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- 3. PUBLIC TABLES (USER MANAGEMENT)
-- -----------------------------------------------------------------------------
CREATE TABLE public.profiles (
    id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
    email TEXT,
    role TEXT DEFAULT 'candidate' CHECK (role IN ('candidate', 'soldier', 'admin')),
    rank_id UUID, -- FK added later after ranks table creation
    unit TEXT,
    onboarding_completed BOOLEAN DEFAULT FALSE,
    settings JSONB DEFAULT '{}'::jsonb,
    created_at TIMESTAMPTZ DEFAULT now(),
    updated_at TIMESTAMPTZ DEFAULT now()
);

-- RLS: Profiles
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Profiles are viewable by everyone" 
ON public.profiles FOR SELECT 
USING (true);

CREATE POLICY "Users can update own profile" 
ON public.profiles FOR UPDATE 
USING (auth.uid() = id);

-- Trigger for new users
CREATE OR REPLACE FUNCTION public.handle_new_user() 
RETURNS TRIGGER AS $$
BEGIN
  INSERT INTO public.profiles (id, email)
  VALUES (new.id, new.email);
  RETURN new;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE PROCEDURE public.handle_new_user();

-- Trigger for updated_at
CREATE TRIGGER set_profiles_updated_at
  BEFORE UPDATE ON public.profiles
  FOR EACH ROW EXECUTE PROCEDURE public.handle_updated_at();


-- 4. REF TABLES (REFERENCE DATA)
-- -----------------------------------------------------------------------------

-- Table: Ranks
CREATE TABLE ref.ranks (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    name TEXT NOT NULL,
    abbreviation TEXT NOT NULL,
    category TEXT CHECK (category IN ('volunteer', 'nco', 'officer')),
    image_url TEXT,
    order_index INT,
    created_at TIMESTAMPTZ DEFAULT now(),
    updated_at TIMESTAMPTZ DEFAULT now()
);

-- Table: Physical Standards
CREATE TABLE ref.physical_standards (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    test_type TEXT NOT NULL, -- 'run_2400', 'pullups', 'situps'
    gender TEXT CHECK (gender IN ('M', 'F', 'X')),
    age_min INT DEFAULT 0,
    age_max INT DEFAULT 99,
    performance_value FLOAT NOT NULL, -- seconds or reps
    score INT NOT NULL, -- /20
    created_at TIMESTAMPTZ DEFAULT now(),
    updated_at TIMESTAMPTZ DEFAULT now()
);

-- Table: Kit Templates
CREATE TABLE ref.kit_templates (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    name TEXT NOT NULL,
    description TEXT,
    items JSONB NOT NULL DEFAULT '[]'::jsonb, -- [{name, qty, notes}]
    created_at TIMESTAMPTZ DEFAULT now(),
    updated_at TIMESTAMPTZ DEFAULT now()
);

-- Add Foreign Key to Profiles
ALTER TABLE public.profiles 
ADD CONSTRAINT fk_profiles_rank 
FOREIGN KEY (rank_id) REFERENCES ref.ranks(id);

-- RLS: Ref Tables (Read-only for Auth, Write for Admins)
ALTER TABLE ref.ranks ENABLE ROW LEVEL SECURITY;
ALTER TABLE ref.physical_standards ENABLE ROW LEVEL SECURITY;
ALTER TABLE ref.kit_templates ENABLE ROW LEVEL SECURITY;

-- Helper function for Admin check (Simplified for now - strictly based on role in profile)
CREATE OR REPLACE FUNCTION public.is_admin()
RETURNS BOOLEAN AS $$
BEGIN
  RETURN EXISTS (
    SELECT 1 FROM public.profiles
    WHERE id = auth.uid() AND role = 'admin'
  );
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Policies Ref
CREATE POLICY "Ref data viewable by authenticated" ON ref.ranks FOR SELECT TO authenticated USING (true);
CREATE POLICY "Ref data viewable by authenticated" ON ref.physical_standards FOR SELECT TO authenticated USING (true);
CREATE POLICY "Ref data viewable by authenticated" ON ref.kit_templates FOR SELECT TO authenticated USING (true);

CREATE POLICY "Ref data manageable by admin" ON ref.ranks FOR ALL USING (public.is_admin());
CREATE POLICY "Ref data manageable by admin" ON ref.physical_standards FOR ALL USING (public.is_admin());
CREATE POLICY "Ref data manageable by admin" ON ref.kit_templates FOR ALL USING (public.is_admin());


-- 5. APP TABLES (BUSINESS LOGIC)
-- -----------------------------------------------------------------------------

-- Table: Performances
CREATE TABLE app.performances (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
    test_type TEXT NOT NULL,
    value FLOAT NOT NULL,
    score_obtained INT,
    date TIMESTAMPTZ DEFAULT now(),
    notes TEXT,
    deleted_at TIMESTAMPTZ, -- Soft delete
    created_at TIMESTAMPTZ DEFAULT now(),
    updated_at TIMESTAMPTZ DEFAULT now()
);

-- Table: User Equipment
CREATE TABLE app.user_equipment (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
    name TEXT NOT NULL,
    serial_number TEXT,
    issued_date DATE,
    status TEXT DEFAULT 'ok',
    deleted_at TIMESTAMPTZ,
    created_at TIMESTAMPTZ DEFAULT now(),
    updated_at TIMESTAMPTZ DEFAULT now()
);

-- Table: Mission Log
CREATE TABLE app.mission_log (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
    type TEXT NOT NULL, -- 'service', 'training', 'operation'
    start_date TIMESTAMPTZ,
    end_date TIMESTAMPTZ,
    location_name TEXT,
    location_mgrs TEXT,
    notes TEXT,
    deleted_at TIMESTAMPTZ,
    created_at TIMESTAMPTZ DEFAULT now(),
    updated_at TIMESTAMPTZ DEFAULT now()
);

-- RLS: App Tables (User Isolation)
ALTER TABLE app.performances ENABLE ROW LEVEL SECURITY;
ALTER TABLE app.user_equipment ENABLE ROW LEVEL SECURITY;
ALTER TABLE app.mission_log ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users manage own performances" ON app.performances
    FOR ALL USING (auth.uid() = user_id);

CREATE POLICY "Users manage own equipment" ON app.user_equipment
    FOR ALL USING (auth.uid() = user_id);

CREATE POLICY "Users manage own missions" ON app.mission_log
    FOR ALL USING (auth.uid() = user_id);

-- Triggers for App Tables
CREATE TRIGGER set_perf_updated_at BEFORE UPDATE ON app.performances
FOR EACH ROW EXECUTE PROCEDURE public.handle_updated_at();

CREATE TRIGGER set_equip_updated_at BEFORE UPDATE ON app.user_equipment
FOR EACH ROW EXECUTE PROCEDURE public.handle_updated_at();

CREATE TRIGGER set_log_updated_at BEFORE UPDATE ON app.mission_log
FOR EACH ROW EXECUTE PROCEDURE public.handle_updated_at();

-- -----------------------------------------------------------------------------
-- END OF MIGRATION
-- -----------------------------------------------------------------------------
