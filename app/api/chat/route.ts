import { GoogleGenAI } from '@google/genai'
import { NextResponse } from 'next/server'

// নতুন SDK অনুযায়ী ক্লায়েন্ট তৈরি
const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY! })

export async function POST(request: Request) {
  try {
    const body = await request.json()
    
    // ফ্রন্টএন্ড থেকে আসা মেসেজ চেক করা
    let userMessage = ""
    if (body.messages && Array.isArray(body.messages)) {
      userMessage = body.messages[body.messages.length - 1]?.content || ""
    } else {
      userMessage = body.message || ""
    }

    const prompt = `You are a helpful assistant for foreigners and Muslim expats living in Japan.
You help with questions about Japanese life, culture, procedures, halal food, mosques, garbage sorting, job interviews, and daily life.
Answer in the same language the user writes in (English, Bengali, or Japanese).
Keep answers concise and practical.

User question: ${userMessage}`

    // এখানে আমরা লেটেস্ট এবং ১০০% সাপোর্টেড মডেল ব্যবহার করছি
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash', // যদি এটাতেও সমস্যা করে, জাস্ট 'gemini-1.5-pro' লিখে সেভ করবে
      contents: prompt,
    })

    const responseText = response.text || ""

    // ফ্রন্টএন্ডের জন্য ডেটা রিটার্ন
    return NextResponse.json({ 
      text: responseText,
      response: responseText 
    })
  } catch (error) {
    console.error('Gemini error:', error)
    return NextResponse.json(
      { error: error instanceof Error ? error.message : 'Unknown error' },
      { status: 500 }
    )
  }
}