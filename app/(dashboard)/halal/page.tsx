'use client'

import { useState } from 'react'

type Category = 'restaurant' | 'grocery' | 'meat'

const PLACES = [
  // Restaurants
  {
    id: 1,
    category: 'restaurant' as Category,
    name: 'Naritaya (成田屋)',
    city: 'Tokyo',
    area: 'Asakusa',
    cuisine: 'Japanese Ramen (Halal)',
    address: '2-7-13 Asakusa, Taito, Tokyo',
    mapsUrl: 'https://maps.google.com/?q=Naritaya+Halal+Ramen+Asakusa',
  },
  {
    id: 2,
    category: 'restaurant' as Category,
    name: 'Halal Wagyu Tokyo',
    city: 'Tokyo',
    area: 'Shinjuku',
    cuisine: 'Japanese Wagyu Beef',
    address: 'Shinjuku, Tokyo',
    mapsUrl: 'https://maps.google.com/?q=Halal+Wagyu+Tokyo+Shinjuku',
  },
  {
    id: 3,
    category: 'restaurant' as Category,
    name: 'Honolu Curry',
    city: 'Tokyo',
    area: 'Tokyo',
    cuisine: 'Japanese Curry (Halal)',
    address: null,
    mapsUrl: 'https://maps.google.com/?q=Honolu+Curry+Tokyo',
  },
  {
    id: 4,
    category: 'restaurant' as Category,
    name: 'Masjid Otsuka Canteen',
    city: 'Tokyo',
    area: 'Toshima',
    cuisine: 'Various Halal',
    address: 'Near Masjid Otsuka, Toshima, Tokyo',
    mapsUrl: null,
  },
  // Groceries
  {
    id: 5,
    category: 'grocery' as Category,
    name: 'Yamato Halal Food',
    city: 'Tokyo',
    area: 'Takadanobaba',
    cuisine: null,
    address: 'Takadanobaba, Shinjuku, Tokyo',
    mapsUrl: 'https://maps.google.com/?q=Yamato+Halal+Food+Tokyo',
  },
  {
    id: 6,
    category: 'grocery' as Category,
    name: 'Ahad Halal Food',
    city: 'Tokyo',
    area: 'Tokyo',
    cuisine: null,
    address: null,
    mapsUrl: 'https://maps.google.com/?q=Ahad+Halal+Food+Tokyo',
  },
  {
    id: 7,
    category: 'grocery' as Category,
    name: 'Islamic Food SALAM',
    city: 'Tokyo',
    area: 'Ueno',
    cuisine: null,
    address: null,
    mapsUrl: 'https://maps.google.com/?q=Islamic+Food+SALAM+Ueno+Tokyo',
  },
  // Meat shops
  {
    id: 8,
    category: 'meat' as Category,
    name: 'Halal Meat Tokyo',
    city: 'Tokyo',
    area: 'Tokyo',
    cuisine: null,
    address: null,
    mapsUrl: 'https://maps.google.com/?q=Halal+Meat+Shop+Tokyo',
  },
  {
    id: 9,
    category: 'meat' as Category,
    name: 'Al-Amin Halal Food',
    city: 'Tokyo',
    area: 'Tokyo',
    cuisine: null,
    address: null,
    mapsUrl: 'https://maps.google.com/?q=Al-Amin+Halal+Food+Tokyo',
  },
]

const CATEGORIES: { id: Category; label: string; icon: string; color: string; badge: string }[] = [
  {
    id: 'restaurant',
    label: 'Restaurants',
    icon: '🍽️',
    color: 'border-orange-300 bg-orange-50',
    badge: 'bg-orange-100 text-orange-700 border-orange-200',
  },
  {
    id: 'grocery',
    label: 'Grocery',
    icon: '🛒',
    color: 'border-green-300 bg-green-50',
    badge: 'bg-green-100 text-green-700 border-green-200',
  },
  {
    id: 'meat',
    label: 'Meat Shop',
    icon: '🥩',
    color: 'border-red-200 bg-red-50',
    badge: 'bg-red-100 text-red-700 border-red-200',
  },
]

