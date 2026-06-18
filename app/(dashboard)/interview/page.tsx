'use client'

import { useState } from 'react'

const CATEGORIES = [
  {
    id: 'conbini',
    ja: 'コンビニ',
    en: 'Convenience Store',
    icon: '🏪',
    questions: [
      {
        ja: '自己紹介をしてください',
        en: 'Please introduce yourself',
        answerJa: '私の名前は[名前]です。[出身国]から来ました。日本語を勉強しています。よろしくお願いします。',
        answerEn: 'My name is [name]. I am from [country]. I am studying Japanese. Nice to meet you.',
      },
      {
        ja: 'なぜコンビニで働きたいですか？',
        en: 'Why do you want to work at a convenience store?',
        answerJa: 'お客様と接する仕事がしたいです。また、日本語を上達させたいと思っています。',
        answerEn: 'I want to work in a customer-facing role. I also want to improve my Japanese.',
      },
      {
        ja: 'シフトはいつ入れますか？',
        en: 'When are you available to work?',
        answerJa: '週3〜4日、夕方から夜にかけて働けます。',
        answerEn: 'I am available 3–4 days a week, from evening into the night.',
      },
    ],
  },
  {
    id: 'restaurant',
    ja: 'レストラン',
    en: 'Restaurant',
    icon: '🍜',
    questions: [
      {
        ja: '自己紹介をしてください',
        en: 'Please introduce yourself',
        answerJa: '私の名前は[名前]です。飲食店での接客に興味があります。',
        answerEn: 'My name is [name]. I am interested in customer service at a restaurant.',
      },
      {
        ja: '接客の経験はありますか？',
        en: 'Do you have customer service experience?',
        answerJa: '母国では飲食店でアルバイトをしていました。',
        answerEn: 'I worked part-time at a restaurant in my home country.',
      },
      {
        ja: '重いものを運ぶことはできますか？',
        en: 'Can you carry heavy items?',
        answerJa: 'はい、問題ありません。体力には自信があります。',
        answerEn: 'Yes, no problem. I am confident in my physical strength.',
      },
    ],
  },
  {
    id: 'factory',
    ja: '工場',
    en: 'Factory',
    icon: '🏭',
    questions: [
      {
        ja: '自己紹介をしてください',
        en: 'Please introduce yourself',
        answerJa: '私の名前は[名前]です。真面目に働くことが得意です。',
        answerEn: 'My name is [name]. I am good at working diligently.',
      },
      {
        ja: '工場での作業経験はありますか？',
        en: 'Do you have factory work experience?',
        answerJa: '経験はありませんが、すぐに覚えられます。',
        answerEn: 'I have no experience, but I can learn quickly.',
      },
      {
        ja: '長時間立って作業できますか？',
        en: 'Can you stand and work for long hours?',
        answerJa: 'はい、体力には自信があります。',
        answerEn: 'Yes, I am confident in my physical endurance.',
      },
    ],
  },
  {
    id: 'hotel',
    ja: 'ホテル',
    en: 'Hotel',
    icon: '🏨',
    questions: [
      {
        ja: '自己紹介をしてください',
        en: 'Please introduce yourself',
        answerJa: '私の名前は[名前]です。ホスピタリティ業界に興味があります。',
        answerEn: 'My name is [name]. I am interested in the hospitality industry.',
      },
      {
        ja: '英語は話せますか？',
        en: 'Can you speak English?',
        answerJa: 'はい、英語は話せます。日本語も勉強中です。',
        answerEn: 'Yes, I can speak English. I am also studying Japanese.',
      },
      {
        ja: '夜勤はできますか？',
        en: 'Can you work night shifts?',
        answerJa: 'はい、夜勤も対応できます。',
        answerEn: 'Yes, I can work night shifts.',
      },
    ],
  },
]

