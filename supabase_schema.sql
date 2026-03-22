-- Profiles Table
CREATE TABLE profiles (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name TEXT NOT NULL,
  vibe TEXT,
  icons TEXT,
  go_to_combo TEXT,
  fav_color TEXT,
  ai_boldness INTEGER DEFAULT 33,
  location TEXT,
  avatar_url TEXT
);

-- Items Table (Clothing)
CREATE TABLE items (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  name TEXT NOT NULL,
  category TEXT NOT NULL,
  image_url TEXT NOT NULL,
  description TEXT
);

-- Outfits Table (Saved/Generated)
CREATE TABLE outfits (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  name TEXT NOT NULL,
  items JSONB NOT NULL, -- Store as array of item IDs or full objects
  source TEXT NOT NULL,
  date TEXT NOT NULL
);
