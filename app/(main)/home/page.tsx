import Link from 'next/link'

const NAV_LINKS = [
  { href: '/checklist', icon: '📋', label: 'Checklist' },
  { href: '/interview', icon: '💼', label: 'Interview' },
  { href: '/garbage',   icon: '♻️', label: 'Garbage'  },
  { href: '/mosque',    icon: '🕌', label: 'Mosque'   },
  { href: '/halal',     icon: '☪️', label: 'Halal'    },
]

const FEATURES = [
  {
    href: '/checklist',
    icon: '📋',
    titleJa: '到着チェックリスト',
    title: 'Arrival Checklist',
    description: 'Essential tasks for settling into Japan — resident registration, health insurance, bank account and more.',
    badge: '6 tasks',
    badgeColor: 'bg-red-50 text-red-700 border-red-200',
  },
  {
    href: '/interview',
    icon: '💼',
    titleJa: '面接準備',
    title: 'Interview Prep',
    description: 'Practice common Japanese job interview questions across convenience stores, restaurants, factories and hotels.',
    badge: '4 industries',
    badgeColor: 'bg-purple-50 text-purple-700 border-purple-200',
  },
  {
    href: '/garbage',
    icon: '♻️',
    titleJa: 'ゴミ分別ルール',
    title: 'Garbage Rules',
    description: "Japan's strict waste sorting rules explained — burnable, non-burnable, PET bottles, cans, and large waste.",
    badge: '5 categories',
    badgeColor: 'bg-orange-50 text-orange-700 border-orange-200',
  },
  {
    href: '/mosque',
    icon: '🕌',
    titleJa: 'モスク検索',
    title: 'Mosque Finder',
    description: 'Find mosques and Islamic centres across Japan, with addresses, phone numbers and directions.',
    badge: '6 mosques',
    badgeColor: 'bg-blue-50 text-blue-700 border-blue-200',
  },
  {
    href: '/halal',
    icon: '☪️',
    titleJa: 'ハラール検索',
    title: 'Halal Finder',
    description: 'Discover halal-certified restaurants, grocery stores and meat shops across Japan.',
    badge: '9 places',
    badgeColor: 'bg-green-50 text-green-700 border-green-200',
  },
]

export default function HomePage() {
  return (
    <div className="min-h-screen bg-white">

      {/* Navbar */}
      <nav className="sticky top-0 z-50 bg-white border-b border-gray-100 shadow-sm">
        <div className="max-w-5xl mx-auto px-4 h-14 flex items-center justify-between gap-4">
          {/* Logo */}
          <Link href="/home" className="flex items-center gap-2.5 flex-shrink-0">
            <div className="w-8 h-8 rounded-full bg-red-600 flex items-center justify-center shadow-sm">
              <span className="text-base">🇯🇵</span>
            </div>
            <span className="font-extrabold text-gray-900 text-base tracking-tight hidden sm:block">
              Japan Life <span className="text-red-600">Assistant</span>
            </span>
          </Link>

          {/* Nav links */}
          <div className="flex items-center gap-1 overflow-x-auto scrollbar-hide">
            {NAV_LINKS.map(link => (
              <Link
                key={link.href}
                href={link.href}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-sm font-semibold text-gray-600 hover:text-red-600 hover:bg-red-50 transition-all duration-200 flex-shrink-0"
              >
                <span className="text-base leading-none">{link.icon}</span>
                <span className="hidden sm:block">{link.label}</span>
              </Link>
            ))}
          </div>
        </div>
      </nav>

      {/* Hero */}
      <div className="relative overflow-hidden bg-white">
        {/* Decorative circles */}
        <div className="absolute -top-24 -right-24 w-80 h-80 rounded-full bg-red-600 opacity-[0.04]" />
        <div className="absolute -bottom-16 -left-16 w-64 h-64 rounded-full bg-red-600 opacity-[0.04]" />
        <div className="absolute top-1/2 right-1/4 w-32 h-32 rounded-full bg-red-600 opacity-[0.03]" />

        <div className="relative max-w-5xl mx-auto px-4 pt-12 pb-10 text-center">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 bg-red-50 text-red-700 border border-red-200 text-xs font-bold px-3 py-1 rounded-full mb-5 uppercase tracking-wide">
            <span>🌸</span>
            <span>For Muslim Expats &amp; New Residents</span>
          </div>

          <h1 className="text-3xl sm:text-4xl font-extrabold text-gray-900 tracking-tight mb-3">
            Your Guide to Life in{' '}
            <span className="text-red-600">Japan</span>
          </h1>
          <p className="text-gray-500 text-base sm:text-lg max-w-xl mx-auto leading-relaxed">
            Everything you need to settle in — from arrival paperwork to halal food, mosques, garbage rules, and job interviews.
          </p>
        </div>
      </div>

      {/* Divider */}
      <div className="max-w-5xl mx-auto px-4">
        <div className="h-px bg-gray-100" />
      </div>

      {/* Feature cards */}
      <div className="max-w-5xl mx-auto px-4 py-10 pb-16">
        <p className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-6">
          Features
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {FEATURES.map(f => (
            <Link
              key={f.href}
              href={f.href}
              className="group bg-white border border-gray-100 rounded-2xl p-5 shadow-sm hover:shadow-md hover:border-red-200 transition-all duration-200"
            >
              {/* Icon + badge row */}
              <div className="flex items-start justify-between mb-4">
                <div className="w-12 h-12 rounded-xl bg-red-50 border border-red-100 flex items-center justify-center text-2xl">
                  {f.icon}
                </div>
                <span className={`text-xs font-semibold px-2.5 py-1 rounded-full border ${f.badgeColor}`}>
                  {f.badge}
                </span>
              </div>

              {/* Title */}
              <p className="text-xs text-gray-400 font-medium mb-0.5">{f.titleJa}</p>
              <h2 className="font-extrabold text-gray-900 text-base mb-2 group-hover:text-red-600 transition-colors duration-200">
                {f.title}
              </h2>

              {/* Description */}
              <p className="text-gray-500 text-sm leading-relaxed">
                {f.description}
              </p>

              {/* Arrow */}
              <div className="mt-4 flex items-center gap-1 text-xs font-semibold text-red-600 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                <span>Open</span>
                <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                </svg>
              </div>
            </Link>
          ))}
        </div>
      </div>

      {/* Footer */}
      <div className="border-t border-gray-100 py-6">
        <p className="text-center text-gray-400 text-xs">
          Japan Life Assistant — Designed for Muslim expats &amp; new residents 🌸
        </p>
      </div>
    </div>
  )
}
