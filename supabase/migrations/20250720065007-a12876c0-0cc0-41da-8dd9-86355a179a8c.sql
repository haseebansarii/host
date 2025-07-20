-- Fix the reaction types constraint to include 'interested'
ALTER TABLE reactions DROP CONSTRAINT IF EXISTS reactions_reaction_type_check;

-- Add the updated constraint with all valid reaction types
ALTER TABLE reactions ADD CONSTRAINT reactions_reaction_type_check 
CHECK (reaction_type IN ('heart', 'ghost', 'flame', 'interested', 'going'));