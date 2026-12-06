import { describe, expect, it } from 'vitest'
import { parsePlayerList } from './parsePlayerList.js'

describe('parsePlayerList', () => {
  it('parses an empty server', () => {
    expect(parsePlayerList('There are 0 of a max of 20 players online: ')).toEqual({
      parsed: true,
      online: 0,
      max: 20,
      players: [],
    })
  })

  it('parses multiple players', () => {
    expect(
      parsePlayerList('There are 2 of a max of 20 players online: Steve, Alex'),
    ).toEqual({ parsed: true, online: 2, max: 20, players: ['Steve', 'Alex'] })
  })

  it('keeps Bedrock (Floodgate) prefixed names', () => {
    const result = parsePlayerList(
      'There are 2 of a max of 50 players online: Steve, .BedrockGuy',
    )
    expect(result.players).toEqual(['Steve', '.BedrockGuy'])
  })

  it('handles the "max of" variant without "a"', () => {
    const result = parsePlayerList('There are 1 of max 10 players online: Steve')
    expect(result).toMatchObject({ parsed: true, online: 1, max: 10 })
  })

  it('strips § color codes', () => {
    const result = parsePlayerList(
      'There are §c1§r of a max of §c20§r players online: §aSteve',
    )
    expect(result).toMatchObject({ parsed: true, online: 1, max: 20, players: ['Steve'] })
  })

  it('falls back to raw text for unexpected formats', () => {
    expect(parsePlayerList('Unknown command')).toEqual({
      parsed: false,
      raw: 'Unknown command',
    })
  })

  it('handles non-string input', () => {
    expect(parsePlayerList(undefined)).toEqual({ parsed: false, raw: '' })
  })
})
