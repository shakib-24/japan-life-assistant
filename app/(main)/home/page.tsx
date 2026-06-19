import Link from 'next/link'

const FEATURES = [
  {
    href: '/checklist',
    icon: '📋',
    title: 'Arrival Checklist',
    titleJa: '到着チェックリスト',
    description: 'Essential tasks for settling into Japan',
    badge: '6 tasks',
    gradient: 'from-red-600/15 to-transparent',
    border: 'border-red-900/40 hover:border-red-600/50',
  },
  {
    href: '/halal',
    icon: '☪️',
    title: 'Halal Finder',
    titleJa: 'ハラール検索',
    description: 'Restaurants, groceries & meat shops',
    badge: '9 places',
    gradient: 'from-green-600/15 to-transparent',
    border: 'border-green-900/40 hover:border-green-600/50',
  },
  {
    href: '/mosque',
    icon: '🕌',
    title: 'Mosque Finder',
    titleJa: 'モスク検索',
    description: 'Islamic centres across Japan',
    badge: '6 mosques',
    gradient: 'from-blue-600/15 to-transparent',
    border: 'border-blue-900/40 hover:border-blue-600/50',
  },
  {
    href: '/garbage',
    icon: '♻️',
    title: 'Garbage Rules',
    titleJa: 'ゴミ分別ルール',
    description: "Japan's strict waste sorting guide",
    badge: '5 categories',
    gradient: 'from-orange-600/15 to-transparent',
    border: 'border-orange-900/40 hover:border-orange-600/50',
  },
  {
    href: '/interview',
    icon: '💼',
    title: 'Interview Prep',
    titleJa: '面接準備',
    description: 'Practice Japanese job interview questions',
    badge: '4 industries',
    gradient: 'from-purple-600/15 to-transparent',
    border: 'border-purple-900/40 hover:border-purple-600/50',
  },
]

export default function HomePage() {
  return (
    <div className="max-w-2xl mx-auto px-4 py-8 pb-16">

      {/* Header */}
      <div className="flex items-center gap-3 mb-8">
        <div className="w-12 h-12 rounded-full bg-red-600 flex items-center justify-center shadow-lg shadow-red-900/50 flex-shrink-0">
          <span className="text-2xl">🇯🇵</span>
        </div>
        <div>
          <h1 className="text-2xl font-extrabold text-[#e7e9ea] tracking-tight leading-tight">
            Japan Life <span className="text-red-500">Assistant</span>
          </h1>
          <p className="text-[#71767b] text-sm">Your guide to life in Japan</p>
        </div>
      </div>

      {/* Welcome banner */}
      <div className="bg-gradient-to-r from-red-950/60 to-black border border-red-900/40 rounded-2xl p-5 mb-8">
        <p className="text-[#e7e9ea] font-semibold text-base mb-1">
          Welcome to Japan 🌸
        </p>
        <p className="text-[#71767b] text-sm leading-relaxed">
          Everything a Muslim expat or new resident needs — checklists, halal food, mosques, garbage rules, and job interview prep.
        </p>
      </div>

      {/* Features label */}
      <p className="text-xs font-bold text-[#71767b] uppercase tracking-wider mb-4 px-1">
        Features
      </p>

      {/* Feature cards */}
      <div className="space-y-3">
        {FEATURES.map(f => (
          <Link
            key={f.href}
            href={f.href}
            className={`flex items-center gap-4 bg-gradient-to-r ${f.gradient} border ${f.border} rounded-2xl p-4 transition-all duration-200 hover:scale-[1.01] active:scale-[0.99]`}
          >
            <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-2xl">
              {f.icon}
            </div>

            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 mb-0.5 flex-wrap">
                <span className="font-bold text-[#e7e9ea] text-base leading-snug">{f.title}</span>
                <span className="text-xs text-[#71767b]">{f.titleJa}</span>
              </div>
              <p className="text-[#71767b] text-sm leading-snug">{f.description}</p>
            </div>

            <div className="flex-shrink-0 flex flex-col items-end gap-1.5">
              <span className="text-xs text-[#71767b] bg-white/5 border border-white/10 px-2.5 py-0.5 rounded-full whitespace-nowrap">
                {f.badge}
              </span>
              <svg className="w-4 h-4 text-[#71767b]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
              </svg>
            </div>
          </Link>
        ))}
      </div>

      {/* Footer */}
      <p className="text-center text-[#71767b] text-xs mt-10 leading-relaxed">
        Designed for Muslim expats &amp; new residents 🌸
      </p>
    </div>
  )
}
