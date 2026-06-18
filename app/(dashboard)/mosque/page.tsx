'use client'

import { useState } from 'react'

const MOSQUES = [
  {
    id: 1,
    name: 'Tokyo Camii & Turkish Culture Center',
    city: 'Tokyo',
    address: '1-19 Oyamacho, Shibuya, Tokyo',
    phone: '03-5790-0760',
    hours: '10:00 – 18:00',
    notes: 'Largest mosque in Japan — stunning Ottoman architecture open to visitors.',
    mapsUrl: 'https://maps.google.com/?q=Tokyo+Camii',
  },
  {
    id: 2,
    name: 'Masjid Otsuka (大塚モスク)',
    city: 'Tokyo',
    address: '1-16-11 Minami-Otsuka, Toshima, Tokyo',
    phone: '03-3986-3036',
    hours: 'Open for prayers',
    notes: null,
    mapsUrl: 'https://maps.google.com/?q=Masjid+Otsuka+Tokyo',
  },
  {
    id: 3,
    name: 'Islamic Cultural Center of Japan',
    city: 'Tokyo',
    address: '1-16-11 Ohara, Setagaya, Tokyo',
    phone: null,
    hours: null,
    notes: null,
    mapsUrl: 'https://maps.google.com/?q=Islamic+Cultural+Center+Japan+Tokyo',
  },
  {
    id: 4,
    name: 'Kobe Muslim Mosque',
    city: 'Kobe',
    address: '2-25 Nakayamate-dori, Chuo-ku, Kobe',
    phone: null,
    hours: null,
    notes: 'Oldest mosque in Japan, established in 1935.',
    mapsUrl: 'https://maps.google.com/?q=Kobe+Muslim+Mosque',
  },
  {
    id: 5,
    name: 'Nagoya Mosque',
    city: 'Nagoya',
    address: 'Nagoya, Aichi',
    phone: null,
    hours: null,
    notes: null,
    mapsUrl: 'https://maps.google.com/?q=Nagoya+Mosque',
  },
  {
    id: 6,
    name: 'Osaka Ibaraki Mosque',
    city: 'Osaka',
    address: 'Ibaraki, Osaka',
    phone: null,
    hours: null,
    notes: null,
    mapsUrl: 'https://maps.google.com/?q=Osaka+Ibaraki+Mosque',
  },
]

const CITIES = ['All', 'Tokyo', 'Kobe', 'Osaka', 'Nagoya']

export default function MosquePage() {
  const [activeCity, setActiveCity] = useState('All')

  const filtered = activeCity === 'All'
    ? MOSQUES
    : MOSQUES.filter(m => m.city === activeCity)

  return (
    <div className="max-w-2xl mx-auto px-4 py-8 pb-16">

      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center gap-3 mb-1">
          <span className="text-3xl">🕌</span>
          <h1 className="text-2xl font-extrabold text-gray-900 tracking-tight">
            Mosque Finder
          </h1>
        </div>
        <p className="text-gray-500 text-sm ml-12">
          Mosques and Islamic centres across Japan.
        </p>
      </div>

      {/* City filter tabs */}
      <div className="flex gap-2 overflow-x-auto pb-1 mb-6">
        {CITIES.map(city => {
          const active = city === activeCity
          return (
            <button
              key={city}
              onClick={() => setActiveCity(city)}
              className={`flex-shrink-0 px-4 py-2 rounded-xl text-sm font-semibold border transition-all duration-200
                ${active
                  ? 'bg-red-600 text-white border-red-600 shadow-md shadow-red-100'
                  : 'bg-white text-gray-600 border-gray-200 hover:border-red-300 hover:text-red-600'
                }`}
            >
              {city}
              {city !== 'All' && (
                <span className={`ml-1.5 text-xs ${active ? 'text-red-200' : 'text-gray-400'}`}>
                  {MOSQUES.filter(m => m.city === city).length}
                </span>
              )}
            </button>
          )
        })}
      </div>

      {/* Count */}
      <p className="text-xs text-gray-400 font-medium mb-4 px-1">
        {filtered.length} {filtered.length === 1 ? 'mosque' : 'mosques'} found
        {activeCity !== 'All' && ` in ${activeCity}`}
      </p>

      {/* Mosque cards */}
      <div className="space-y-4">
        {filtered.map(mosque => (
          <div
            key={mosque.id}
            className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden hover:shadow-md hover:border-red-100 transition-all duration-200"
          >
            {/* Card header */}
            <div className="p-5">
              <div className="flex items-start gap-3">
                {/* Crescent icon */}
                <div className="flex-shrink-0 w-10 h-10 rounded-xl bg-red-50 border border-red-100 flex items-center justify-center text-xl">
                  🕌
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-2">
                    <h2 className="font-bold text-gray-900 text-base leading-snug">
                      {mosque.name}
                    </h2>
                    <span className="flex-shrink-0 text-xs font-semibold bg-red-50 text-red-600 border border-red-200 px-2 py-0.5 rounded-full">
                      {mosque.city}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            <div className="h-px bg-gray-50 mx-5" />

            {/* Details */}
            <div className="px-5 py-4 space-y-2.5">
              {/* Address */}
              <div className="flex items-start gap-2.5">
                <span className="text-base flex-shrink-0 mt-0.5">📍</span>
                <p className="text-sm text-gray-600 leading-snug">{mosque.address}</p>
              </div>

              {/* Phone */}
              {mosque.phone && (
                <div className="flex items-center gap-2.5">
                  <span className="text-base flex-shrink-0">📞</span>
                  <a
                    href={`tel:${mosque.phone}`}
                    className="text-sm text-red-600 font-medium hover:underline"
                  >
                    {mosque.phone}
                  </a>
                </div>
              )}

              {/* Hours */}
              {mosque.hours && (
                <div className="flex items-center gap-2.5">
                  <span className="text-base flex-shrink-0">🕐</span>
                  <p className="text-sm text-gray-600">{mosque.hours}</p>
                </div>
              )}

              {/* Notes */}
              {mosque.notes && (
                <div className="flex items-start gap-2.5">
                  <span className="text-base flex-shrink-0 mt-0.5">☪️</span>
                  <p className="text-sm text-gray-500 italic leading-snug">{mosque.notes}</p>
                </div>
              )}
            </div>

            {/* Get Directions button */}
            <div className="px-5 pb-5">
              <a
                href={mosque.mapsUrl}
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
          </div>
        ))}
      </div>

      {/* Verify hours notice */}
      <div className="mt-6 bg-yellow-50 border border-yellow-200 rounded-2xl p-4 flex items-start gap-3">
        <span className="text-xl flex-shrink-0">⚠️</span>
        <div>
          <p className="text-yellow-800 font-bold text-sm mb-0.5">Please verify hours before visiting</p>
          <p className="text-yellow-700 text-sm leading-relaxed">
            Prayer times and opening hours change with seasons and special occasions. Contact the mosque directly or check their website before making a trip.
          </p>
        </div>
      </div>
    </div>
  )
}
