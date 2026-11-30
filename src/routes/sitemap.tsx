import { createFileRoute, Link } from '@tanstack/react-router'
import { ArrowRight } from 'lucide-react'

export const Route = createFileRoute('/sitemap')({
  head: () => ({
    meta: [
      { title: 'Site Map | Hansel Eleven' },
      {
        name: 'description',
        content: 'A full directory of every public page on the Hansel Eleven website.',
      },
    ],
  }),
  component: Sitemap,
})

const sections = [
  {
    heading: 'Company',
    links: [
      { label: 'Home', href: '/' },
      { label: 'About Us', href: '/about' },
      { label: 'Careers at Hansel Eleven', href: '/careers' },
    ],
  },
  {
    heading: 'Services',
    links: [
      { label: 'Enterprise Transformation', href: '/enterprise-transformation' },
      { label: 'Career Transformation', href: '/career-transformation' },
      { label: 'Learning Transformation', href: '/learning-transformation' },
      { label: 'HART', href: '/hart' },
      { label: 'Vizhun', href: '/vizhun' },
    ],
  },
  {
    heading: 'Our Consultants',
    links: [
      { label: 'Matthew Wang', href: '/consultants/matthew-wang' },
      { label: 'Ji-Won (Shawn) Jung', href: '/consultants/shawn-jung' },
    ],
  },
]

function Sitemap() {
  return (
    <div className="min-h-screen bg-white text-gray-900 font-sans">
      {/* HEADER */}
      <header className="w-full max-w-7xl mx-auto px-6 py-8 flex flex-col md:flex-row justify-between items-center">
        <Link to="/" className="mb-4 md:mb-0">
          <img src="/logo-hansel.png" alt="Hansel Eleven Logo" className="h-28 w-auto object-contain" />
        </Link>
        <nav className="flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm font-medium text-gray-600">
          <Link to="/about" className="hover:text-[#D86040] transition-colors">About</Link>
          <Link to="/enterprise-transformation" className="hover:text-[#D86040] transition-colors">Enterprise</Link>
          <Link to="/career-transformation" className="hover:text-[#D86040] transition-colors">Career</Link>
          <Link to="/learning-transformation" className="hover:text-[#D86040] transition-colors">Learning</Link>
          <Link to="/careers" className="hover:text-[#D86040] transition-colors">Jobs @ Hansel</Link>
        </nav>
      </header>

      {/* CONTENT */}
      <main className="w-full max-w-4xl mx-auto px-6 py-16">
        <Link to="/" className="text-sm font-medium text-gray-500 hover:text-[#D86040] inline-flex items-center gap-2 mb-6">
          &larr; Back to Home
        </Link>
        <h1 className="text-4xl font-bold text-[#143D2D] mb-4">Site Map</h1>
        <p className="text-gray-600 mb-12 font-light text-lg max-w-2xl">
          Every page on the Hansel Eleven website, in one place.
        </p>

        <div className="grid gap-12 md:grid-cols-2">
          {sections.map((section) => (
            <div key={section.heading}>
              <h2 className="text-xs font-bold uppercase tracking-wide text-[#D86040] mb-4">
                {section.heading}
              </h2>
              <ul className="space-y-3">
                {section.links.map((link) => (
                  <li key={link.href}>
                    <Link
                      to={link.href}
                      className="inline-flex items-center gap-2 text-gray-800 hover:text-[#143D2D] font-medium transition-colors group"
                    >
                      {link.label}
                      <ArrowRight
                        size={14}
                        className="opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all"
                      />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </main>

      {/* FOOTER */}
      <footer className="bg-[#202830] text-white py-12 text-center">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-2xl font-black tracking-tight mb-4">HANSEL ELEVEN</div>
          <p className="text-[#F0A583] mb-4">Transformation & Professional Enablement</p>
          <p className="text-gray-300 text-sm mb-8 font-light tracking-wide">
            Supporting companies and people in <br className="md:hidden" />
            Toronto | San Francisco | Warsaw | Dubai | Chennai | Seoul | Hong Kong
          </p>
          <div className="text-sm text-gray-400">
            &copy; {new Date().getFullYear()} Hansel Eleven Inc. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  )
}
