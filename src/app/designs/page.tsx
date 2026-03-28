'use client'

import { useState } from 'react'
import Link from 'next/link'

const designs = [
  {
    id: 1,
    name: '薄荷清新',
    gradient: 'from-emerald-50 via-white to-teal-50',
    primary: 'emerald',
    accent: 'from-emerald-400 to-teal-500',
    icon: '🌿',
    desc: '氧气感、清爽、森林系'
  },
  {
    id: 2,
    name: '樱花粉嫩',
    gradient: 'from-pink-50 via-white to-rose-50',
    primary: 'pink',
    accent: 'from-pink-400 to-rose-500',
    icon: '🌸',
    desc: '浪漫、少女心、樱花'
  },
  {
    id: 3,
    name: '蓝天白云',
    gradient: 'from-sky-400 via-sky-100 to-white',
    primary: 'sky',
    accent: 'from-sky-500 to-blue-500',
    icon: '☁️',
    desc: '自由、阳光、白云朵'
  },
  {
    id: 4,
    name: '薰衣草紫',
    gradient: 'from-violet-100 via-purple-50 to-fuchsia-50',
    primary: 'violet',
    accent: 'from-violet-500 to-purple-600',
    icon: '💜',
    desc: '梦幻、高级感、星空'
  },
  {
    id: 5,
    name: '焦糖布丁',
    gradient: 'from-amber-50 via-orange-50 to-yellow-50',
    primary: 'amber',
    accent: 'from-amber-400 to-orange-500',
    icon: '🍮',
    desc: '温暖、甜品、治愈'
  },
  {
    id: 6,
    name: '抹茶绿',
    gradient: 'from-green-50 via-emerald-50 to-teal-50',
    primary: 'green',
    accent: 'from-green-400 to-emerald-500',
    icon: '🍵',
    desc: '日式、文艺、小清新'
  },
  {
    id: 7,
    name: '橘子汽水',
    gradient: 'from-orange-100 via-amber-50 to-yellow-50',
    primary: 'orange',
    accent: 'from-orange-400 to-amber-500',
    icon: '🍊',
    desc: '活泼、青春、多汁'
  },
  {
    id: 8,
    name: '奶茶色',
    gradient: 'from-amber-100 via-orange-50 to-yellow-50',
    primary: 'yellow',
    accent: 'from-yellow-400 to-amber-500',
    icon: '🧋',
    desc: '温馨、咖啡店风格'
  },
  {
    id: 9,
    name: '奶油草莓',
    gradient: 'from-rose-50 via-pink-50 to-white',
    primary: 'rose',
    accent: 'from-rose-400 to-pink-500',
    icon: '🍓',
    desc: '可爱、甜品、浪漫'
  },
  {
    id: 10,
    name: '温暖奶油',
    gradient: 'from-orange-100 via-amber-50 to-yellow-50',
    primary: 'orange',
    accent: 'from-orange-300 to-yellow-400',
    icon: '🥐',
    desc: '面包店、柔和、温馨'
  },
]

export default function Designs() {
  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-3xl font-bold text-gray-800 mb-2 text-center">10 套 UI 设计方案</h1>
        <p className="text-gray-500 text-center mb-8">选择你喜欢的风格</p>
        
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
          {designs.map((design) => (
            <Link href={`/designs/${design.id}`} key={design.id}>
              <div className={`bg-gradient-to-br ${design.gradient} rounded-3xl p-6 shadow-lg hover:shadow-xl transition-all hover:scale-105 cursor-pointer aspect-square flex flex-col items-center justify-center text-center`}>
                <div className="text-5xl mb-3">{design.icon}</div>
                <h2 className={`text-xl font-bold text-${design.primary}-900 mb-1`}>{design.name}</h2>
                <p className="text-xs text-gray-600">{design.desc}</p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  )
}