import { useQuery } from '@tanstack/react-query';
import { useActor } from './useActor';
import { Song } from '../backend';

export function useGetSongsByCategory(category: string | null) {
  const { actor, isFetching } = useActor();

  return useQuery<Song[]>({
    queryKey: ['songs', 'category', category],
    queryFn: async () => {
      if (!actor || !category) return [];
      return actor.getSongsByCategory(category);
    },
    enabled: !!actor && !isFetching && !!category,
  });
}

