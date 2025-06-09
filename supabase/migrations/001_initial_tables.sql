
-- Create tables for storing customer information
CREATE TABLE IF NOT EXISTS public.vip_waitlist (
    id uuid DEFAULT gen_random_uuid() PRIMARY KEY,
    email text NOT NULL UNIQUE,
    created_at timestamp with time zone DEFAULT timezone('utc'::text, now()) NOT NULL
);

CREATE TABLE IF NOT EXISTS public.usa_trip_interest (
    id uuid DEFAULT gen_random_uuid() PRIMARY KEY,
    name text NOT NULL,
    email text NOT NULL,
    created_at timestamp with time zone DEFAULT timezone('utc'::text, now()) NOT NULL
);

CREATE TABLE IF NOT EXISTS public.tasmania_trip_interest (
    id uuid DEFAULT gen_random_uuid() PRIMARY KEY,
    name text NOT NULL,
    email text NOT NULL,
    created_at timestamp with time zone DEFAULT timezone('utc'::text, now()) NOT NULL
);

CREATE TABLE IF NOT EXISTS public.general_interest (
    id uuid DEFAULT gen_random_uuid() PRIMARY KEY,
    name text NOT NULL,
    email text NOT NULL,
    event_interest text,
    created_at timestamp with time zone DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- Enable Row Level Security
ALTER TABLE public.vip_waitlist ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.usa_trip_interest ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.tasmania_trip_interest ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.general_interest ENABLE ROW LEVEL SECURITY;

-- Create policies for public access (insert only)
CREATE POLICY "Enable insert for all users" ON public.vip_waitlist
    FOR INSERT WITH CHECK (true);

CREATE POLICY "Enable insert for all users" ON public.usa_trip_interest
    FOR INSERT WITH CHECK (true);

CREATE POLICY "Enable insert for all users" ON public.tasmania_trip_interest
    FOR INSERT WITH CHECK (true);

CREATE POLICY "Enable insert for all users" ON public.general_interest
    FOR INSERT WITH CHECK (true);

-- Create indexes for better performance
CREATE INDEX IF NOT EXISTS idx_vip_waitlist_email ON public.vip_waitlist(email);
CREATE INDEX IF NOT EXISTS idx_usa_trip_email ON public.usa_trip_interest(email);
CREATE INDEX IF NOT EXISTS idx_tasmania_trip_email ON public.tasmania_trip_interest(email);
CREATE INDEX IF NOT EXISTS idx_general_interest_email ON public.general_interest(email);
