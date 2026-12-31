import { createServerFn } from '@tanstack/react-start'
import { getStore } from '@netlify/blobs'

export type ScoreboardRound = {
  points: Record<string, number>
  penalty: number
  winner: string
  /** Who dealt the cards for this round. Optional for rounds recorded before this field existed. */
  dealer?: string
}

export type ScoreboardGame = {
  id: string
  title: string
  players: string[]
  rounds: ScoreboardRound[]
  createdAt: string
  updatedAt: string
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

export const getScoreboardGames = createServerFn({ method: 'POST' }).handler(async () => {
  return { games: sortedGames(await readGames()) }
})

export const createScoreboardGame = createServerFn({ method: 'POST' })
  .inputValidator((data: { title: string; players: string[] }) => data)
  .handler(async ({ data }) => {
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
  .inputValidator((data: { gameId: string; round: ScoreboardRound }) => data)
  .handler(async ({ data }) => {
    const games = await readGames()
    const game = games.find((g) => g.id === data.gameId)
    if (!game) throw new Error('Game not found.')
    game.rounds.push(data.round)
    game.updatedAt = new Date().toISOString()
    await writeGames(games)
    return { game }
  })

export const undoLastScoreboardRound = createServerFn({ method: 'POST' })
  .inputValidator((data: { gameId: string }) => data)
  .handler(async ({ data }) => {
    const games = await readGames()
    const game = games.find((g) => g.id === data.gameId)
    if (!game) throw new Error('Game not found.')
    game.rounds = game.rounds.slice(0, -1)
    game.updatedAt = new Date().toISOString()
    await writeGames(games)
    return { game }
  })

export const deleteScoreboardGame = createServerFn({ method: 'POST' })
  .inputValidator((data: { gameId: string }) => data)
  .handler(async ({ data }) => {
    const games = (await readGames()).filter((g) => g.id !== data.gameId)
    await writeGames(games)
    return { success: true }
  })
