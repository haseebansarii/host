-- Remove the invalid 'eye' reaction type records
DELETE FROM reactions WHERE reaction_type = 'eye';

-- Now update the constraint to include 'interested'
ALTER TABLE reactions DROP CONSTRAINT IF EXISTS reactions_reaction_type_check;
ALTER TABLE reactions ADD CONSTRAINT reactions_reaction_type_check 
CHECK (reaction_type IN ('heart', 'ghost', 'flame', 'interested', 'going'));