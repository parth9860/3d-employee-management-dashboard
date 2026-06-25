
-- Projects Table
CREATE TABLE IF NOT EXISTS public.projects (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    title TEXT NOT NULL,
    description TEXT,
    deadline DATE,
    status TEXT DEFAULT 'Planning', -- Planning, Active, Completed, On Hold
    manager_id UUID REFERENCES public.profiles(id),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Tasks Table (for Project Management & Employee Tasks)
CREATE TABLE IF NOT EXISTS public.tasks (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    title TEXT NOT NULL,
    description TEXT,
    project_id UUID REFERENCES public.projects(id),
    assigned_to UUID REFERENCES public.profiles(id), -- Employee ID
    status TEXT DEFAULT 'Pending', -- Pending, In Progress, Completed, Review
    priority TEXT DEFAULT 'Medium', -- Low, Medium, High
    deadline DATE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Payroll Table
CREATE TABLE IF NOT EXISTS public.payroll (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    employee_id UUID REFERENCES public.employees(id),
    month TEXT NOT NULL, -- e.g., "January 2026"
    salary_amount NUMERIC,
    bonus NUMERIC DEFAULT 0,
    deductions NUMERIC DEFAULT 0,
    net_salary NUMERIC,
    status TEXT DEFAULT 'Pending', -- Pending, Paid
    payment_date DATE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- RLS Policies (Basic)
ALTER TABLE public.projects ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.tasks ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.payroll ENABLE ROW LEVEL SECURITY;

-- Allow everyone to read for now (Simplicity)
DROP POLICY IF EXISTS "Enable read access for all users" ON public.projects;
CREATE POLICY "Enable read access for all users" ON public.projects FOR SELECT USING (true);

DROP POLICY IF EXISTS "Enable read access for all users" ON public.tasks;
CREATE POLICY "Enable read access for all users" ON public.tasks FOR SELECT USING (true);

DROP POLICY IF EXISTS "Enable read access for all users" ON public.payroll;
CREATE POLICY "Enable read access for all users" ON public.payroll FOR SELECT USING (true);

-- Allow Admin/HR to insert/update
DROP POLICY IF EXISTS "Enable write access for authenticated users" ON public.projects;
CREATE POLICY "Enable write access for authenticated users" ON public.projects FOR ALL USING (auth.role() = 'authenticated');

DROP POLICY IF EXISTS "Enable write access for authenticated users" ON public.tasks;
CREATE POLICY "Enable write access for authenticated users" ON public.tasks FOR ALL USING (auth.role() = 'authenticated');

DROP POLICY IF EXISTS "Enable write access for authenticated users" ON public.payroll;
CREATE POLICY "Enable write access for authenticated users" ON public.payroll FOR ALL USING (auth.role() = 'authenticated');

-- Seed Data (Projects)
INSERT INTO public.projects (title, description, deadline, status)
VALUES 
('Website Redesign', 'Overhaul the corporate website with new branding.', '2026-03-01', 'Active'),
('Mobile App Launch', 'Release the iOS and Android beta versions.', '2026-04-15', 'Planning'),
('Internal Audit', 'Q1 Financial and Security audit.', '2026-02-20', 'In Progress');

