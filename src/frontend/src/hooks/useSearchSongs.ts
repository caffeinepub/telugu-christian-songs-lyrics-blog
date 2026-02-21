import { useQuery } from '@tanstack/react-query';
import { useActor } from './useActor';
import { Song } from '../backend';

export function useSearchSongs(searchTerm: string) {
  const { actor, isFetching } = useActor();

  return useQuery<Song[]>({
    queryKey: ['songs', 'search', searchTerm],
    queryFn: async () => {
      if (!actor || !searchTerm) return [];
      return actor.searchSongs(searchTerm);
    },
    enabled: !!actor && !isFetching && !!searchTerm,
  });
}

