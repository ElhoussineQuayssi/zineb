-- Create diary entries table
CREATE TABLE diary_entries (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title VARCHAR(200) NOT NULL,
  content TEXT NOT NULL,
  sentiment_score INTEGER DEFAULT 0 CHECK (sentiment_score >= -100 AND sentiment_score <= 100),
  is_private BOOLEAN DEFAULT false,
  created_by UUID DEFAULT auth.uid(),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create star metadata table
CREATE TABLE diary_stars (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  entry_id UUID REFERENCES diary_entries(id) ON DELETE CASCADE UNIQUE,
  x_position DECIMAL(5,2) NOT NULL CHECK (x_position >= 0 AND x_position <= 100),
  y_position DECIMAL(5,2) NOT NULL CHECK (y_position >= 0 AND y_position <= 100),
  brightness DECIMAL(3,2) DEFAULT 1.0 CHECK (brightness >= 0.1 AND brightness <= 2.0),
  constellation_group VARCHAR(50),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create star connections table
CREATE TABLE star_connections (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  star1_id UUID REFERENCES diary_stars(id) ON DELETE CASCADE,
  star2_id UUID REFERENCES diary_stars(id) ON DELETE CASCADE,
  connection_type VARCHAR(20) CHECK (connection_type IN ('date', 'theme', 'emotion', 'related')),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  CONSTRAINT star_connections_different_stars CHECK (star1_id != star2_id)
);

-- Enable Row Level Security (RLS)
ALTER TABLE diary_entries ENABLE ROW LEVEL SECURITY;
ALTER TABLE diary_stars ENABLE ROW LEVEL SECURITY;
ALTER TABLE star_connections ENABLE ROW LEVEL SECURITY;

-- Basic RLS Policies (Allow users to see their own data)
CREATE POLICY "Users can manage their own entries" ON diary_entries
    FOR ALL USING (auth.uid() = created_by);

CREATE POLICY "Users can manage their own stars" ON diary_stars
    FOR ALL USING (
        entry_id IN (SELECT id FROM diary_entries WHERE created_by = auth.uid())
    );

CREATE POLICY "Users can manage their own connections" ON star_connections
    FOR ALL USING (
        star1_id IN (SELECT id FROM diary_stars WHERE entry_id IN (SELECT id FROM diary_entries WHERE created_by = auth.uid()))
    );
