'use client'

import { useState } from 'react'

const CATEGORIES = [
  {
    id: 'burnable',
    icon: '🔥',
    ja: '燃えるゴミ',
    en: 'Burnable Waste',
    accent: 'border-orange-300 bg-orange-50',
    iconBg: 'bg-orange-100 border-orange-200',
    badge: 'bg-orange-100 text-orange-700 border-orange-200',
    examples: [
      'Food scraps & kitchen waste',
      'Paper & cardboard (small pieces)',
      'Wood & chopsticks',
      'Rubber & leather goods',
      'Fabric & clothing',
    ],
    schedule: 'Usually 2× per week',
    scheduleIcon: '📅',
    tips: [
      "Use your city's designated garbage bags (指定ゴミ袋)",
      'Tie the bag tightly before putting it out',
      'Drain excess water from food scraps',
      'Put out on collection morning — not the night before',
    ],
  },
  {
    id: 'nonburnable',
    icon: '🚫',
    ja: '燃えないゴミ',
    en: 'Non-burnable Waste',
    accent: 'border-blue-300 bg-blue-50',
    iconBg: 'bg-blue-100 border-blue-200',
    badge: 'bg-blue-100 text-blue-700 border-blue-200',
    examples: [
      'Small electronics & appliances',
      'Ceramics & pottery',
      'Umbrellas & metal items',
      'Pots, pans & cookware',
      'Light bulbs & mirrors',
    ],
    schedule: 'Usually 1–2× per month',
    scheduleIcon: '📅',
    tips: [
      'Remove batteries before disposing (batteries go separately)',
      'Wrap sharp or fragile items in newspaper for safety',
      "Check your city's specific list — rules vary",
    ],
  },
  {
    id: 'pet',
    icon: '🍶',
    ja: 'PETボトル',
    en: 'PET Bottles',
    accent: 'border-green-300 bg-green-50',
    iconBg: 'bg-green-100 border-green-200',
    badge: 'bg-green-100 text-green-700 border-green-200',
    examples: [
      'Drink bottles marked with PET ♳',
      'Mineral water bottles',
      'Tea & juice bottles',
      'Soy sauce & condiment bottles (PET only)',
    ],
    schedule: 'Usually 1× per week',
    scheduleIcon: '📅',
    tips: [
      'Rinse the bottle clean before disposing',
      'Remove cap and label — they go in burnable waste',
      'Crush the bottle flat to save space',
      'Only bottles marked ♳ PET qualify — others are non-burnable',
    ],
  },
  {
    id: 'cans',
    icon: '🥫',
    ja: '缶・瓶',
    en: 'Cans & Glass',
    accent: 'border-gray-300 bg-gray-50',
    iconBg: 'bg-gray-100 border-gray-200',
    badge: 'bg-gray-100 text-gray-700 border-gray-200',
    examples: [
      'Aluminum drink cans',
      'Steel food & drink cans',
      'Glass bottles (beer, juice, sauce)',
      'Spray cans (must be fully empty)',
    ],
    schedule: 'Usually 1× per week',
    scheduleIcon: '📅',
    tips: [
      'Rinse cans and bottles thoroughly',
      'Many cities collect cans and glass separately — check yours',
      'For spray cans: use completely before disposing, no puncturing',
      'Return beer & sake bottles to the shop for a refund (デポジット)',
    ],
  },
  {
    id: 'large',
    icon: '📦',
    ja: '粗大ゴミ',
    en: 'Large Waste',
    accent: 'border-purple-300 bg-purple-50',
    iconBg: 'bg-purple-100 border-purple-200',
    badge: 'bg-purple-100 text-purple-700 border-purple-200',
    examples: [
      'Furniture (chairs, tables, shelves)',
      'Bicycles & strollers',
      'Appliances over 30cm (fans, microwaves)',
      'Mattresses & futons',
      'TVs, fridges & washing machines (special law)',
    ],
    schedule: 'By appointment only',
    scheduleIcon: '📞',
    tips: [
      'Call your city office or apply online in advance',
      'A disposal fee (手数料) is required — buy a sticker at convenience stores',
      'TVs, fridges, washing machines & ACs fall under the Home Appliance Recycling Law — handled separately',
      'Some items can be picked up for free by リサイクル shops if still usable',
    ],
  },
]

