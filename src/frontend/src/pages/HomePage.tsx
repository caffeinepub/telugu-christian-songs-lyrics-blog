import { useState } from 'react';
import { useNavigate } from '@tanstack/react-router';
import { useGetAllSongs } from '../hooks/useGetAllSongs';
import { useGetSongsByCategory } from '../hooks/useGetSongsByCategory';
import SongCard from '../components/SongCard';
import CategoryFilter from '../components/CategoryFilter';
import { Loader2 } from 'lucide-react';

export default function HomePage() {
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const navigate = useNavigate();

  const { data: allSongs, isLoading: allSongsLoading } = useGetAllSongs();
  const { data: categorySongs, isLoading: categoryLoading } = useGetSongsByCategory(selectedCategory);

  const songs = selectedCategory ? categorySongs : allSongs;
  const isLoading = selectedCategory ? categoryLoading : allSongsLoading;

  const handleSongClick = (songId: bigint) => {
    navigate({ to: '/song/$songId', params: { songId: songId.toString() } });
  };

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section
        className="hero-gradient text-white py-20 px-4"
        style={{
          backgroundImage: 'url(/assets/generated/hero-background.dim_1920x600.png)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundBlendMode: 'overlay',
        }}
      >
        <div className="container mx-auto text-center">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold mb-4 animate-fade-in">
            Telugu Christian Lyrics
          </h1>
          <p className="text-xl md:text-2xl mb-2 telugu-text opacity-95">
            తెలుగు క్రైస్తవ పాటల సాహిత్యం
          </p>
          <p className="text-lg opacity-90 max-w-2xl mx-auto">
            Discover and worship with beautiful Telugu Christian song lyrics
          </p>
        </div>
      </section>

      {/* Category Filter */}
      <section className="py-8 px-4 bg-muted/30">
        <div className="container mx-auto">
          <CategoryFilter
            selectedCategory={selectedCategory}
            onCategoryChange={setSelectedCategory}
          />
        </div>
      </section>

      {/* Songs Grid */}
      <section className="py-12 px-4">
        <div className="container mx-auto">
          {isLoading ? (
            <div className="flex justify-center items-center py-20">
              <Loader2 className="h-8 w-8 animate-spin text-primary" />
            </div>
          ) : songs && songs.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {songs.map((song) => (
                <SongCard
                  key={song.id.toString()}
                  song={song}
                  onClick={() => handleSongClick(song.id)}
                />
              ))}
            </div>
          ) : (
            <div className="text-center py-20">
              <p className="text-muted-foreground text-lg">
                {selectedCategory
                  ? `No songs found in the ${selectedCategory} category`
                  : 'No songs available yet'}
              </p>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}

