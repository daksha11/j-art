export interface Artwork {
  id: string;
  title: string;
  description: string | null;
  price: number | null;
  category: 'Digital' | 'Sketch' | 'Painting' | 'Mixed Media';
  medium: string | null;
  image_url: string;
  is_available: boolean;
  is_featured: boolean;
  created_at: string;
  updated_at: string;
}

export interface ArtworkCardProps {
  artwork: Artwork;
}

export interface ArtworkGridProps {
  artworks: Artwork[];
  isLoading?: boolean;
}
