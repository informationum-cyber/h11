import { createFileRoute } from '@tanstack/react-router'
import { PMPQuizPage } from '../components/PMPQuizPage'
import { brettPracticeQuestions } from '../data/brett-practice-questions'

export const Route = createFileRoute('/brett-practice-test')({
  component: RouteComponent,
})

function RouteComponent() {
  return (
    <PMPQuizPage
      config={{
        slug: 'brett-practice-test',
        title: 'Practice Test — Brett',
        password: 'BRETT2026',
        questions: brettPracticeQuestions,
        durationMinutes: 65,
        domainsNote: 'all three domains',
      }}
    />
  )
}