export default function HalalPage() {
  const [activeCategory, setActiveCategory] = useState<Category>('restaurant')

  const filtered = PLACES.filter(p => p.category === activeCategory)
  const activeMeta = CATEGORIES.find(c => c.id === activeCategory)!

  return (
    <div className="max-w-2xl mx-auto px-4 py-8 pb-16">

      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center gap-3 mb-1">
          <span className="text-3xl">☪️</span>
          <h1 className="text-2xl font-extrabold text-gray-900 tracking-tight">
            Halal Finder
          </h1>
        </div>
        <p className="text-gray-500 text-sm ml-12">
          Halal restaurants, groceries and meat shops across Japan.
        </p>
      </div>

      {/* Category tabs */}
      <div className="grid grid-cols-3 gap-2 mb-6">
        {CATEGORIES.map(cat => {
          const active = cat.id === activeCategory
          return (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`flex flex-col items-center gap-1.5 py-3 px-2 rounded-2xl border-2 transition-all duration-200
                ${active
                  ? 'border-red-500 bg-red-50 shadow-md shadow-red-100'
                  : 'border-gray-100 bg-white hover:border-red-200 hover:bg-red-50/40'
                }`}
            >
              <span className="text-2xl">{cat.icon}</span>
              <span className={`text-xs font-bold ${active ? 'text-red-600' : 'text-gray-500'}`}>
                {cat.label}
              </span>
              <span className={`text-xs font-medium px-2 py-0.5 rounded-full border ${active ? activeMeta.badge : 'bg-gray-50 text-gray-400 border-gray-200'}`}>
                {PLACES.filter(p => p.category === cat.id).length} places
              </span>
            </button>
          )
        })}
      </div>

      {/* Active section label */}
      <div className="flex items-center gap-2 mb-4 px-1">
        <span className="text-lg">{activeMeta.icon}</span>
        <h2 className="font-bold text-gray-900">{activeMeta.label}</h2>
        <span className="text-sm text-gray-400">— {filtered.length} found</span>
      </div>

      {/* Place cards */}
      <div className="space-y-3">
        {filtered.map(place => (
          <div
            key={place.id}
            className="bg-white rounded-2xl border border-gray-100 shadow-sm hover:shadow-md hover:border-red-100 transition-all duration-200 overflow-hidden"
          >
            <div className="p-5">
              <div className="flex items-start gap-3">
                {/* Icon */}
                <div className={`flex-shrink-0 w-10 h-10 rounded-xl border flex items-center justify-center text-xl ${activeMeta.color}`}>
                  {activeMeta.icon}
                </div>

                {/* Content */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-2 mb-2">
                    <h3 className="font-bold text-gray-900 text-base leading-snug">
                      {place.name}
                    </h3>
                    <span className={`flex-shrink-0 text-xs font-semibold px-2 py-0.5 rounded-full border ${activeMeta.badge}`}>
                      {place.area}
                    </span>
                  </div>

                  <div className="space-y-1.5">
                    {/* Cuisine */}
                    {place.cuisine && (
                      <div className="flex items-center gap-2">
                        <span className="text-sm flex-shrink-0">🍴</span>
                        <p className="text-sm text-gray-600 font-medium">{place.cuisine}</p>
                      </div>
                    )}

                    {/* Address */}
                    {place.address && (
                      <div className="flex items-start gap-2">
                        <span className="text-sm flex-shrink-0 mt-0.5">📍</span>
                        <p className="text-sm text-gray-500 leading-snug">{place.address}</p>
                      </div>
                    )}

                    {/* City badge */}
                    <div className="flex items-center gap-2">
                      <span className="text-sm flex-shrink-0">🗾</span>
                      <p className="text-sm text-gray-400">{place.city}</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Directions button */}
            {place.mapsUrl ? (
              <div className="px-5 pb-5 pt-1">
                <a
                  href={place.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 w-full py-2.5 rounded-xl bg-red-600 hover:bg-red-700 text-white text-sm font-semibold transition-colors duration-200"
                >
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7" />
                  </svg>
                  Get Directions
                </a>
              </div>
            ) : (
              <div className="px-5 pb-5 pt-1">
                <div className="flex items-center justify-center gap-2 w-full py-2.5 rounded-xl bg-gray-100 text-gray-400 text-sm font-medium cursor-not-allowed">
                  📍 Location coming soon
                </div>
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Certification notice */}
      <div className="mt-6 bg-yellow-50 border border-yellow-200 rounded-2xl p-4 flex items-start gap-3">
        <span className="text-xl flex-shrink-0">⚠️</span>
        <div>
          <p className="text-yellow-800 font-bold text-sm mb-0.5">
            Always confirm Halal certification before ordering
          </p>
          <p className="text-yellow-700 text-sm leading-relaxed">
            Halal status can change. When in doubt, ask the restaurant directly — showing the Arabic text
            {' '}<span className="font-arabic font-semibold">حلال</span>{' '}
            (حلال) or the English word "Halal" usually helps staff understand.
          </p>
        </div>
      </div>
    </div>
  )
}
