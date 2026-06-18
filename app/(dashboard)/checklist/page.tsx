'use client'

import { useState } from 'react'

const ITEMS = [
  {
    id: 'jyumin',
    ja: '住民登録',
    en: 'Resident Registration',
    description: 'Register at your local city office (市役所) within 14 days of arriving. Required for almost every other step.',
    urgency: 'Within 14 days',
  },
  {
    id: 'mynumber',
    ja: 'マイナンバー',
    en: 'My Number Card',
    description: 'Apply for your Individual Number Card at city hall. Takes 1–2 months — apply early.',
    urgency: 'Apply soon',
  },
  {
    id: 'kokuho',
    ja: '国民健康保険',
    en: 'National Health Insurance',
    description: 'Enroll at city hall to get 70% of medical costs covered. Required by law for residents.',
    urgency: 'Within 14 days',
  },
  {
    id: 'bank',
    ja: '銀行口座開設',
    en: 'Bank Account',
    description: 'Open a Japanese bank account. Japan Post Bank (ゆうちょ) is easiest for new residents.',
    urgency: 'First month',
  },
  {
    id: 'sim',
    ja: 'SIMカード契約',
    en: 'SIM Card',
    description: 'Get a Japanese SIM card or phone plan. IIJmio, Rakuten Mobile, and LINEMO work with foreign passports.',
    urgency: 'First week',
  },
  {
    id: 'hanko',
    ja: '印鑑作成',
    en: 'Personal Seal (Hanko)',
    description: 'Create your personal seal at a hanko shop (判子屋). Required for bank accounts, contracts, and official documents.',
    urgency: 'First month',
  },
]

const URGENCY_COLOR: Record<string, string> = {
  'Within 14 days': 'bg-red-50 text-red-700 border-red-200',
  'Apply soon':     'bg-orange-50 text-orange-700 border-orange-200',
  'First week':     'bg-yellow-50 text-yellow-700 border-yellow-200',
  'First month':    'bg-blue-50 text-blue-700 border-blue-200',
}

export default function ChecklistPage() {
  const [checked, setChecked] = useState<Record<string, boolean>>({})

  const completedCount = Object.values(checked).filter(Boolean).length
  const total = ITEMS.length
  const progressPct = Math.round((completedCount / total) * 100)

  function toggle(id: string) {
    setChecked(prev => ({ ...prev, [id]: !prev[id] }))
  }

  return (
    <div className="max-w-2xl mx-auto px-4 py-8 pb-16">

      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center gap-3 mb-1">
          <span className="text-3xl">📋</span>
          <h1 className="text-2xl font-extrabold text-gray-900 tracking-tight">
            Arrival Checklist
          </h1>
        </div>
        <p className="text-gray-500 text-sm ml-12">
          Essential tasks for settling into Japan — tick them off as you go.
        </p>
      </div>

      {/* Progress card */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5 mb-6">
        <div className="flex items-end justify-between mb-3">
          <div>
            <span className="text-3xl font-extrabold text-gray-900">{completedCount}</span>
            <span className="text-lg text-gray-400 font-medium"> / {total} completed</span>
          </div>
          {completedCount === total ? (
            <span className="text-sm font-semibold text-green-600 bg-green-50 px-3 py-1 rounded-full border border-green-200">
              All done! 🎉
            </span>
          ) : (
            <span className="text-sm font-semibold text-red-600 bg-red-50 px-3 py-1 rounded-full border border-red-200">
              {progressPct}%
            </span>
          )}
        </div>

        {/* Progress bar */}
        <div className="w-full bg-gray-100 rounded-full h-2.5 overflow-hidden">
          <div
            className="h-2.5 rounded-full transition-all duration-500"
            style={{
              width: `${progressPct}%`,
              background: completedCount === total
                ? 'linear-gradient(90deg, #16a34a, #22c55e)'
                : 'linear-gradient(90deg, #dc2626, #ef4444)',
            }}
          />
        </div>

        {/* Step dots */}
        <div className="flex gap-1.5 mt-3">
          {ITEMS.map((item, i) => (
            <div
              key={item.id}
              className="flex-1 h-1 rounded-full transition-all duration-300"
              style={{ background: checked[item.id] ? '#16a34a' : i < completedCount ? '#dc2626' : '#e5e7eb' }}
            />
          ))}
        </div>
      </div>

      {/* Checklist items */}
      <div className="space-y-3">
        {ITEMS.map((item, index) => {
          const done = !!checked[item.id]
          return (
            <button
              key={item.id}
              onClick={() => toggle(item.id)}
              className={`w-full text-left rounded-2xl border transition-all duration-200 shadow-sm p-4 group
                ${done
                  ? 'bg-green-50 border-green-200 shadow-green-100'
                  : 'bg-white border-gray-100 hover:border-red-200 hover:shadow-md'
                }`}
            >
              <div className="flex items-start gap-4">
                {/* Step number / checkmark */}
                <div className={`flex-shrink-0 w-9 h-9 rounded-full flex items-center justify-center font-bold text-sm transition-all duration-200
                  ${done
                    ? 'bg-green-500 text-white'
                    : 'bg-red-50 text-red-600 border-2 border-red-200 group-hover:bg-red-600 group-hover:text-white group-hover:border-red-600'
                  }`}
                >
                  {done ? (
                    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                    </svg>
                  ) : (
                    index + 1
                  )}
                </div>

                {/* Content */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-2 mb-1">
                    <div>
                      <span className={`font-bold text-base transition-colors ${done ? 'text-green-700 line-through decoration-green-400' : 'text-gray-900'}`}>
                        {item.ja}
                      </span>
                      <span className={`ml-2 text-sm font-medium transition-colors ${done ? 'text-green-600 line-through decoration-green-300' : 'text-gray-500'}`}>
                        {item.en}
                      </span>
                    </div>
                    <span className={`flex-shrink-0 text-xs font-medium px-2 py-0.5 rounded-full border ${URGENCY_COLOR[item.urgency]}`}>
                      {item.urgency}
                    </span>
                  </div>
                  <p className={`text-sm leading-relaxed transition-colors ${done ? 'text-green-600/70' : 'text-gray-500'}`}>
                    {item.description}
                  </p>
                </div>
              </div>
            </button>
          )
        })}
      </div>

      {/* Footer note */}
      <p className="text-center text-gray-400 text-xs mt-8 leading-relaxed">
        Requirements may vary by municipality. Check your local city office for details.
      </p>
    </div>
  )
}
