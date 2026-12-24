import { createServerFn } from '@tanstack/react-start'
import { getStore } from '@netlify/blobs'

const SCOREBOARD_PASSWORD = 'L13FAMILY2026'

export type ScoreboardRound = {
  points: Record<string, number>
  penalty: number
  winner: string
}

export type ScoreboardGame = {
  id: string
  title: string
  players: string[]
  rounds: ScoreboardRound[]
  createdAt: string
  updatedAt: string
}

function requireAuth(password: string) {
  if (password.trim().toUpperCase() !== SCOREBOARD_PASSWORD) {
    throw new Error('Unauthorized')
  }
}

function store() {
  return getStore({ name: 'l13-scoreboard', consistency: 'strong' })
}

async function readGames(): Promise<ScoreboardGame[]> {
  const data = await store().get('games', { type: 'json' })
  return Array.isArray(data) ? (data as ScoreboardGame[]) : []
}

async function writeGames(games: ScoreboardGame[]) {
  await store().setJSON('games', games)
}

function sortedGames(games: ScoreboardGame[]) {
  return [...games].sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
}

export const getScoreboardGames = createServerFn({ method: 'POST' })
  .inputValidator((data: { password: string }) => data)
  .handler(async ({ data }) => {
    requireAuth(data.password)
    return { games: sortedGames(await readGames()) }
  })

export const createScoreboardGame = createServerFn({ method: 'POST' })
  .inputValidator((data: { password: string; title: string; players: string[] }) => data)
  .handler(async ({ data }) => {
    requireAuth(data.password)
    const players = data.players.map((p) => p.trim()).filter(Boolean)
    if (players.length < 2) throw new Error('Need at least 2 players.')

    const now = new Date().toISOString()
    const game: ScoreboardGame = {
      id: crypto.randomUUID(),
      title: data.title.trim() || now.slice(0, 10),
      players,
      rounds: [],
      createdAt: now,
      updatedAt: now,
    }

    const games = await readGames()
    games.push(game)
    await writeGames(games)
    return { game }
  })

export const addScoreboardRound = createServerFn({ method: 'POST' })
  .inputValidator((data: { password: string; gameId: string; round: ScoreboardRound }) => data)
  .handler(async ({ data }) => {
    requireAuth(data.password)
    const games = await readGames()
    const game = games.find((g) => g.id === data.gameId)
    if (!game) throw new Error('Game not found.')
    game.rounds.push(data.round)
    game.updatedAt = new Date().toISOString()
    await writeGames(games)
    return { game }
  })

export const undoLastScoreboardRound = createServerFn({ method: 'POST' })
  .inputValidator((data: { password: string; gameId: string }) => data)
  .handler(async ({ data }) => {
    requireAuth(data.password)
    const games = await readGames()
    const game = games.find((g) => g.id === data.gameId)
    if (!game) throw new Error('Game not found.')
    game.rounds = game.rounds.slice(0, -1)
    game.updatedAt = new Date().toISOString()
    await writeGames(games)
    return { game }
  })

export const deleteScoreboardGame = createServerFn({ method: 'POST' })
  .inputValidator((data: { password: string; gameId: string }) => data)
  .handler(async ({ data }) => {
    requireAuth(data.password)
    const games = (await readGames()).filter((g) => g.id !== data.gameId)
    await writeGames(games)
    return { success: true }
  })