export default function GarbagePage() {
  const [activeId, setActiveId] = useState(CATEGORIES[0].id)
  const active = CATEGORIES.find(c => c.id === activeId)!

  return (
    <div className="max-w-2xl mx-auto px-4 py-8 pb-16">

      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center gap-3 mb-1">
          <span className="text-3xl">♻️</span>
          <h1 className="text-2xl font-extrabold text-gray-900 tracking-tight">
            Garbage Rules
          </h1>
        </div>
        <p className="text-gray-500 text-sm ml-12">
          Japan's sorting rules are strict — follow them or your bag may be rejected.
        </p>
      </div>

      {/* Category selector grid */}
      <div className="grid grid-cols-5 gap-2 mb-6">
        {CATEGORIES.map(cat => {
          const active = cat.id === activeId
          return (
            <button
              key={cat.id}
              onClick={() => setActiveId(cat.id)}
              className={`flex flex-col items-center gap-1.5 p-2.5 rounded-2xl border-2 transition-all duration-200
                ${active
                  ? 'border-red-500 bg-red-50 shadow-md shadow-red-100'
                  : 'border-gray-100 bg-white hover:border-red-200 hover:bg-red-50/50'
                }`}
            >
              <span className="text-2xl">{cat.icon}</span>
              <span className={`text-[10px] font-bold leading-tight text-center line-clamp-2
                ${active ? 'text-red-600' : 'text-gray-500'}`}>
                {cat.ja}
              </span>
            </button>
          )
        })}
      </div>

      {/* Detail card */}
      <div className={`rounded-2xl border-2 ${active.accent} overflow-hidden mb-4`}>

        {/* Card header */}
        <div className="px-5 pt-5 pb-4">
          <div className="flex items-center gap-3">
            <div className={`w-12 h-12 rounded-xl border-2 ${active.iconBg} flex items-center justify-center text-2xl flex-shrink-0`}>
              {active.icon}
            </div>
            <div>
              <h2 className="text-xl font-extrabold text-gray-900 leading-tight">{active.ja}</h2>
              <p className="text-sm text-gray-500 font-medium">{active.en}</p>
            </div>
            <span className={`ml-auto flex-shrink-0 text-xs font-semibold px-2.5 py-1 rounded-full border ${active.badge}`}>
              {active.scheduleIcon} {active.schedule}
            </span>
          </div>
        </div>

        <div className="h-px bg-white/70 mx-5" />

        {/* Examples */}
        <div className="px-5 py-4">
          <p className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-3">Examples</p>
          <ul className="space-y-2">
            {active.examples.map((ex, i) => (
              <li key={i} className="flex items-start gap-2.5">
                <span className="flex-shrink-0 w-5 h-5 rounded-full bg-white border border-gray-200 flex items-center justify-center text-[10px] font-bold text-gray-400 mt-0.5">
                  {i + 1}
                </span>
                <span className="text-sm text-gray-700 leading-snug">{ex}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="h-px bg-white/70 mx-5" />

        {/* Tips */}
        <div className="px-5 py-4">
          <p className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-3">Important Tips</p>
          <div className="bg-yellow-50 border border-yellow-200 rounded-xl p-4 space-y-2">
            {active.tips.map((tip, i) => (
              <div key={i} className="flex items-start gap-2">
                <span className="text-yellow-500 text-base leading-tight flex-shrink-0">⚠</span>
                <p className="text-sm text-yellow-800 leading-snug">{tip}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* City reminder banner */}
      <div className="bg-red-600 rounded-2xl p-4 flex items-start gap-3">
        <span className="text-xl flex-shrink-0">📍</span>
        <div>
          <p className="text-white font-bold text-sm mb-0.5">Rules vary by city!</p>
          <p className="text-red-100 text-sm leading-relaxed">
            Collection days and bag rules differ by municipality. Check your city office (市役所) website or the local garbage calendar (ゴミカレンダー) they issue on registration.
          </p>
        </div>
      </div>
    </div>
  )
}
