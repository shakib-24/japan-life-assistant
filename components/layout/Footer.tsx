export default function Footer() {
  return (
    <footer className="bg-gray-50 border-t border-gray-100 mt-auto">
      <div className="max-w-5xl mx-auto px-4 py-8 text-center">
        <div className="flex items-center justify-center gap-2 mb-2">
          <span className="text-xl">🇯🇵</span>
          <span className="font-semibold text-gray-700">Japan Life Assistant</span>
        </div>
        <p className="text-gray-400 text-sm">Your First Guide to Life in Japan</p>
        <p className="text-gray-300 text-xs mt-4">© {new Date().getFullYear()} Japan Life Assistant. All rights reserved.</p>
      </div>
    </footer>
  )
}
