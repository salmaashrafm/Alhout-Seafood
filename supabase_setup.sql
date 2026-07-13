-- ==========================================================================
-- Alhout for Seafood - Supabase Database Table & Security Setup
-- Execute this SQL script in the SQL Editor of your Supabase Dashboard.
-- ==========================================================================

-- 1. Create the 'website_leads' table
CREATE TABLE IF NOT EXISTS public.website_leads (
    id TEXT PRIMARY KEY,
    name TEXT NOT NULL,
    phone TEXT NOT NULL,
    email TEXT,
    branch TEXT NOT NULL,
    city_area TEXT NOT NULL,
    preferred_date TIMESTAMPTZ NOT NULL,
    message TEXT,
    status TEXT NOT NULL DEFAULT 'New',
    created_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc'::text, now())
);

-- 2. Enable Row Level Security (RLS)
ALTER TABLE public.website_leads ENABLE ROW LEVEL SECURITY;

-- 3. Create Security Policies

-- Policy A: Allow Public Users (anonymous frontend submissions) to INSERT leads
CREATE POLICY "Allow public inserts" 
ON public.website_leads 
FOR INSERT 
TO public 
WITH CHECK (true);

-- Policy B: Allow Authenticated Users (restaurant admin portal) to SELECT (read) leads
CREATE POLICY "Allow authenticated read" 
ON public.website_leads 
FOR SELECT 
TO authenticated 
USING (true);

-- Policy C: Allow Authenticated Users (restaurant admin portal) to UPDATE leads (e.g. status changes)
CREATE POLICY "Allow authenticated updates" 
ON public.website_leads 
FOR UPDATE 
TO authenticated 
USING (true)
WITH CHECK (true);

-- Policy D: Allow Authenticated Users (restaurant admin portal) to DELETE leads
CREATE POLICY "Allow authenticated deletes" 
ON public.website_leads 
FOR DELETE 
TO authenticated 
USING (true);

-- 4. Create Performance and Sort Indexes
CREATE INDEX IF NOT EXISTS idx_leads_created_at ON public.website_leads (created_at DESC);
CREATE INDEX IF NOT EXISTS idx_leads_branch ON public.website_leads (branch);
CREATE INDEX IF NOT EXISTS idx_leads_status ON public.website_leads (status);
