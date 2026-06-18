import Link from 'next/link'
import { createClient } from '@/lib/supabase/server'
import LogoutButton from '@/components/auth/LogoutButton'

export default async function Navbar() {
  const supabase = await createClient()
  const {
    data: { user },
  } = await supabase.auth.getUser()

  const avatarUrl = user?.user_metadata?.avatar_url as string | undefined
  const fullName = user?.user_metadata?.full_name as string | undefined
  const initials = fullName
    ? fullName
        .split(' ')
        .map((n: string) => n[0])
        .join('')
        .toUpperCase()
        .slice(0, 2)
    : user?.email?.[0]?.toUpperCase() ?? '?'

  return (
    <nav className="bg-white border-b border-gray-100 sticky top-0 z-50">
      <div className="max-w-5xl mx-auto px-4 h-16 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2 font-bold text-gray-900 text-lg">
          <span className="text-2xl">🇯🇵</span>
          <span>Japan Life Assistant</span>
        </Link>

        <div className="hidden sm:flex items-center gap-6 text-sm font-medium text-gray-600">
          <Link href="/checklist" className="hover:text-red-600 transition-colors">Checklist</Link>
          <Link href="/interview" className="hover:text-red-600 transition-colors">Interview</Link>
          <Link href="/garbage" className="hover:text-red-600 transition-colors">Garbage</Link>
          <Link href="/mosque" className="hover:text-red-600 transition-colors">Mosque</Link>
          <Link href="/halal" className="hover:text-red-600 transition-colors">Halal</Link>
        </div>

        {user ? (
          <div className="flex items-center gap-3">
            {avatarUrl ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={avatarUrl}
                alt={fullName ?? 'User avatar'}
                className="w-8 h-8 rounded-full object-cover ring-2 ring-red-100"
              />
            ) : (
              <div className="w-8 h-8 rounded-full bg-red-600 flex items-center justify-center text-white text-xs font-bold ring-2 ring-red-100">
                {initials}
              </div>
            )}
            <span className="hidden sm:block text-sm font-medium text-gray-700 max-w-[120px] truncate">
              {fullName ?? user.email}
            </span>
            <LogoutButton />
          </div>
        ) : (
          <Link
            href="/login"
            className="bg-red-600 hover:bg-red-700 text-white text-sm font-semibold px-4 py-2 rounded-lg transition-colors"
          >
            Sign In
          </Link>
        )}
      </div>
    </nav>
  )
}
