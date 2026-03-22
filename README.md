# FitCheck - AI Personal Stylist

FitCheck is an AI-powered fashion MVP that helps you curate outfits from your personal closet using Claude 3.5 Sonnet and Supabase.

## Features

- **Digital Closet**: Organize your clothing by category (Outerwear, Tops, Bottoms, Footwear, Accessories).
- **AI Outfit Generation**: Get styled for any occasion using Anthropic's Claude 3.5 Sonnet.
- **Randomize**: Feeling adventurous? Let the app pick a random combination from your pieces.
- **Saved Outfits**: Keep track of your favorite combinations in a curated feed.
- **Closet Health**: Get AI-powered insights into your wardrobe composition and style preferences.

## Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Styling**: Tailwind CSS
- **Database**: Supabase
- **AI Engine**: Anthropic Claude 3.5 Sonnet
- **Icons**: Material Symbols Outlined

## Setup Instructions

### 1. Prerequisites
- Node.js and npm/bun installed.
- A Supabase account and project.
- An Anthropic API key.

### 2. Database Setup
Run the following SQL in your Supabase SQL Editor:

\`\`\`sql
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
  items JSONB NOT NULL,
  source TEXT NOT NULL,
  date TEXT NOT NULL
);
\`\`\`

### 3. Environment Variables
Create a \`.env.local\` file in the root directory:

\`\`\`env
NEXT_PUBLIC_SUPABASE_URL=your-supabase-url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-supabase-anon-key
ANTHROPIC_API_KEY=your-anthropic-api-key
\`\`\`

### 4. Install Dependencies
\`\`\`bash
npm install
# or
bun install
\`\`\`

### 5. Run the Application
\`\`\`bash
npm run dev
# or
bun dev
\`\`\`

Open [http://localhost:3000](http://localhost:3000) to see the app.
