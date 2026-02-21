import { Song } from '../backend';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Eye } from 'lucide-react';

interface SongCardProps {
  song: Song;
  onClick: () => void;
}

export default function SongCard({ song, onClick }: SongCardProps) {
  const lyricsPreview = song.lyrics.substring(0, 100) + (song.lyrics.length > 100 ? '...' : '');

  return (
    <Card
      onClick={onClick}
      className="cursor-pointer hover:shadow-spiritual transition-all duration-300 hover:-translate-y-1 bg-card border-border/50"
    >
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between gap-2">
          <CardTitle className="text-lg font-serif text-primary telugu-text line-clamp-2">
            {song.title}
          </CardTitle>
          <Badge variant="secondary" className="shrink-0 text-xs">
            {song.category}
          </Badge>
        </div>
        <p className="text-sm text-muted-foreground font-medium">{song.artist}</p>
      </CardHeader>
      <CardContent>
        <p className="text-sm text-muted-foreground telugu-text line-clamp-3 mb-3">
          {lyricsPreview}
        </p>
        <div className="flex items-center gap-2 text-xs text-muted-foreground">
          <Eye className="h-3 w-3" />
          <span>{Number(song.viewCount)} views</span>
        </div>
      </CardContent>
    </Card>
  );
}

