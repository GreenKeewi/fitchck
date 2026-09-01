# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
npm run dev      # Start development server (http://localhost:3000)
npm run build    # Production build
npm run lint     # Run ESLint
```

No test suite is configured.

## Environment Variables

Create `.env.local` with:
```
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
ANTHROPIC_API_KEY=
```

## Architecture

**FitCheck** is a Next.js 15 App Router app — an AI-powered personal stylist that generates outfits from a user's digital closet.

### Data Layer
- **Supabase** (PostgreSQL): three tables — `items` (clothing), `outfits` (saved/generated), `profiles` (user style prefs). See `supabase_schema.sql` for schema.
- Client singleton at `src/lib/supabase.ts`, accessed directly from both Server Components and Client Components (uses the public anon key).
- **Anthropic SDK** singleton at `src/lib/anthropic.ts`, used only server-side in the route handler.

### Core Data Types (`src/types/index.ts`)
- `Item`: clothing piece with `category` (`Outerwear | Tops | Bottoms | Footwear | Accessories`), `image_url`, optional `description`
- `Outfit`: saved outfit with `items: Item[]` stored as JSONB, `source: 'AI' | 'Random' | 'Manual'`
- `Profile`: user style preferences including `ai_boldness` (0–100 slider), `vibe`, `icons`, `fav_color`

### AI Outfit Generation (`src/app/api/generate-fit/route.ts`)
Single POST endpoint `/api/generate-fit`. Accepts `{ vibe, mode }`:
- **AI/Vibe mode**: fetches all items from Supabase, sends item IDs + user vibe to `claude-3-5-sonnet-20241022`, parses JSON response containing selected item IDs per category
- **Random mode**: `selectRandomOutfit()` always picks Tops + Bottoms, 50% chance for optional categories

### Pages
- `/` — closet/home (browse items by category)
- `/generate` — outfit generation UI (mode selector, vibe input, mannequin-style stacked display)
- `/saved` — saved outfits feed
- `/settings` — profile configuration

### UI Patterns
- Mobile-first layout, Tailwind CSS with brand color `#a9ee57` (lime green) and dark text `#254100`/`#2f2e2e`
- `material-symbols-outlined` icon font loaded via Google Fonts in `layout.tsx`
- `BottomNav` and `Header` are shared layout components wrapping all pages
- `cn()` utility (clsx + tailwind-merge) available via `src/lib/utils` pattern
