-- SEED 100 EMPLOYEES
-- This script inserts 100 employee profiles and records into the database.

DO $$
DECLARE
    emp_uuid UUID;
BEGIN
    -- EMP001
    emp_uuid := gen_random_uuid();
    INSERT INTO public.profiles (id, email, full_name, role) VALUES (emp_uuid, 'employee1@parth.in', 'Employee 1', 'employee');
    INSERT INTO public.employees (profile_id, employee_id, first_name, last_name, department, designation, status) 
    VALUES (emp_uuid, 'EMP001', 'Employee', '1', 'Engineering', 'Staff', 'active');

    -- EMP002
    emp_uuid := gen_random_uuid();
    INSERT INTO public.profiles (id, email, full_name, role) VALUES (emp_uuid, 'employee2@parth.in', 'Employee 2', 'employee');
    INSERT INTO public.employees (profile_id, employee_id, first_name, last_name, department, designation, status) 
    VALUES (emp_uuid, 'EMP002', 'Employee', '2', 'Sales', 'Staff', 'active');


   -- EMP004
    emp_uuid := gen_random_uuid();
    INSERT INTO public.profiles (id, email, full_name, role) VALUES (emp_uuid, 'employee3@parth.in', 'Employee 3', 'employee');
    INSERT INTO public.employees (profile_id, employee_id, first_name, last_name, department, designation, status) 
    VALUES (emp_uuid, 'EMP003', 'Employee', '3', 'Marketing', 'Staff', 'active');



    -- EMP003
    emp_uuid := gen_random_uuid();
    INSERT INTO public.profiles (id, email, full_name, role) VALUES (emp_uuid, 'employee3@parth.in', 'Employee 3', 'employee');
    INSERT INTO public.employees (profile_id, employee_id, first_name, last_name, department, designation, status) 
    VALUES (emp_uuid, 'EMP003', 'Employee', '3', 'Marketing', 'Staff', 'active');

    -- EMP004
    emp_uuid := gen_random_uuid();
    INSERT INTO public.profiles (id, email, full_name, role) VALUES (emp_uuid, 'employee4@parth.in', 'Employee 4', 'employee');
    INSERT INTO public.employees (profile_id, employee_id, first_name, last_name, department, designation, status) 
    VALUES (emp_uuid, 'EMP004', 'Employee', '4', 'Engineering', 'Staff', 'active');

    -- EMP005
    emp_uuid := gen_random_uuid();
    INSERT INTO public.profiles (id, email, full_name, role) VALUES (emp_uuid, 'employee5@parth.in', 'Employee 5', 'employee');
    INSERT INTO public.employees (profile_id, employee_id, first_name, last_name, department, designation, status) 
    VALUES (emp_uuid, 'EMP005', 'Employee', '5', 'HR', 'Staff', 'active');

    -- (Repeat the pattern for 6 to 100 using a loop for efficiency in the script)
    FOR i IN 6..100 LOOP
        emp_uuid := gen_random_uuid();
        INSERT INTO public.profiles (id, email, full_name, role) 
        VALUES (emp_uuid, 'employee' || i || '@parth.in', 'Employee ' || i, 'employee');
        
        INSERT INTO public.employees (profile_id, employee_id, first_name, last_name, department, designation, status) 
        VALUES (emp_uuid, 'EMP' || LPAD(i::text, 3, '0'), 'Employee', i::text, 
                CASE WHEN i % 4 = 0 THEN 'Engineering' WHEN i % 4 = 1 THEN 'Sales' WHEN i % 4 = 2 THEN 'Marketing' ELSE 'HR' END,
                'Staff', 'active');
    END LOOP;

END $$;
