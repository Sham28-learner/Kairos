-- Core Table: Usuarios (Users)
CREATE TABLE IF NOT EXISTS public.profiles (
  id uuid REFERENCES auth.users ON DELETE CASCADE NOT NULL PRIMARY KEY,
  username text UNIQUE,
  bio text,
  reputation_points integer DEFAULT 0,
  avatar_url text,
  updated_at timestamp with time zone DEFAULT now()
);

-- Core Table: Stories
CREATE TABLE IF NOT EXISTS public.stories (
  id uuid DEFAULT gen_random_uuid() PRIMARY KEY,
  title text NOT NULL,
  author text NOT NULL,
  canon_summary text NOT NULL,
  cover_url text,
  created_at timestamp with time zone DEFAULT now()
);

-- Core Table: Endings (The Narrative Tree)
CREATE TABLE IF NOT EXISTS public.endings (
  id uuid DEFAULT gen_random_uuid() PRIMARY KEY,
  story_id uuid REFERENCES public.stories(id) ON DELETE CASCADE NOT NULL,
  author_id uuid REFERENCES public.profiles(id) ON DELETE SET NULL,
  parent_id uuid REFERENCES public.endings(id) ON DELETE CASCADE, -- Self-reference for branching
  title text NOT NULL,
  content text NOT NULL,
  spark_note text, -- Short summary of the change
  version_depth integer DEFAULT 0,
  vote_count integer DEFAULT 0,
  created_at timestamp with time zone DEFAULT now()
);

-- Table: Votes
CREATE TABLE IF NOT EXISTS public.votes (
  id uuid DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id uuid REFERENCES public.profiles(id) ON DELETE CASCADE NOT NULL,
  ending_id uuid REFERENCES public.endings(id) ON DELETE CASCADE NOT NULL,
  value integer CHECK (value IN (1, -1)),
  created_at timestamp with time zone DEFAULT now(),
  UNIQUE(user_id, ending_id)
);

-- Table: Comments
CREATE TABLE IF NOT EXISTS public.comments (
  id uuid DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id uuid REFERENCES public.profiles(id) ON DELETE CASCADE NOT NULL,
  ending_id uuid REFERENCES public.endings(id) ON DELETE CASCADE NOT NULL,
  content text NOT NULL,
  created_at timestamp with time zone DEFAULT now()
);

-- Table: Badges
CREATE TABLE IF NOT EXISTS public.badges (
  id uuid DEFAULT gen_random_uuid() PRIMARY KEY,
  name text NOT NULL,
  description text NOT NULL,
  icon_url text,
  created_at timestamp with time zone DEFAULT now()
);

-- Junction: User Badges
CREATE TABLE IF NOT EXISTS public.user_badges (
  user_id uuid REFERENCES public.profiles(id) ON DELETE CASCADE NOT NULL,
  badge_id uuid REFERENCES public.badges(id) ON DELETE CASCADE NOT NULL,
  earned_at timestamp with time zone DEFAULT now(),
  PRIMARY KEY(user_id, badge_id)
);

-- Row Level Security (RLS) and Triggers (to be refined in Phase 2)
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.stories ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.endings ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.votes ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.comments ENABLE ROW LEVEL SECURITY;
