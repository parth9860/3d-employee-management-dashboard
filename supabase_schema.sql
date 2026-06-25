-- HR DATABASE SCHEMA FOR SUPABASE

-- 1. PROFILES (Extend existing table if necessary)
-- This table usually exists if you followed common Supabase auth patterns.
-- We ensure the role column exists and defaults to 'guest'.
CREATE TABLE IF NOT EXISTS public.profiles (
    id UUID REFERENCES auth.users NOT NULL PRIMARY KEY,
    email TEXT,
    full_name TEXT,
    role TEXT DEFAULT 'guest',
    updated_at TIMESTAMPTZ DEFAULT NOW(),
    
    CONSTRAINT role_check CHECK (role IN ('admin', 'hr', 'employee', 'guest'))
);

-- Enable RLS on profiles
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;

-- 2. EMPLOYEES
CREATE TABLE IF NOT EXISTS public.employees (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    profile_id UUID REFERENCES public.profiles(id) ON DELETE SET NULL,
    employee_id TEXT UNIQUE NOT NULL, -- Logical ID like 'EMP001'
    first_name TEXT NOT NULL,
    last_name TEXT NOT NULL,
    department TEXT,
    designation TEXT,
    joining_date DATE DEFAULT CURRENT_DATE,
    salary NUMERIC(12, 2),
    status TEXT DEFAULT 'active' CHECK (status IN ('active', 'inactive', 'on_leave')),
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Enable RLS on employees
ALTER TABLE public.employees ENABLE ROW LEVEL SECURITY;

-- 3. ATTENDANCE
CREATE TABLE IF NOT EXISTS public.attendance (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    employee_id UUID REFERENCES public.employees(id) ON DELETE CASCADE,
    date DATE DEFAULT CURRENT_DATE,
    check_in TIMESTAMPTZ,
    check_out TIMESTAMPTZ,
    status TEXT DEFAULT 'present' CHECK (status IN ('present', 'absent', 'late', 'half_day')),
    
    UNIQUE (employee_id, date)
);

-- Enable RLS on attendance
ALTER TABLE public.attendance ENABLE ROW LEVEL SECURITY;

-- 4. LEAVE REQUESTS
CREATE TABLE IF NOT EXISTS public.leave_requests (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    employee_id UUID REFERENCES public.employees(id) ON DELETE CASCADE,
    leave_type TEXT NOT NULL,
    start_date DATE NOT NULL,
    end_date DATE NOT NULL,
    reason TEXT,
    status TEXT DEFAULT 'pending' CHECK (status IN ('pending', 'approved', 'rejected')),
    applied_at TIMESTAMPTZ DEFAULT NOW(),
    actioned_by UUID REFERENCES public.profiles(id), -- Who approved/rejected it
    actioned_at TIMESTAMPTZ
);

-- Enable RLS on leave_requests
ALTER TABLE public.leave_requests ENABLE ROW LEVEL SECURITY;

-- --- RLS POLICIES (Simplified for HR) ---

-- HR can view and manage all these tables
CREATE POLICY "HR access to everything" ON public.employees
    FOR ALL TO authenticated
    USING ( (SELECT role FROM public.profiles WHERE id = auth.uid()) = 'hr' OR (SELECT role FROM public.profiles WHERE id = auth.uid()) = 'admin' );

CREATE POLICY "HR access to attendance" ON public.attendance
    FOR ALL TO authenticated
    USING ( (SELECT role FROM public.profiles WHERE id = auth.uid()) = 'hr' OR (SELECT role FROM public.profiles WHERE id = auth.uid()) = 'admin' );

CREATE POLICY "HR access to leave requests" ON public.leave_requests
    FOR ALL TO authenticated
    USING ( (SELECT role FROM public.profiles WHERE id = auth.uid()) = 'hr' OR (SELECT role FROM public.profiles WHERE id = auth.uid()) = 'admin' );

-- Employees can view their own records
CREATE POLICY "Employee view own record" ON public.employees
    FOR SELECT TO authenticated
    USING ( profile_id = auth.uid() );

CREATE POLICY "Employee view own attendance" ON public.attendance
    FOR SELECT TO authenticated
    USING ( employee_id IN (SELECT id FROM public.employees WHERE profile_id = auth.uid()) );

CREATE POLICY "Employee manage own leave" ON public.leave_requests
    FOR ALL TO authenticated
    USING ( employee_id IN (SELECT id FROM public.employees WHERE profile_id = auth.uid()) );
