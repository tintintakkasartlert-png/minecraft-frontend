import { apiGet } from '../../../lib/apiClient.js'
import { parsePlayerList } from '../utils/parsePlayerList.js'

export async function getPlayers({ signal } = {}) {
  const raw = await apiGet('/server/players', { signal })
  return parsePlayerList(raw)
}
