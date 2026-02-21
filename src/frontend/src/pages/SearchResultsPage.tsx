import { useNavigate, useSearch } from '@tanstack/react-router';
import { useSearchSongs } from '../hooks/useSearchSongs';
import SongCard from '../components/SongCard';
import { Button } from '@/components/ui/button';
import { ArrowLeft, Loader2, Search } from 'lucide-react';

export default function SearchResultsPage() {
  const navigate = useNavigate();
  const search = useSearch({ from: '/search' });
  const searchTerm = (search as any)?.q || '';

  const { data: songs, isLoading } = useSearchSongs(searchTerm);

  const handleSongClick = (songId: bigint) => {
    navigate({ to: '/song/$songId', params: { songId: songId.toString() } });
  };

  return (
    <div className="min-h-screen py-8 px-4">
      <div className="container mx-auto">
        <Button
          onClick={() => navigate({ to: '/' })}
          variant="ghost"
          className="mb-6"
        >
          <ArrowLeft className="mr-2 h-4 w-4" />
          Back to Home
        </Button>

        <div className="mb-8">
          <h1 className="text-3xl font-serif font-bold text-primary mb-2">Search Results</h1>
          <p className="text-muted-foreground">
            {searchTerm ? `Showing results for "${searchTerm}"` : 'Enter a search term'}
          </p>
        </div>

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
            <div className="mb-4 flex justify-center">
              <div className="rounded-full bg-muted p-6">
                <Search className="h-12 w-12 text-muted-foreground" />
              </div>
            </div>
            <h2 className="text-2xl font-serif font-bold text-primary mb-2">No Results Found</h2>
            <p className="text-muted-foreground">
              {searchTerm
                ? `No songs found matching "${searchTerm}". Try a different search term.`
                : 'Please enter a search term to find songs.'}
            </p>
          </div>
        )}
      </div>
    </div>
  );
}

