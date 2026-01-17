-- -----------------------------------------------------------------------------
-- 🌱 SEED DATA FOR PROJECT MILO
-- -----------------------------------------------------------------------------

-- 1. REFERENCE DATA: RANKS (GRADES)
-- Sources: Official Belgian Defence Structure
-- Categories: 'volunteer' (Volontaires), 'nco' (Sous-Officiers), 'officer' (Officiers)

INSERT INTO ref.ranks (name, abbreviation, category, order_index) VALUES
-- Volontaires
('Soldat', 'Sdt', 'volunteer', 1),
('Premier Soldat', '1Sdt', 'volunteer', 2),
('Caporal', 'Cpl', 'volunteer', 3),
('Caporal-Chef', 'Cpl-Chef', 'volunteer', 4),
('Premier Caporal-Chef', '1Cpl-Chef', 'volunteer', 5),

-- Sous-Officiers
('Sergent', 'Sgt', 'nco', 10),
('Premier Sergent', '1Sgt', 'nco', 11),
('Premier Sergent-Chef', '1Sgt-Chef', 'nco', 12),
('Premier Sergent-Major', '1SM', 'nco', 13),
('Adjudant', 'Adj', 'nco', 14),
('Adjudant-Chef', 'Adj-Chef', 'nco', 15),
('Adjudant-Major', 'Adj-Maj', 'nco', 16),

-- Officiers
('Sous-Lieutenant', 'SLt', 'officer', 20),
('Lieutenant', 'Lt', 'officer', 21),
('Capitaine', 'Cpt', 'officer', 22),
('Capitaine-Commandant', 'Cpt-Cdt', 'officer', 23),
('Major', 'Maj', 'officer', 24),
('Lieutenant-Colonel', 'LtCol', 'officer', 25),
('Colonel', 'Col', 'officer', 26);

-- 2. REFERENCE DATA: PHYSICAL STANDARDS (SOF)
-- Source: SOF Brochure
INSERT INTO ref.physical_standards (test_type, gender, age_min, age_max, performance_value, score) VALUES
-- Pull-ups (Traction)
('pullups', 'M', 0, 35, 16, 20),
('pullups', 'M', 0, 35, 12, 16),
('pullups', 'M', 0, 35, 6, 10), -- Minima PIM
('pullups', 'M', 0, 35, 2, 0); -- Exclusion

-- -----------------------------------------------------------------------------
-- 🔑 ADMIN ACCESS: HOW TO PROMOTE A USER
-- Run the following SQL query in your Supabase SQL Editor after signing up:
--
-- UPDATE public.profiles
-- SET role = 'admin'
-- WHERE email = 'your-email@example.com';
-- -----------------------------------------------------------------------------
