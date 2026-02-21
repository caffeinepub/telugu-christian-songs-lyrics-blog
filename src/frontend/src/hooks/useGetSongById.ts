import { useQuery } from '@tanstack/react-query';
import { useActor } from './useActor';
import { Song } from '../backend';

export function useGetSongById(songId: string) {
  const { actor, isFetching } = useActor();

  return useQuery<Song>({
    queryKey: ['song', songId],
    queryFn: async () => {
      if (!actor) throw new Error('Actor not available');
      return actor.getSongById(BigInt(songId));
    },
    enabled: !!actor && !isFetching && !!songId,
    retry: false,
  });
}

