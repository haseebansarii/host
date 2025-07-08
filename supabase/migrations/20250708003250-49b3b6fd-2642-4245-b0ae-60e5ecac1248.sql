-- Insert mock events into the events table so reactions and comments work
INSERT INTO public.events (
  id, 
  title, 
  description, 
  start_date, 
  end_date, 
  location, 
  price, 
  currency, 
  max_registrations, 
  status, 
  event_type, 
  created_at
) VALUES 
(
  '550e8400-e29b-41d4-a716-446655440001',
  'Tasmania Paranormal Getaway',
  'Join us for an intensive paranormal investigation in one of Tasmania''s most haunted locations. Experience the supernatural with expert guides and state-of-the-art equipment.',
  '2026-02-12',
  '2026-02-16',
  'Hobart, Richmond, Port Arthur',
  1200,
  'AUD',
  15,
  'published',
  'paranormal',
  '2024-01-01'
),
(
  '550e8400-e29b-41d4-a716-446655440002',
  'USA Paranormal Road Trip',
  'Get a sneak peek of our upcoming USA Paranormal Road Trip. Experience some of America''s most haunted locations through interactive presentations and virtual tours.',
  '2026-11-06',
  '2026-11-18',
  'California, Nevada',
  850,
  'USD',
  25,
  'published',
  'paranormal',
  '2024-01-01'
)
ON CONFLICT (id) DO NOTHING;

-- Fix reaction_type constraint to allow proper reaction types
ALTER TABLE public.reactions DROP CONSTRAINT IF EXISTS reactions_reaction_type_check;
ALTER TABLE public.reactions ADD CONSTRAINT reactions_reaction_type_check 
CHECK (reaction_type IN ('heart', 'ghost', 'flame', 'eye', 'going'));