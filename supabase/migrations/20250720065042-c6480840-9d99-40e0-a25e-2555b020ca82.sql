-- First clean up any invalid reaction types in the existing data
UPDATE reactions SET reaction_type = 'interested' WHERE reaction_type NOT IN ('heart', 'ghost', 'flame', 'interested', 'going');

-- Now safely update the constraint
ALTER TABLE reactions DROP CONSTRAINT IF EXISTS reactions_reaction_type_check;
ALTER TABLE reactions ADD CONSTRAINT reactions_reaction_type_check 
CHECK (reaction_type IN ('heart', 'ghost', 'flame', 'interested', 'going'));