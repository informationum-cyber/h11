import { createFileRoute } from '@tanstack/react-router'
import { useEffect, useState } from 'react'
import { AlertCircle, Plus, Trash2, Trophy, ArrowLeft, X } from 'lucide-react'
import { QuizHeader, QuizFooter } from '../components/QuizChrome'
import {
  getScoreboardGames,
  createScoreboardGame,
  addScoreboardRound,
  undoLastScoreboardRound,
  deleteScoreboardGame,
  type ScoreboardGame,
} from '../server/scoreboard.functions'

export const Route = createFileRoute('/l13-scoreboard')({
  component: RouteComponent,
})

const ELIMINATION_THRESHOLD = 50

function fmtDate(iso: string) {
  try {
    return new Date(iso).toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' })
  } catch {
    return ''
  }
}

function computeGame(game: ScoreboardGame) {
  const totals: Record<string, number> = {}
  const eliminatedAt: Record<string, number> = {}
  game.players.forEach((p) => (totals[p] = 0))

  game.rounds.forEach((round, idx) => {
    game.players.forEach((p) => {
      if (eliminatedAt[p] !== undefined) return
      const contribution = p === round.winner ? 0 : (round.points[p] || 0) + (round.penalty || 0)
      totals[p] += contribution
      if (totals[p] >= ELIMINATION_THRESHOLD) eliminatedAt[p] = idx + 1
    })
  })

  const active = game.players.filter((p) => eliminatedAt[p] === undefined)
  const finished = active.length <= 1 && game.players.length > 1
  const champion = finished ? active[0] : null
  return { totals, eliminatedAt, active, finished, champion }
}

type Stage = 'list' | 'new' | 'game'

