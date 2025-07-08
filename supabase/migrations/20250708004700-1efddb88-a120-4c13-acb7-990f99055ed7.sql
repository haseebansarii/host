-- Add additional reaction types for comment reactions
ALTER TABLE public.comment_reactions DROP CONSTRAINT IF EXISTS comment_reactions_reaction_type_check;
ALTER TABLE public.comment_reactions ADD CONSTRAINT comment_reactions_reaction_type_check 
CHECK (reaction_type IN ('like', 'love', 'thumbs_up', 'thumbs_down', 'ghost'));