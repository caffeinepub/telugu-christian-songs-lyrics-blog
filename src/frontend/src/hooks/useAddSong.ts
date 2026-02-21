import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useActor } from './useActor';

interface AddSongParams {
  title: string;
  artist: string;
  album: string;
  category: string;
  lyrics: string;
}

export function useAddSong() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (params: AddSongParams) => {
      if (!actor) throw new Error('Actor not available');
      return actor.addSong(
        params.title,
        params.artist,
        params.album,
        params.category,
        params.lyrics
      );
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['songs'] });
    },
  });
}

