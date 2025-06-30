
-- Create payment_plans table for tracking guest payment plans
CREATE TABLE public.payment_plans (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  guest_name TEXT NOT NULL,
  email TEXT NOT NULL,
  event_id UUID REFERENCES public.events(id),
  event_name TEXT NOT NULL,
  total_amount NUMERIC NOT NULL,
  amount_paid NUMERIC NOT NULL DEFAULT 0,
  amount_remaining NUMERIC NOT NULL,
  next_payment_due DATE,
  payment_method TEXT NOT NULL DEFAULT 'recurring', -- 'recurring', 'one-off', 'bank-transfer'
  status TEXT NOT NULL DEFAULT 'active', -- 'active', 'completed', 'overdue'
  notes TEXT,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Create payment_entries table for tracking individual payments
CREATE TABLE public.payment_entries (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  payment_plan_id UUID REFERENCES public.payment_plans(id) ON DELETE CASCADE,
  amount NUMERIC NOT NULL,
  payment_date DATE NOT NULL,
  payment_method TEXT NOT NULL DEFAULT 'card',
  notes TEXT,
  status TEXT NOT NULL DEFAULT 'completed', -- 'completed', 'pending', 'failed'
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Create products table for store management
CREATE TABLE public.products (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  name TEXT NOT NULL,
  description TEXT,
  price NUMERIC NOT NULL,
  sale_price NUMERIC,
  on_sale BOOLEAN DEFAULT false,
  category TEXT,
  inventory_quantity INTEGER DEFAULT 0,
  status TEXT NOT NULL DEFAULT 'active', -- 'active', 'inactive', 'draft'
  product_options JSONB DEFAULT '{}', -- For storing size options, colors, etc.
  image_url TEXT,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Add notes column to waitlist_submissions if it doesn't exist
ALTER TABLE public.waitlist_submissions 
ADD COLUMN IF NOT EXISTS admin_notes TEXT;

-- Create bookings table for active bookings
CREATE TABLE public.bookings (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  guest_name TEXT NOT NULL,
  email TEXT NOT NULL,
  event_id UUID REFERENCES public.events(id),
  event_name TEXT NOT NULL,
  booking_date TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  status TEXT NOT NULL DEFAULT 'confirmed', -- 'confirmed', 'pending', 'cancelled'
  amount_paid NUMERIC,
  notes TEXT,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Add RLS policies for payment_plans
ALTER TABLE public.payment_plans ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Admin can manage payment plans" ON public.payment_plans FOR ALL USING (true);

-- Add RLS policies for payment_entries
ALTER TABLE public.payment_entries ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Admin can manage payment entries" ON public.payment_entries FOR ALL USING (true);

-- Add RLS policies for products
ALTER TABLE public.products ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Admin can manage products" ON public.products FOR ALL USING (true);
CREATE POLICY "Public can view active products" ON public.products FOR SELECT USING (status = 'active');

-- Add RLS policies for bookings
ALTER TABLE public.bookings ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Admin can manage bookings" ON public.bookings FOR ALL USING (true);

-- Insert some sample data for payment plans
INSERT INTO public.payment_plans (guest_name, email, event_name, total_amount, amount_paid, amount_remaining, next_payment_due, payment_method, status) VALUES
('John Smith', 'john@example.com', 'Tasmania Paranormal Getaway', 2400, 800, 1600, '2025-01-15', 'recurring', 'active'),
('Sarah Johnson', 'sarah@example.com', 'USA Paranormal Road Trip', 3200, 1200, 2000, '2025-01-20', 'recurring', 'active'),
('Mike Wilson', 'mike@example.com', 'Tasmania Paranormal Getaway', 2400, 2400, 0, NULL, 'one-off', 'completed'),
('Emma Davis', 'emma@example.com', 'USA Paranormal Road Trip', 3200, 1600, 1600, '2025-02-01', 'bank-transfer', 'active');

-- Insert some sample products
INSERT INTO public.products (name, description, price, sale_price, on_sale, category, inventory_quantity, status, product_options) VALUES
('Paranormal Investigation Kit', 'Complete kit for ghost hunting with EMF detector, digital thermometer, and voice recorder', 89.99, 69.99, true, 'Equipment', 15, 'active', '{}'),
('Ghost Hunter T-Shirt', 'Premium cotton t-shirt with Paranormal Holiday logo', 24.99, NULL, false, 'Apparel', 32, 'active', '{"sizes": ["XS", "S", "M", "L", "XL", "2XL", "3XL", "4XL", "5XL"]}'),
('Paranormal Sticker Pack', 'Set of 6 spooky vinyl stickers', 8.99, NULL, false, 'Accessories', 50, 'active', '{}');

-- Insert some sample bookings
INSERT INTO public.bookings (guest_name, email, event_name, status, amount_paid, notes) VALUES
('Alice Brown', 'alice@example.com', 'Tasmania Paranormal Getaway', 'confirmed', 2400, 'VIP package requested'),
('Bob Wilson', 'bob@example.com', 'USA Paranormal Road Trip', 'confirmed', 3200, 'Dietary restrictions noted'),
('Carol Davis', 'carol@example.com', 'Tasmania Paranormal Getaway', 'pending', 0, 'Awaiting payment confirmation');
