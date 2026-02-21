import { useParams, useNavigate } from '@tanstack/react-router';
import { useGetSongById } from '../hooks/useGetSongById';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { ArrowLeft, Eye, Calendar, Music } from 'lucide-react';
import { Loader2 } from 'lucide-react';

export default function SongDetailPage() {
  const { songId } = useParams({ from: '/song/$songId' });
  const navigate = useNavigate();
  const { data: song, isLoading, error } = useGetSongById(songId);

  if (isLoading) {
    return (
      <div className="min-h-[60vh] flex justify-center items-center">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  if (error || !song) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center px-4">
        <h2 className="text-2xl font-serif font-bold text-primary mb-4">Song Not Found</h2>
        <p className="text-muted-foreground mb-6">The song you're looking for doesn't exist.</p>
        <Button onClick={() => navigate({ to: '/' })} className="bg-primary hover:bg-primary/90">
          <ArrowLeft className="mr-2 h-4 w-4" />
          Back to Home
        </Button>
      </div>
    );
  }

  const dateAdded = new Date(Number(song.dateAdded) / 1000000);

  return (
    <div className="min-h-screen py-8 px-4">
      <div className="container mx-auto max-w-4xl">
        <Button
          onClick={() => navigate({ to: '/' })}
          variant="ghost"
          className="mb-6"
        >
          <ArrowLeft className="mr-2 h-4 w-4" />
          Back to Songs
        </Button>

        <Card className="spiritual-glow">
          <CardHeader className="space-y-4">
            <div className="flex items-start justify-between gap-4">
              <CardTitle className="text-3xl md:text-4xl font-serif text-primary telugu-text">
                {song.title}
              </CardTitle>
              <Badge variant="secondary" className="shrink-0">
                {song.category}
              </Badge>
            </div>

            <div className="flex flex-wrap gap-4 text-sm text-muted-foreground">
              <div className="flex items-center gap-2">
                <Music className="h-4 w-4" />
                <span className="font-medium">{song.artist}</span>
              </div>
              <div className="flex items-center gap-2">
                <Eye className="h-4 w-4" />
                <span>{Number(song.viewCount)} views</span>
              </div>
              <div className="flex items-center gap-2">
                <Calendar className="h-4 w-4" />
                <span>{dateAdded.toLocaleDateString()}</span>
              </div>
            </div>

            {song.album && (
              <p className="text-sm text-muted-foreground">
                <span className="font-medium">Album:</span> {song.album}
              </p>
            )}
          </CardHeader>

          <Separator />

          <CardContent className="pt-6">
            <h3 className="text-xl font-serif font-semibold text-primary mb-4">Lyrics</h3>
            <div className="lyrics-container telugu-text text-base leading-loose bg-muted/30 p-6 rounded-lg">
              {song.lyrics}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

