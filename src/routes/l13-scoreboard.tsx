import { createFileRoute } from '@tanstack/react-router'
import { useEffect, useState } from 'react'
import { Lock, Spade, ArrowUpRight } from 'lucide-react'
import { QuizHeader, QuizFooter } from '../components/QuizChrome'

export const Route = createFileRoute('/l13-scoreboard')({
  component: RouteComponent,
})

const UNLOCK_KEY = 'l13_scoreboard_unlocked'
const SCOREBOARD_URL = 'https://claude.ai/artifact/J4P5J4gEAckQdM365uSwha'

function RouteComponent() {
  const [unlocked, setUnlocked] = useState(false)
  const [passwordInput, setPasswordInput] = useState('')
  const [passwordError, setPasswordError] = useState('')

  useEffect(() => {
    const stored = sessionStorage.getItem(UNLOCK_KEY)
    if (stored) {
      setUnlocked(true)
    }
  }, [])

  function handleUnlock(e: React.FormEvent) {
    e.preventDefault()
    const pw = passwordInput.trim().toUpperCase()
    if (pw === 'L13FAMILY2026') {
      sessionStorage.setItem(UNLOCK_KEY, pw)
      setUnlocked(true)
      setPasswordError('')
    } else {
      setPasswordError('Incorrect password.')
    }
  }

  return (
    <div className="min-h-screen bg-white text-gray-900 font-sans">
      <QuizHeader />

      <main className="w-full max-w-xl mx-auto px-6 py-16">
        {!unlocked ? (
          <div className="max-w-md mx-auto text-center">
            <div className="w-14 h-14 rounded-full bg-[#143D2D] flex items-center justify-center mx-auto mb-6">
              <Lock className="text-white" size={22} />
            </div>
            <h1 className="text-3xl font-bold text-[#143D2D] mb-3">21 Cards Scoreboard</h1>
            <p className="text-gray-600 mb-8 font-light">L13 Family — enter the password to open the scoreboard.</p>
            <form onSubmit={handleUnlock} className="space-y-4">
              <input
                type="password"
                value={passwordInput}
                onChange={(e) => setPasswordInput(e.target.value)}
                placeholder="Access password"
                className="w-full px-4 py-3 border border-gray-200 rounded-sm focus:outline-none focus:border-[#1E5C3A] text-center"
                autoFocus
              />
              {passwordError && <p className="text-red-500 text-sm">{passwordError}</p>}
              <button
                type="submit"
                className="w-full bg-[#1E5C3A] hover:bg-[#144D2E] text-white px-6 py-3 rounded-sm font-medium transition-colors"
              >
                Unlock
              </button>
            </form>
          </div>
        ) : (
          <div className="max-w-md mx-auto text-center">
            <div className="w-14 h-14 rounded-full bg-[#1E5C3A]/10 flex items-center justify-center mx-auto mb-6">
              <Spade className="text-[#1E5C3A]" size={22} />
            </div>
            <h1 className="text-3xl font-bold text-[#143D2D] mb-3">21 Cards Scoreboard — L13 Family</h1>
            <p className="text-gray-600 mb-8 font-light">
              The live scoreboard opens in its own tab — enter rounds, scores update automatically, and everything is
              saved for next time.
            </p>
            <a
              href={SCOREBOARD_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full bg-[#1E5C3A] hover:bg-[#144D2E] text-white px-6 py-3 rounded-sm font-medium transition-colors inline-flex items-center justify-center gap-2"
            >
              Open Scoreboard <ArrowUpRight size={18} />
            </a>
          </div>
        )}
      </main>

      <QuizFooter />
    </div>
  )
}
