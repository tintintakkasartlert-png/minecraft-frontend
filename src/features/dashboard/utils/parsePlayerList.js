// Matches the RCON `list` response, e.g.
// "There are 2 of a max of 20 players online: Steve, Alex"
// Some versions use "max of 20" vs "a max of 20", so the "a " is optional.
const LIST_PATTERN =
  /There are (\d+) of (?:a )?max(?: of)? (\d+) players online:?\s*(.*)$/is

/**
 * Parse the raw RCON `list` output.
 * @param {string} raw
 * @returns {{ parsed: true, online: number, max: number, players: string[] } | { parsed: false, raw: string }}
 */
export function parsePlayerList(raw) {
  if (typeof raw !== 'string') {
    return { parsed: false, raw: String(raw ?? '') }
  }

  // Strip Minecraft § color/format codes some servers include.
  const text = raw.replace(/§./g, '').trim()
  const match = text.match(LIST_PATTERN)

  if (!match) {
    return { parsed: false, raw: text }
  }

  const players = match[3]
    .split(',')
    .map((name) => name.trim())
    .filter(Boolean)

  return {
    parsed: true,
    online: Number(match[1]),
    max: Number(match[2]),
    players,
  }
}
