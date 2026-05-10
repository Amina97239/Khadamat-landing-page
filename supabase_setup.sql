-- Create customers table
CREATE TABLE customers (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL,
  name TEXT NOT NULL,
  phone TEXT NOT NULL,
  city TEXT NOT NULL,
  service_needed TEXT NOT NULL
);

-- Create providers table
CREATE TABLE providers (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL,
  name TEXT NOT NULL,
  phone TEXT NOT NULL,
  city TEXT NOT NULL,
  service_type TEXT NOT NULL,
  years_experience INTEGER NOT NULL
);

-- Set up Row Level Security (RLS)
-- For MVP, we'll allow anyone to insert, and for the admin view we'll allow public read.
-- In a real production app, you'd want to restrict read access to authenticated admins.

ALTER TABLE customers ENABLE ROW LEVEL SECURITY;
ALTER TABLE providers ENABLE ROW LEVEL SECURITY;

-- Allow public inserts
CREATE POLICY "Allow public insert for customers" ON customers FOR INSERT WITH CHECK (true);
CREATE POLICY "Allow public insert for providers" ON providers FOR INSERT WITH CHECK (true);

-- Allow public read (for demo purposes, restrict this in production!)
CREATE POLICY "Allow public read for customers" ON customers FOR SELECT USING (true);
CREATE POLICY "Allow public read for providers" ON providers FOR SELECT USING (true);
