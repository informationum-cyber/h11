import { createFileRoute } from '@tanstack/react-router'
import { PMPQuizPage } from '../components/PMPQuizPage'
import { capmMock25Questions } from '../data/capm-mock-25-questions'

export const Route = createFileRoute('/capm-mock-25')({
  component: RouteComponent,
})

function RouteComponent() {
  return (
    <PMPQuizPage
      config={{
        slug: 'capm-mock-25',
        title: 'CAPM Mock Exam (25 Questions)',
        password: 'CAPM2026',
        questions: capmMock25Questions,
        durationMinutes: 35,
        domainsNote: 'all three domains',
      }}
    />
  )
}
