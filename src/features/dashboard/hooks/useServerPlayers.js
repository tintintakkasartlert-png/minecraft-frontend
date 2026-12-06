import { useQuery } from '@tanstack/react-query'
import { getPlayers } from '../api/getPlayers.js'

export const REFRESH_INTERVAL_MS = 10_000

export function useServerPlayers() {
  return useQuery({
    queryKey: ['server', 'players'],
    queryFn: ({ signal }) => getPlayers({ signal }),
    refetchInterval: REFRESH_INTERVAL_MS,
    retry: false,
  })
}
