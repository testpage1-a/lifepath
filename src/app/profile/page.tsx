'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Sparkles, ChevronRight, Check, Loader2 } from 'lucide-react'
import { useRouter } from 'next/navigation'

interface ProfileData {
  name: string
  age: string
  education: string
  occupation: string
  currentJob: string
  skills: string[]
  jobSatisfaction: number
  interests: string[]
  values: string[]
  careerGoals: string
  concerns: string
}

export default function Profile() {
  const router = useRouter()
  const [currentStep, setCurrentStep] = useState(0)
  const [loading, setLoading] = useState(false)
  const [formData, setFormData] = useState<ProfileData>({
    name: '',
    age: '',
    education: '',
    occupation: '',
    currentJob: '',
    skills: [],
    jobSatisfaction: 5,
    interests: [],
    values: [],
    careerGoals: '',
    concerns: ''
  })
  const [customSkill, setCustomSkill] = useState('')

  const skillOptions = ['前端开发', '后端开发', '产品设计', '数据分析', '人工智能', '项目管理', '市场营销', '运营']
  const interestOptions = ['技术', '金融', '教育', '健康', '旅行', '美食', '运动', '音乐', '阅读', '游戏']
  const valueOptions = ['成长', '金钱', '平衡', '意义', '自由', '稳定', '创新', '影响力']

  const steps = [
    { title: '基本信息', desc: '让我们先了解一些基本信息' },
    { title: '职业信息', desc: '告诉我们你的职业背景' },
    { title: '兴趣偏好', desc: '你平时对什么感兴趣？' },
    { title: '价值观', desc: '什么对你来说最重要？' },
    { title: '目标与担忧', desc: '你的目标和担忧是什么？' }
  ]

  const handleNext = async () => {
    if (currentStep < steps.length - 1) {
      setCurrentStep(currentStep + 1)
    } else {
      setLoading(true)
      localStorage.setItem('profile', JSON.stringify(formData))
      
      try {
        const response = await fetch('/api/plans?userId=demo-user&type=career', { method: 'POST' })
        const data = await response.json()
        
        if (data.plans) {
          localStorage.setItem('plans', JSON.stringify(data.plans))
        }
        router.push('/dashboard')
      } catch (e) {
        console.error(e)
        router.push('/dashboard')
      } finally {
        setLoading(false)
      }
    }
  }

  const handleBack = () => {
    if (currentStep > 0) setCurrentStep(currentStep - 1)
  }

  const toggleArrayItem = (field: 'skills' | 'interests' | 'values', value: string) => {
    setFormData(prev => ({
      ...prev,
      [field]: prev[field].includes(value) ? prev[field].filter(i => i !== value) : [...prev[field], value]
    }))
  }

  const addCustomSkill = () => {
    if (customSkill.trim() && !formData.skills.includes(customSkill.trim())) {
      setFormData(prev => ({ ...prev, skills: [...prev.skills, customSkill.trim()] }))
      setCustomSkill('')
    }
  }

  const renderStep = () => {
    switch (currentStep) {
      case 0:
        return (
          <div className="space-y-4">
            <div>
              <label className="block text-sm text-zinc-400 mb-2">姓名</label>
              <input
                type="text"
                value={formData.name}
                onChange={e => setFormData(prev => ({ ...prev, name: e.target.value }))}
                placeholder="如何称呼你"
                className="w-full px-3 py-2.5 rounded-lg bg-zinc-950 border border-zinc-800 text-white placeholder-zinc-600 focus:outline-none focus:border-indigo-500 text-sm"
              />
            </div>
            <div>
              <label className="block text-sm text-zinc-400 mb-2">年龄</label>
              <input
                type="number"
                value={formData.age}
                onChange={e => setFormData(prev => ({ ...prev, age: e.target.value }))}
                placeholder="你的年龄"
                className="w-full px-3 py-2.5 rounded-lg bg-zinc-950 border border-zinc-800 text-white placeholder-zinc-600 focus:outline-none focus:border-indigo-500 text-sm"
              />
            </div>
            <div>
              <label className="block text-sm text-zinc-400 mb-2">学历</label>
              <select
                value={formData.education}
                onChange={e => setFormData(prev => ({ ...prev, education: e.target.value }))}
                className="w-full px-3 py-2.5 rounded-lg bg-zinc-950 border border-zinc-800 text-white focus:outline-none focus:border-indigo-500 text-sm"
              >
                <option value="">选择学历</option>
                <option value="高中">高中</option>
                <option value="大专">大专</option>
                <option value="本科">本科</option>
                <option value="硕士">硕士</option>
                <option value="博士">博士</option>
              </select>
            </div>
            <div>
              <label className="block text-sm text-zinc-400 mb-2">当前职业</label>
              <input
                type="text"
                value={formData.occupation}
                onChange={e => setFormData(prev => ({ ...prev, occupation: e.target.value }))}
                placeholder="例如：产品经理"
                className="w-full px-3 py-2.5 rounded-lg bg-zinc-950 border border-zinc-800 text-white placeholder-zinc-600 focus:outline-none focus:border-indigo-500 text-sm"
              />
            </div>
          </div>
        )
      case 1:
        return (
          <div className="space-y-4">
            <div>
              <label className="block text-sm text-zinc-400 mb-2">当前工作内容</label>
              <textarea
                value={formData.currentJob}
                onChange={e => setFormData(prev => ({ ...prev, currentJob: e.target.value }))}
                placeholder="描述你的主要工作职责"
                rows={3}
                className="w-full px-3 py-2.5 rounded-lg bg-zinc-950 border border-zinc-800 text-white placeholder-zinc-600 focus:outline-none focus:border-indigo-500 text-sm resize-none"
              />
            </div>
            <div>
              <label className="block text-sm text-zinc-400 mb-3">技能特长</label>
              <div className="flex flex-wrap gap-2 mb-3">
                {skillOptions.map(skill => (
                  <button
                    key={skill}
                    onClick={() => toggleArrayItem('skills', skill)}
                    className={`px-3 py-1.5 rounded-lg text-xs transition-all ${
                      formData.skills.includes(skill) ? 'bg-indigo-500 text-white' : 'bg-zinc-800 text-zinc-400 hover:bg-zinc-700'
                    }`}
                  >
                    {skill}
                  </button>
                ))}
              </div>
              <div className="flex gap-2">
                <input
                  type="text"
                  value={customSkill}
                  onChange={e => setCustomSkill(e.target.value)}
                  placeholder="添加其他技能"
                  className="flex-1 px-3 py-2 rounded-lg bg-zinc-950 border border-zinc-800 text-white placeholder-zinc-600 focus:outline-none focus:border-indigo-500 text-sm"
                  onKeyDown={e => e.key === 'Enter' && addCustomSkill()}
                />
                <button onClick={addCustomSkill} className="px-3 py-2 rounded-lg bg-zinc-800 text-zinc-400 text-sm hover:bg-zinc-700">
                  添加
                </button>
              </div>
              {formData.skills.length > 0 && (
                <div className="flex flex-wrap gap-2 mt-3">
                  {formData.skills.map(skill => (
                    <span key={skill} className="px-2 py-1 rounded-lg bg-indigo-500/20 text-indigo-400 text-xs flex items-center gap-1">
                      {skill}
                      <button onClick={() => toggleArrayItem('skills', skill)} className="hover:text-white">×</button>
                    </span>
                  ))}
                </div>
              )}
            </div>
            <div>
              <label className="block text-sm text-zinc-400 mb-3">工作满意度: {formData.jobSatisfaction}/10</label>
              <input
                type="range"
                min="1"
                max="10"
                value={formData.jobSatisfaction}
                onChange={e => setFormData(prev => ({ ...prev, jobSatisfaction: parseInt(e.target.value) }))}
                className="w-full"
              />
            </div>
          </div>
        )
      case 2:
        return (
          <div>
            <label className="block text-sm text-zinc-400 mb-3">感兴趣的领域（多选）</label>
            <div className="flex flex-wrap gap-2">
              {interestOptions.map(interest => (
                <button
                  key={interest}
                  onClick={() => toggleArrayItem('interests', interest)}
                  className={`px-4 py-2 rounded-lg text-sm transition-all ${
                    formData.interests.includes(interest) ? 'bg-pink-500 text-white' : 'bg-zinc-800 text-zinc-400 hover:bg-zinc-700'
                  }`}
                >
                  {interest}
                </button>
              ))}
            </div>
          </div>
        )
      case 3:
        return (
          <div>
            <label className="block text-sm text-zinc-400 mb-3">工作中最看重什么？（选择最重要的 1-3 个）</label>
            <div className="flex flex-wrap gap-2">
              {valueOptions.map(value => (
                <button
                  key={value}
                  onClick={() => {
                    if (formData.values.length < 3 || formData.values.includes(value)) {
                      toggleArrayItem('values', value)
                    }
                  }}
                  className={`px-4 py-2 rounded-lg text-sm transition-all ${
                    formData.values.includes(value) ? 'bg-amber-500 text-white' : formData.values.length >= 3 ? 'bg-zinc-800 text-zinc-600 cursor-not-allowed' : 'bg-zinc-800 text-zinc-400 hover:bg-zinc-700'
                  }`}
                >
                  {value}
                </button>
              ))}
            </div>
          </div>
        )
      case 4:
        return (
          <div className="space-y-4">
            <div>
              <label className="block text-sm text-zinc-400 mb-2">职业/人生目标</label>
              <textarea
                value={formData.careerGoals}
                onChange={e => setFormData(prev => ({ ...prev, careerGoals: e.target.value }))}
                placeholder="你未来几年想要达成什么？"
                rows={3}
                className="w-full px-3 py-2.5 rounded-lg bg-zinc-950 border border-zinc-800 text-white placeholder-zinc-600 focus:outline-none focus:border-indigo-500 text-sm resize-none"
              />
            </div>
            <div>
              <label className="block text-sm text-zinc-400 mb-2">目前的担忧/焦虑</label>
              <textarea
                value={formData.concerns}
                onChange={e => setFormData(prev => ({ ...prev, concerns: e.target.value }))}
                placeholder="是什么让你感到困惑或担心？"
                rows={3}
                className="w-full px-3 py-2.5 rounded-lg bg-zinc-950 border border-zinc-800 text-white placeholder-zinc-600 focus:outline-none focus:border-indigo-500 text-sm resize-none"
              />
            </div>
          </div>
        )
    }
  }

  return (
    <div className="min-h-screen bg-[#0D0D0F]">
      <header className="border-b border-white/5 bg-[#0D0D0F]/80 backdrop-blur-xl sticky top-0 z-10">
        <div className="max-w-2xl mx-auto px-4 py-3 flex items-center justify-between">
          <button onClick={() => router.push('/dashboard')} className="flex items-center gap-2 text-zinc-400 hover:text-white text-sm">
            <ChevronRight className="w-4 h-4 rotate-180" />
            返回
          </button>
          <span className="text-sm font-medium text-white">完善资料</span>
          <div className="w-14" />
        </div>
      </header>

      <div className="max-w-2xl mx-auto px-4 py-8">
        <div className="flex items-center justify-between mb-8">
          {steps.map((step, i) => (
            <div key={i} className="flex items-center">
              <div className={`flex items-center justify-center w-7 h-7 rounded-full text-xs font-medium ${
                i < currentStep ? 'bg-emerald-500 text-white' : i === currentStep ? 'bg-indigo-500 text-white' : 'bg-zinc-800 text-zinc-500'
              }`}>
                {i < currentStep ? <Check className="w-3.5 h-3.5" /> : i + 1}
              </div>
              {i < steps.length - 1 && <div className={`w-8 h-0.5 mx-1 ${i < currentStep ? 'bg-emerald-500' : 'bg-zinc-800'}`} />}
            </div>
          ))}
        </div>

        <motion.div key={currentStep} initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="mb-6">
          <h1 className="text-lg font-semibold text-white mb-1">{steps[currentStep].title}</h1>
          <p className="text-zinc-500 text-sm">{steps[currentStep].desc}</p>
        </motion.div>

        <motion.div key={`form-${currentStep}`} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="p-5 rounded-xl bg-zinc-900 border border-zinc-800 mb-5">
          {renderStep()}
        </motion.div>

        <div className="flex gap-3">
          {currentStep > 0 && (
            <button onClick={handleBack} className="flex-1 py-2.5 rounded-lg bg-zinc-800 text-zinc-300 text-sm font-medium hover:bg-zinc-700">
              上一步
            </button>
          )}
          <button
            onClick={handleNext}
            disabled={loading}
            className="flex-1 py-2.5 rounded-lg bg-white text-black text-sm font-medium hover:bg-zinc-200 transition-all flex items-center justify-center gap-2"
          >
            {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : currentStep === steps.length - 1 ? <Sparkles className="w-4 h-4" /> : null}
            {loading ? '生成中...' : currentStep === steps.length - 1 ? '完成并生成规划' : '下一步'}
          </button>
        </div>
      </div>
    </div>
  )
}