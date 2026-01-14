-- =====================================================
-- Artfolio Database Schema for Supabase
-- =====================================================
-- This file contains all the SQL needed to set up your
-- Supabase database for the Artfolio MVP
-- =====================================================

-- 1. Create the artworks table
-- =====================================================
CREATE TABLE IF NOT EXISTS artworks (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  title TEXT NOT NULL,
  description TEXT,
  price NUMERIC(10, 2),
  category TEXT CHECK (category IN ('Digital', 'Sketch', 'Painting', 'Mixed Media')),
  medium TEXT,
  image_url TEXT NOT NULL,
  is_available BOOLEAN DEFAULT TRUE,
  is_featured BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::TEXT, NOW()) NOT NULL,
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::TEXT, NOW()) NOT NULL
);

-- 2. Create indexes for better performance
-- =====================================================
CREATE INDEX IF NOT EXISTS idx_artworks_featured 
  ON artworks(is_featured) 
  WHERE is_featured = TRUE;

CREATE INDEX IF NOT EXISTS idx_artworks_available 
  ON artworks(is_available) 
  WHERE is_available = TRUE;

CREATE INDEX IF NOT EXISTS idx_artworks_category 
  ON artworks(category);

CREATE INDEX IF NOT EXISTS idx_artworks_created_at 
  ON artworks(created_at DESC);

-- 3. Enable Row Level Security (RLS)
-- =====================================================
ALTER TABLE artworks ENABLE ROW LEVEL SECURITY;

-- 4. Create RLS Policies
-- =====================================================
-- Allow public read access to all artworks
CREATE POLICY "Allow public read access" 
  ON artworks 
  FOR SELECT 
  USING (TRUE);

-- Only authenticated users can insert (for admin use)
-- Note: In MVP, you'll manage artworks directly via Supabase dashboard
CREATE POLICY "Allow authenticated insert" 
  ON artworks 
  FOR INSERT 
  WITH CHECK (auth.role() = 'authenticated');

-- Only authenticated users can update
CREATE POLICY "Allow authenticated update" 
  ON artworks 
  FOR UPDATE 
  USING (auth.role() = 'authenticated');

-- Only authenticated users can delete
CREATE POLICY "Allow authenticated delete" 
  ON artworks 
  FOR DELETE 
  USING (auth.role() = 'authenticated');

-- 5. Create function to automatically update updated_at timestamp
-- =====================================================
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- 6. Create trigger to call the function
-- =====================================================
CREATE TRIGGER update_artworks_updated_at 
  BEFORE UPDATE ON artworks
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();

-- 7. Insert sample data for testing (optional)
-- =====================================================
-- Uncomment the following section to add sample artworks
-- You can modify or remove these after uploading real artwork

/*
INSERT INTO artworks (title, description, price, category, medium, image_url, is_featured, is_available) VALUES
  (
    'Abstract Dreams',
    'A vibrant exploration of color and form, blending digital techniques with artistic vision.',
    150.00,
    'Digital',
    'Digital Art',
    'https://placeholder-url.com/abstract-dreams.jpg',
    TRUE,
    TRUE
  ),
  (
    'Urban Sketches',
    'Capturing the essence of city life through quick, expressive pencil strokes.',
    80.00,
    'Sketch',
    'Pencil on Paper',
    'https://placeholder-url.com/urban-sketches.jpg',
    TRUE,
    TRUE
  ),
  (
    'Sunset Serenity',
    'A peaceful landscape painting showcasing the beauty of golden hour.',
    200.00,
    'Painting',
    'Acrylic on Canvas',
    'https://placeholder-url.com/sunset-serenity.jpg',
    TRUE,
    TRUE
  );
*/

-- =====================================================
-- Storage Bucket Setup Instructions
-- =====================================================
-- Note: Storage buckets must be created via Supabase Dashboard
-- Go to Storage section and create a bucket named 'artworks'
-- 
-- After creating the bucket, run this SQL to set up policies:

-- Storage policy for public read access
-- CREATE POLICY "Public Access"
--   ON storage.objects FOR SELECT
--   USING ( bucket_id = 'artworks' );

-- Storage policy for authenticated upload
-- CREATE POLICY "Authenticated Upload"
--   ON storage.objects FOR INSERT
--   WITH CHECK ( bucket_id = 'artworks' AND auth.role() = 'authenticated' );

-- =====================================================
-- Post-Setup Checklist
-- =====================================================
-- [ ] Run this SQL in Supabase SQL Editor
-- [ ] Create 'artworks' storage bucket
-- [ ] Set bucket to public
-- [ ] Add storage policies (see above)
-- [ ] Copy Supabase URL and Anon Key to .env.local
-- [ ] Upload your first artwork image
-- [ ] Add your first artwork entry via dashboard