export default function InterviewPage() {
  const [activeCategoryId, setActiveCategoryId] = useState(CATEGORIES[0].id)
  const [revealedAnswers, setRevealedAnswers] = useState<Record<string, boolean>>({})

  const activeCategory = CATEGORIES.find(c => c.id === activeCategoryId)!

  function toggleAnswer(key: string) {
    setRevealedAnswers(prev => ({ ...prev, [key]: !prev[key] }))
  }

  function handleCategoryChange(id: string) {
    setActiveCategoryId(id)
    setRevealedAnswers({})
  }

  return (
    <div className="max-w-2xl mx-auto px-4 py-8 pb-16">

      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center gap-3 mb-1">
          <span className="text-3xl">💼</span>
          <h1 className="text-2xl font-extrabold text-gray-900 tracking-tight">
            Interview Prep
          </h1>
        </div>
        <p className="text-gray-500 text-sm ml-12">
          Practice common Japanese job interview questions by industry.
        </p>
      </div>

      {/* Category tabs */}
      <div className="flex gap-2 overflow-x-auto pb-1 mb-6 scrollbar-hide">
        {CATEGORIES.map(cat => {
          const active = cat.id === activeCategoryId
          return (
            <button
              key={cat.id}
              onClick={() => handleCategoryChange(cat.id)}
              className={`flex-shrink-0 flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold border transition-all duration-200
                ${active
                  ? 'bg-red-600 text-white border-red-600 shadow-md shadow-red-100'
                  : 'bg-white text-gray-600 border-gray-200 hover:border-red-300 hover:text-red-600'
                }`}
            >
              <span className="text-base">{cat.icon}</span>
              <span className="hidden sm:inline">{cat.en}</span>
              <span className="sm:hidden">{cat.ja}</span>
            </button>
          )
        })}
      </div>

      {/* Active category header */}
      <div className="flex items-center gap-3 mb-4 px-1">
        <span className="text-2xl">{activeCategory.icon}</span>
        <div>
          <h2 className="font-bold text-gray-900 leading-tight">{activeCategory.en}</h2>
          <p className="text-sm text-gray-400">{activeCategory.ja} — {activeCategory.questions.length} questions</p>
        </div>
      </div>

      {/* Question cards */}
      <div className="space-y-4">
        {activeCategory.questions.map((q, index) => {
          const key = `${activeCategoryId}-${index}`
          const revealed = !!revealedAnswers[key]

          return (
            <div
              key={key}
              className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden"
            >
              {/* Question section */}
              <div className="p-5">
                <div className="flex items-start gap-3">
                  <div className="flex-shrink-0 w-7 h-7 rounded-full bg-red-50 border-2 border-red-200 flex items-center justify-center text-xs font-bold text-red-600">
                    {index + 1}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-lg font-bold text-gray-900 leading-snug mb-1">
                      {q.ja}
                    </p>
                    <p className="text-sm text-gray-400 font-medium">
                      {q.en}
                    </p>
                  </div>
                </div>
              </div>

              {/* Divider */}
              <div className="h-px bg-gray-100 mx-5" />

              {/* Answer toggle */}
              <div className="p-5 pt-4">
                <button
                  onClick={() => toggleAnswer(key)}
                  className={`flex items-center gap-2 text-sm font-semibold px-3 py-1.5 rounded-lg border transition-all duration-200
                    ${revealed
                      ? 'bg-red-600 text-white border-red-600'
                      : 'bg-red-50 text-red-600 border-red-200 hover:bg-red-600 hover:text-white hover:border-red-600'
                    }`}
                >
                  <svg
                    className={`w-4 h-4 transition-transform duration-300 ${revealed ? 'rotate-180' : ''}`}
                    fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                  </svg>
                  {revealed ? 'Hide Answer' : 'Show Answer'}
                </button>

                {/* Answer content */}
                <div
                  className={`overflow-hidden transition-all duration-300 ease-in-out
                    ${revealed ? 'max-h-48 opacity-100 mt-4' : 'max-h-0 opacity-0'}`}
                >
                  <div className="bg-gray-50 rounded-xl p-4 border border-gray-100">
                    <p className="text-base font-medium text-gray-900 leading-relaxed mb-2">
                      {q.answerJa}
                    </p>
                    <p className="text-sm text-gray-500 leading-relaxed border-t border-gray-200 pt-2">
                      {q.answerEn}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          )
        })}
      </div>

      {/* Footer tip */}
      <div className="mt-8 p-4 bg-red-50 rounded-2xl border border-red-100">
        <p className="text-sm text-red-700 font-medium mb-1">💡 Interview Tip</p>
        <p className="text-sm text-red-600/80 leading-relaxed">
          Practice saying each answer out loud. Even simple, correct Japanese spoken confidently makes a strong impression.
        </p>
      </div>
    </div>
  )
}