function RouteComponent() {
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  const [games, setGames] = useState<ScoreboardGame[]>([])
  const [stage, setStage] = useState<Stage>('list')
  const [activeGameId, setActiveGameId] = useState<string | null>(null)

  // new game draft
  const [draftTitle, setDraftTitle] = useState('')
  const [draftPlayers, setDraftPlayers] = useState<string[]>(['', ''])
  const [creating, setCreating] = useState(false)

  // round entry draft
  const [draftPoints, setDraftPoints] = useState<Record<string, string>>({})
  const [draftPenalty, setDraftPenalty] = useState('')
  const [draftWinner, setDraftWinner] = useState<string | null>(null)
  const [draftDealer, setDraftDealer] = useState<string | null>(null)
  const [savingRound, setSavingRound] = useState(false)
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null)

  async function loadGames() {
    setLoading(true)
    setError('')
    try {
      const result = await getScoreboardGames()
      setGames(result.games)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load games.')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    loadGames()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  function goToList() {
    setStage('list')
    setActiveGameId(null)
    setConfirmDeleteId(null)
  }

  function goToNewGame() {
    setDraftTitle('')
    setDraftPlayers(['', ''])
    setStage('new')
  }

  function goToGame(id: string) {
    setDraftPoints({})
    setDraftPenalty('')
    setDraftWinner(null)
    setDraftDealer(null)
    setActiveGameId(id)
    setStage('game')
  }

  async function handleCreateGame(e: React.FormEvent) {
    e.preventDefault()
    const players = draftPlayers.map((p) => p.trim()).filter(Boolean)
    if (players.length < 2) return
    setCreating(true)
    setError('')
    try {
      const result = await createScoreboardGame({ data: { title: draftTitle, players } })
      setGames((prev) => [result.game, ...prev])
      goToGame(result.game.id)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to create game.')
    } finally {
      setCreating(false)
    }
  }

  function updateGameInList(updated: ScoreboardGame) {
    setGames((prev) => prev.map((g) => (g.id === updated.id ? updated : g)))
  }

  async function handleSaveRound() {
    if (!activeGameId || !draftWinner || !draftDealer) return
    const game = games.find((g) => g.id === activeGameId)
    if (!game) return
    const { active } = computeGame(game)

    const points: Record<string, number> = {}
    active.forEach((p) => {
      if (p !== draftWinner) points[p] = Number(draftPoints[p]) || 0
    })

    setSavingRound(true)
    setError('')
    try {
      const result = await addScoreboardRound({
        data: {
          gameId: activeGameId,
          round: { points, penalty: Number(draftPenalty) || 0, winner: draftWinner, dealer: draftDealer },
        },
      })
      updateGameInList(result.game)
      setDraftPoints({})
      setDraftPenalty('')
      setDraftWinner(null)
      setDraftDealer(null)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to save round.')
    } finally {
      setSavingRound(false)
    }
  }

  async function handleUndo() {
    if (!activeGameId) return
    try {
      const result = await undoLastScoreboardRound({ data: { gameId: activeGameId } })
      updateGameInList(result.game)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to undo round.')
    }
  }

  async function handleDelete(id: string) {
    if (confirmDeleteId !== id) {
      setConfirmDeleteId(id)
      return
    }
    try {
      await deleteScoreboardGame({ data: { gameId: id } })
      setGames((prev) => prev.filter((g) => g.id !== id))
      goToList()
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to delete game.')
    }
  }

  const activeGame = games.find((g) => g.id === activeGameId) || null

  return (
    <div className="min-h-screen bg-white text-gray-900 font-sans">
      <QuizHeader />

      <main className="w-full max-w-2xl mx-auto px-6 py-16">
          <div>
            {error && (
              <div className="flex items-start gap-3 bg-red-50 text-red-700 rounded-lg p-4 mb-6 text-sm">
                <AlertCircle size={18} className="shrink-0 mt-0.5" />
                <p>{error}</p>
              </div>
            )}

            {stage === 'list' && (
              <div>
                <h1 className="text-3xl font-bold text-[#143D2D] mb-1">21 Cards Scoreboard</h1>
                <p className="text-gray-600 font-light text-sm mb-8">L13 Family</p>

                <div className="rounded-2xl border border-gray-100 divide-y divide-gray-100 mb-6">
                  {loading && games.length === 0 && <p className="text-gray-500 text-sm p-6">Loading…</p>}
                  {!loading && games.length === 0 && (
                    <p className="text-gray-500 text-sm p-6">No games yet. Start your first one below.</p>
                  )}
                  {games.map((g) => {
                    const { finished, champion } = computeGame(g)
                    return (
                      <button
                        key={g.id}
                        onClick={() => goToGame(g.id)}
                        className="w-full flex items-center justify-between gap-4 p-4 text-left hover:bg-gray-50 transition-colors"
                      >
                        <div>
                          <div className="font-semibold text-[#143D2D]">{g.title}</div>
                          <div className="text-xs text-gray-400 mt-0.5">
                            {g.players.length} players &middot; {fmtDate(g.createdAt)}
                          </div>
                        </div>
                        <span
                          className={`text-xs font-semibold px-3 py-1 rounded-full whitespace-nowrap ${
                            finished ? 'bg-[#1E5C3A] text-white' : 'bg-gray-100 text-gray-500'
                          }`}
                        >
                          {finished ? `${champion} won` : `${g.rounds.length} round${g.rounds.length === 1 ? '' : 's'}`}
                        </span>
                      </button>
                    )
                  })}
                </div>

                <button
                  onClick={goToNewGame}
                  className="w-full inline-flex items-center justify-center gap-2 bg-[#1E5C3A] hover:bg-[#144D2E] text-white px-6 py-3 rounded-sm font-medium transition-colors"
                >
                  <Plus size={18} /> New Game
                </button>
              </div>
            )}

            {stage === 'new' && (
              <div>
                <button
                  onClick={goToList}
                  className="inline-flex items-center gap-2 text-sm text-gray-500 hover:text-[#1E5C3A] mb-6"
                >
                  <ArrowLeft size={16} /> Back
                </button>
                <h1 className="text-2xl font-bold text-[#143D2D] mb-6">New Game</h1>
                <form onSubmit={handleCreateGame} className="rounded-2xl border border-gray-100 p-6 space-y-5">
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wide text-gray-400 mb-1">
                      Game name
                    </label>
                    <input
                      type="text"
                      value={draftTitle}
                      onChange={(e) => setDraftTitle(e.target.value)}
                      placeholder="e.g. Dec 24 Krithi house"
                      className="w-full px-4 py-2.5 border border-gray-200 rounded-sm focus:outline-none focus:border-[#1E5C3A]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wide text-gray-400 mb-2">
                      Players
                    </label>
                    <div className="space-y-2">
                      {draftPlayers.map((name, i) => (
                        <div key={i} className="flex gap-2">
                          <input
                            type="text"
                            value={name}
                            onChange={(e) => {
                              const next = [...draftPlayers]
                              next[i] = e.target.value
                              setDraftPlayers(next)
                            }}
                            placeholder={`Player ${i + 1} name`}
                            maxLength={24}
                            className="flex-1 px-4 py-2.5 border border-gray-200 rounded-sm focus:outline-none focus:border-[#1E5C3A]"
                          />
                          {draftPlayers.length > 2 && (
                            <button
                              type="button"
                              onClick={() => setDraftPlayers(draftPlayers.filter((_, idx) => idx !== i))}
                              className="w-10 h-10 shrink-0 flex items-center justify-center bg-red-50 text-red-500 rounded-sm"
                              aria-label="Remove player"
                            >
                              <X size={16} />
                            </button>
                          )}
                        </div>
                      ))}
                    </div>
                    <button
                      type="button"
                      onClick={() => setDraftPlayers([...draftPlayers, ''])}
                      className="mt-2 inline-flex items-center gap-1 text-sm text-[#1E5C3A] font-medium"
                    >
                      <Plus size={14} /> Add player
                    </button>
                  </div>
                  <button
                    type="submit"
                    disabled={creating || draftPlayers.filter((p) => p.trim()).length < 2}
                    className="w-full bg-[#1E5C3A] hover:bg-[#144D2E] disabled:opacity-40 text-white px-6 py-3 rounded-sm font-medium transition-colors"
                  >
                    {creating ? 'Starting…' : 'Start Game'}
                  </button>
                  <p className="text-xs text-gray-400">Need at least 2 players.</p>
                </form>
              </div>
            )}

            {stage === 'game' && activeGame && (
              <GameView
                game={activeGame}
                onBack={goToList}
                draftPoints={draftPoints}
                setDraftPoints={setDraftPoints}
                draftPenalty={draftPenalty}
                setDraftPenalty={setDraftPenalty}
                draftWinner={draftWinner}
                setDraftWinner={setDraftWinner}
                draftDealer={draftDealer}
                setDraftDealer={setDraftDealer}
                onSaveRound={handleSaveRound}
                savingRound={savingRound}
                onUndo={handleUndo}
                onDelete={() => handleDelete(activeGame.id)}
                confirmDelete={confirmDeleteId === activeGame.id}
              />
            )}
          </div>
      </main>

      <QuizFooter />
    </div>
  )
}

