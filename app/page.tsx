import Link from 'next/link'

const features = [
  {
    href: '/checklist',
    icon: '✅',
    title: 'Arrival Checklist',
    description: 'Step-by-step tasks to complete when you first arrive in Japan.',
    color: 'hover:border-green-400 hover:bg-green-50',
    badge: 'Get Started',
  },
  {
    href: '/interview',
    icon: '💼',
    title: 'Interview Prep',
    description: 'Common Japanese job interview questions with translations and tips.',
    color: 'hover:border-blue-400 hover:bg-blue-50',
    badge: 'Prepare',
  },
  {
    href: '/garbage',
    icon: '♻️',
    title: 'Garbage Rules',
    description: "Understand Japan's strict garbage sorting system with ease.",
    color: 'hover:border-orange-400 hover:bg-orange-50',
    badge: 'Learn Rules',
  },
  {
    href: '/mosque',
    icon: '🕌',
    title: 'Mosque Finder',
    description: 'Find mosques and Islamic centers near you across Japan.',
    color: 'hover:border-purple-400 hover:bg-purple-50',
    badge: 'Find Mosques',
  },
  {
    href: '/halal',
    icon: '🍽️',
    title: 'Halal Finder',
    description: 'Discover halal-certified restaurants and food spots in Japan.',
    color: 'hover:border-red-400 hover:bg-red-50',
    badge: 'Find Food',
  },
]

export default function HomePage() {
  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative bg-white overflow-hidden">
        <div
          aria-hidden="true"
          className="absolute -top-32 -right-32 w-96 h-96 rounded-full bg-red-600 opacity-5"
        />
        <div
          aria-hidden="true"
          className="absolute -bottom-20 -left-20 w-72 h-72 rounded-full bg-red-600 opacity-5"
        />

        <div className="relative max-w-5xl mx-auto px-4 py-20 sm:py-28 text-center">
          <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-red-600 mb-6 shadow-lg">
            <span className="text-4xl">🇯🇵</span>
          </div>

          <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-gray-900 leading-tight tracking-tight">
            Japan Life{' '}
            <span className="text-red-600">Assistant</span>
          </h1>

          <p className="mt-5 text-lg sm:text-xl text-gray-500 max-w-xl mx-auto">
            Your First Guide to Life in Japan
          </p>

          <p className="mt-3 text-gray-400 max-w-2xl mx-auto text-base">
            Everything a new resident needs — from arrival checklists and job interviews
            to garbage rules, mosques, and halal food — all in one place.
          </p>

          <div className="mt-8 flex flex-col sm:flex-row gap-3 justify-center">
            <Link
              href="/checklist"
              className="inline-flex items-center justify-center gap-2 bg-red-600 hover:bg-red-700 text-white font-semibold px-7 py-3 rounded-xl transition-colors shadow-md"
            >
              Get Started ✅
            </Link>
            <Link
              href="/login"
              className="inline-flex items-center justify-center gap-2 border-2 border-gray-200 hover:border-red-300 text-gray-700 font-semibold px-7 py-3 rounded-xl transition-colors"
            >
              Sign In
            </Link>
          </div>
        </div>
      </section>

      <div className="h-1 bg-gradient-to-r from-transparent via-red-600 to-transparent opacity-20" />

      {/* Features Section */}
      <section className="max-w-5xl mx-auto px-4 py-16 w-full">
        <div className="text-center mb-12">
          <h2 className="text-2xl sm:text-3xl font-bold text-gray-900">
            Everything You Need
          </h2>
          <p className="text-gray-400 mt-2">Five tools to make your life in Japan easier</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {features.map((feature) => (
            <Link
              key={feature.href}
              href={feature.href}
              className={`group bg-white border-2 border-gray-100 rounded-2xl p-6 transition-all duration-200 ${feature.color} hover:shadow-md`}
            >
              <div className="text-4xl mb-4">{feature.icon}</div>
              <h3 className="text-lg font-bold text-gray-900 mb-2">{feature.title}</h3>
              <p className="text-gray-500 text-sm leading-relaxed mb-4">{feature.description}</p>
              <span className="inline-flex items-center gap-1 text-red-600 text-sm font-semibold group-hover:gap-2 transition-all">
                {feature.badge} →
              </span>
            </Link>
          ))}

          {/* CTA card */}
          <div className="sm:col-span-2 lg:col-span-1 bg-red-600 rounded-2xl p-6 flex flex-col justify-between">
            <div>
              <div className="text-4xl mb-4">🌸</div>
              <h3 className="text-lg font-bold text-white mb-2">New to Japan?</h3>
              <p className="text-red-100 text-sm leading-relaxed">
                Create a free account to save your checklist progress and personalize your experience.
              </p>
            </div>
            <Link
              href="/login"
              className="mt-6 inline-flex items-center justify-center bg-white hover:bg-red-50 text-red-600 font-semibold px-5 py-2.5 rounded-xl transition-colors"
            >
              Create Account
            </Link>
          </div>
        </div>
      </section>

      <section className="bg-white border-t border-gray-100 py-10">
        <div className="max-w-5xl mx-auto px-4 text-center">
          <p className="text-gray-400 text-sm">
            Designed for Muslim expats, international workers, and anyone starting a new life in Japan 🇯🇵
          </p>
        </div>
      </section>
    </div>
  )
}
