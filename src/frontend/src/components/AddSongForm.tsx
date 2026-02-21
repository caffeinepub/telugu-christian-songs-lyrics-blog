import { useState } from 'react';
import { useAddSong } from '../hooks/useAddSong';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { toast } from 'sonner';
import { Loader2 } from 'lucide-react';

export default function AddSongForm() {
  const [title, setTitle] = useState('');
  const [artist, setArtist] = useState('');
  const [album, setAlbum] = useState('');
  const [category, setCategory] = useState('');
  const [lyrics, setLyrics] = useState('');

  const { mutate: addSong, isPending } = useAddSong();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!title.trim() || !artist.trim() || !album.trim() || !category || !lyrics.trim()) {
      toast.error('Please fill in all fields');
      return;
    }

    addSong(
      {
        title: title.trim(),
        artist: artist.trim(),
        album: album.trim(),
        category,
        lyrics: lyrics.trim(),
      },
      {
        onSuccess: () => {
          toast.success('Song added successfully!');
          setTitle('');
          setArtist('');
          setAlbum('');
          setCategory('');
          setLyrics('');
        },
        onError: (error) => {
          toast.error('Failed to add song: ' + error.message);
        },
      }
    );
  };

  return (
    <Card className="max-w-3xl mx-auto">
      <CardHeader>
        <CardTitle className="font-serif text-2xl text-primary">Add New Song</CardTitle>
        <CardDescription>Fill in the details to add a new Telugu Christian song</CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="title">Song Title (Telugu) *</Label>
              <Input
                id="title"
                type="text"
                placeholder="పాట శీర్షిక"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                disabled={isPending}
                className="telugu-text"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="artist">Artist *</Label>
              <Input
                id="artist"
                type="text"
                placeholder="Artist name"
                value={artist}
                onChange={(e) => setArtist(e.target.value)}
                disabled={isPending}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="album">Album *</Label>
              <Input
                id="album"
                type="text"
                placeholder="Album name"
                value={album}
                onChange={(e) => setAlbum(e.target.value)}
                disabled={isPending}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="category">Category *</Label>
              <Select value={category} onValueChange={setCategory} disabled={isPending}>
                <SelectTrigger id="category">
                  <SelectValue placeholder="Select category" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="worship">Worship</SelectItem>
                  <SelectItem value="praise">Praise</SelectItem>
                  <SelectItem value="devotional">Devotional</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="lyrics">Lyrics (Telugu) *</Label>
            <Textarea
              id="lyrics"
              placeholder="పాట సాహిత్యం..."
              value={lyrics}
              onChange={(e) => setLyrics(e.target.value)}
              disabled={isPending}
              rows={12}
              className="telugu-text resize-none"
            />
          </div>

          <Button
            type="submit"
            className="w-full bg-primary hover:bg-primary/90"
            disabled={isPending}
          >
            {isPending ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Adding Song...
              </>
            ) : (
              'Add Song'
            )}
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}