function GameView({
  game,
  onBack,
  draftPoints,
  setDraftPoints,
  draftPenalty,
  setDraftPenalty,
  draftWinner,
  setDraftWinner,
  draftDealer,
  setDraftDealer,
  onSaveRound,
  savingRound,
  onUndo,
  onDelete,
  confirmDelete,
}: {
  game: ScoreboardGame
  onBack: () => void
  draftPoints: Record<string, string>
  setDraftPoints: (v: Record<string, string>) => void
  draftPenalty: string
  setDraftPenalty: (v: string) => void
  draftWinner: string | null
  setDraftWinner: (v: string | null) => void
  draftDealer: string | null
  setDraftDealer: (v: string | null) => void
  onSaveRound: () => void
  savingRound: boolean
  onUndo: () => void
  onDelete: () => void
  confirmDelete: boolean
}) {
  const { totals, eliminatedAt, active, finished, champion } = computeGame(game)

  const leader = !finished && game.rounds.length > 0 && active.length > 0
    ? active.reduce((a, b) => (totals[a] <= totals[b] ? a : b))
    : null
  const loser = !finished && game.rounds.length > 0 && active.length > 0
    ? active.reduce((a, b) => (totals[a] >= totals[b] ? a : b))
    : null
  const showLeaderLoser = leader !== null && loser !== null && leader !== loser

  return (
    <div>
      <button onClick={onBack} className="inline-flex items-center gap-2 text-sm text-gray-500 hover:text-[#1E5C3A] mb-6">
        <ArrowLeft size={16} /> Back
      </button>
      <h1 className="text-2xl font-bold text-[#143D2D] mb-6">{game.title}</h1>

      {showLeaderLoser && (
        <div className="flex gap-3 mb-6">
          <div className="flex-1 bg-amber-50 border-2 border-amber-400 rounded-2xl p-4 text-center animate-pulse">
            <div className="text-3xl mb-1">👑</div>
            <div className="text-[11px] uppercase tracking-wide text-amber-600 font-bold">Leading</div>
            <div className="text-lg font-extrabold text-amber-700 truncate">{leader}</div>
            <div className="text-xs text-amber-500">{totals[leader!]} pts</div>
          </div>
          <div className="flex-1 bg-red-50 border-2 border-red-400 rounded-2xl p-4 text-center animate-pulse">
            <div className="text-3xl mb-1">😭</div>
            <div className="text-[11px] uppercase tracking-wide text-red-600 font-bold">Losing</div>
            <div className="text-lg font-extrabold text-red-700 truncate">{loser}</div>
            <div className="text-xs text-red-500">{totals[loser!]} pts</div>
          </div>
        </div>
      )}

      {finished && (
        <div className="bg-[#1E5C3A] text-white rounded-2xl text-center py-8 px-6 mb-6">
          <Trophy size={32} className="mx-auto mb-2" />
          <h2 className="text-xl font-bold">{champion} wins!</h2>
          <p className="text-white/80 text-sm mt-1">Everyone else reached {ELIMINATION_THRESHOLD}.</p>
        </div>
      )}

      {game.rounds.length > 0 && (
        <div className="rounded-2xl border border-gray-100 overflow-x-auto mb-6">
          <table className="w-full text-sm">
            <thead>
              <tr className="text-xs text-gray-400 uppercase tracking-wide">
                <th className="text-left p-3 sticky left-0 bg-white">Round</th>
                <th className="p-3 text-center whitespace-nowrap">Dealer</th>
                {game.players.map((p) => (
                  <th key={p} className="p-3 text-center whitespace-nowrap">
                    {p}
                  </th>
                ))}
                <th className="p-3 text-center">Penalty</th>
              </tr>
            </thead>
            <tbody>
              {game.rounds.map((round, idx) => (
                <tr key={idx} className="border-t border-gray-100">
                  <td className="p-3 sticky left-0 bg-white font-medium">{idx + 1}</td>
                  <td className="p-3 text-center text-gray-500 whitespace-nowrap">{round.dealer || '—'}</td>
                  {game.players.map((p) => {
                    const wasOutBefore = eliminatedAt[p] !== undefined && eliminatedAt[p] < idx + 1
                    if (wasOutBefore) {
                      return (
                        <td key={p} className="p-3 text-center text-gray-300 italic">
                          &mdash;
                        </td>
                      )
                    }
                    const isWinner = p === round.winner
                    const contribution = isWinner ? 0 : (round.points[p] || 0) + (round.penalty || 0)
                    return (
                      <td key={p} className={`p-3 text-center ${isWinner ? 'text-[#1E5C3A] font-bold' : ''}`}>
                        {isWinner ? '0 ★' : contribution}
                      </td>
                    )
                  })}
                  <td className="p-3 text-center">{round.penalty}</td>
                </tr>
              ))}
              <tr className="border-t-2 border-gray-200 font-bold">
                <td className="p-3 sticky left-0 bg-white">Total</td>
                <td className="p-3" />
                {game.players.map((p) => (
                  <td key={p} className={`p-3 text-center ${eliminatedAt[p] !== undefined ? 'text-gray-400' : ''}`}>
                    {totals[p]}
                    {eliminatedAt[p] !== undefined ? ' OUT' : ''}
                  </td>
                ))}
                <td className="p-3" />
              </tr>
            </tbody>
          </table>
        </div>
      )}

      {!finished && (
        <div className="rounded-2xl border border-gray-100 p-6 mb-6">
          <p className="text-sm font-semibold text-[#143D2D] mb-4">Add round {game.rounds.length + 1}</p>
          <div className="mb-5">
            <label className="block text-xs font-semibold uppercase tracking-wide text-gray-400 mb-2">
              Dealer for this round
            </label>
            <div className="flex flex-wrap gap-2">
              {active.map((p) => (
                <button
                  key={p}
                  type="button"
                  onClick={() => setDraftDealer(p)}
                  className={`px-4 py-2 rounded-full text-sm font-medium border transition-colors ${
                    draftDealer === p
                      ? 'bg-[#1E5C3A] text-white border-[#1E5C3A]'
                      : 'border-gray-200 text-gray-600 hover:border-[#1E5C3A]'
                  }`}
                >
                  {p}
                </button>
              ))}
            </div>
          </div>
          <div className="divide-y divide-gray-100 mb-5">
            {active.map((p) => {
              const isWinner = draftWinner === p
              return (
                <div key={p} className="flex items-center gap-3 py-3">
                  <span className="flex-1 font-medium text-gray-800">{p}</span>
                  <input
                    type="number"
                    inputMode="numeric"
                    placeholder="points"
                    disabled={isWinner}
                    value={isWinner ? '' : draftPoints[p] ?? ''}
                    onChange={(e) => setDraftPoints({ ...draftPoints, [p]: e.target.value })}
                    className="w-24 text-center px-3 py-2 border border-gray-200 rounded-sm focus:outline-none focus:border-[#1E5C3A] disabled:bg-gray-50"
                  />
                  <label className="flex flex-col items-center text-xs text-gray-400 w-12">
                    <input
                      type="radio"
                      name="roundWinner"
                      checked={isWinner}
                      onChange={() => {
                        setDraftWinner(p)
                        const next = { ...draftPoints }
                        delete next[p]
                        setDraftPoints(next)
                      }}
                      className="w-5 h-5 accent-[#1E5C3A]"
                    />
                    won
                  </label>
                </div>
              )
            })}
          </div>
          <div className="mb-5">
            <label className="block text-xs font-semibold uppercase tracking-wide text-gray-400 mb-1">
              Penalty (added to everyone except the winner)
            </label>
            <input
              type="number"
              inputMode="numeric"
              placeholder="0"
              value={draftPenalty}
              onChange={(e) => setDraftPenalty(e.target.value)}
              className="w-full px-4 py-2.5 border border-gray-200 rounded-sm focus:outline-none focus:border-[#1E5C3A]"
            />
          </div>
          <button
            onClick={onSaveRound}
            disabled={!draftWinner || !draftDealer || savingRound}
            className="w-full bg-[#1E5C3A] hover:bg-[#144D2E] disabled:opacity-40 text-white px-6 py-3 rounded-sm font-medium transition-colors"
          >
            {savingRound ? 'Saving…' : 'Save Round'}
          </button>
          <p className="text-xs text-gray-400 mt-3">
            Pick the dealer and who won — the winner's points and the penalty don't count against them.
          </p>
        </div>
      )}

      {game.players.filter((p) => eliminatedAt[p] !== undefined).length > 0 && !finished && (
        <p className="text-xs text-gray-400 mb-6">
          Out: {game.players.filter((p) => eliminatedAt[p] !== undefined).join(', ')}
        </p>
      )}

      <div className="flex gap-3">
        {game.rounds.length > 0 && !finished && (
          <button
            onClick={onUndo}
            className="flex-1 border border-gray-200 text-gray-500 hover:bg-gray-50 px-4 py-2.5 rounded-sm text-sm font-medium transition-colors"
          >
            Undo last round
          </button>
        )}
        <button
          onClick={onDelete}
          className="flex-1 inline-flex items-center justify-center gap-2 border border-red-200 text-red-500 hover:bg-red-50 px-4 py-2.5 rounded-sm text-sm font-medium transition-colors"
        >
          <Trash2 size={14} /> {confirmDelete ? 'Tap again to confirm' : 'Delete game'}
        </button>
      </div>
    </div>
  )
}
