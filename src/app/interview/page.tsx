'use client'

import { useState, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { 
  ChevronLeft, Upload, FileText, MessageCircle, 
  Send, Bot, User, Download, Loader2, Briefcase,
  CheckCircle, Sparkles, X, Eye, FileUp
} from 'lucide-react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'

interface Message {
  role: 'user' | 'assistant'
  content: string
  type?: 'text' | 'question' | 'feedback'
}

interface Resume {
  name: string
  content: string
  uploadedAt: string
}

interface JD {
  company: string
  position: string
  content: string
  uploadedAt: string
}

export default function Interview() {
  const router = useRouter()
  const fileInputRef = useRef<HTMLInputElement>(null)
  const jdInputRef = useRef<HTMLInputElement>(null)
  
  const [step, setStep] = useState<'upload' | 'practice' | 'report'>('upload')
  const [resume, setResume] = useState<Resume | null>(null)
  const [jd, setJD] = useState<JD | null>(null)
  const [loading, setLoading] = useState(false)
  const [messages, setMessages] = useState<Message[]>([])
  const [input, setInput] = useState('')
  const [practiceStarted, setPracticeStarted] = useState(false)

  // Mock interview questions based on JD
  const interviewQuestions = [
    "请简单介绍一下你自己",
    "请介绍一下你的项目经验",
    "你为什么对这个岗位感兴趣?",
    "你最大的优势是什么?",
    "你有什么问题想问的吗?",
  ]

  const handleResumeUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      // Mock resume content - in real app, use AI to parse
      setResume({
        name: file.name,
        content: "张晓明\n全栈工程师\n5年工作经验\n擅长 React, Node.js, Python",
        uploadedAt: new Date().toISOString()
      })
    }
  }

  const handleJDUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      // Mock JD content
      setJD({
        company: '字节跳动',
        position: '高级前端工程师',
        content: "岗位要求：\n1. 熟练掌握 React/Vue\n2. 3年以上前端开发经验\n3. 有大型项目经验\n4. 具备良好的代码规范",
        uploadedAt: new Date().toISOString()
      })
    }
  }

  const startPractice = () => {
    if (!resume || !jd) return
    
    setStep('practice')
    setPracticeStarted(true)
    
    // Start with greeting
    setMessages([
      {
        role: 'assistant',
        content: `你好！我是你的面试练习助手 📚\n\n我已了解你的简历和目标岗位（${jd.company} - ${jd.position}）。\n\n让我们开始模拟面试吧！我会基于你的简历和JD问一些常见问题。\n\n**第一个问题：**\n${interviewQuestions[0]}`,
        type: 'question'
      }
    ])
  }

  const handleSend = async () => {
    if (!input.trim()) return
    
    const userMessage: Message = { role: 'user', content: input }
    setMessages(prev => [...prev, userMessage])
    setInput('')
    setLoading(true)

    // Simulate AI response
    setTimeout(() => {
      const questionIndex = messages.filter(m => m.type === 'question').length
      const nextQuestion = interviewQuestions[Math.min(questionIndex, interviewQuestions.length - 1)]
      
      const feedback: Message = {
        role: 'assistant',
        content: "回答得不错！让我给你一些建议：\n\n✅ 表达清晰\n✅ 突出了项目经验\n\n💡 建议：可以更具体地描述你在项目中承担的角色和取得的成果",
        type: 'feedback'
      }
      
      const aiMessage: Message = {
        role: 'assistant',
        content: `好的，下一个问题：\n\n**${nextQuestion}**`,
        type: 'question'
      }
      
      setMessages(prev => [...prev, feedback, aiMessage])
      setLoading(false)
    }, 1500)
  }

  const generateReport = () => {
    setStep('report')
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-sky-100 via-white to-amber-50">
      <header className="bg-white/80 backdrop-blur-sm shadow-sm sticky top-0 z-10">
        <div className="max-w-4xl mx-auto px-4 py-4 flex items-center justify-between">
          <Link href="/dashboard" className="flex items-center gap-2 text-amber-700 hover:text-amber-900 font-bold">
            <ChevronLeft className="w-5 h-5" />
            返回
          </Link>
          <span className="text-lg font-bold text-amber-900">面试练习 💼</span>
          <div className="w-14" />
        </div>
      </header>

      <div className="max-w-4xl mx-auto px-4 py-6">
        {/* Step 1: Upload */}
        {step === 'upload' && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
            <div className="text-center mb-8">
              <div className="text-6xl mb-4">📄</div>
              <h2 className="text-2xl font-bold text-amber-900 mb-2">上传简历和目标JD</h2>
              <p className="text-amber-700">准备好进行面试练习了吗？</p>
            </div>

            <div className="grid md:grid-cols-2 gap-6 mb-8">
              {/* Resume Upload */}
              <div className="p-6 rounded-3xl bg-white border-4 border-violet-100 shadow-lg">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-12 h-12 rounded-2xl bg-violet-100 flex items-center justify-center text-2xl">
                    📄
                  </div>
                  <div>
                    <h3 className="font-bold text-amber-900">简历</h3>
                    <p className="text-amber-600 text-xs">上传你的简历</p>
                  </div>
                </div>

                {resume ? (
                  <div className="p-4 rounded-2xl bg-violet-50 border-2 border-violet-200">
                    <div className="flex items-center gap-2 mb-2">
                      <CheckCircle className="w-5 h-5 text-emerald-500" />
                      <span className="font-bold text-amber-900">{resume.name}</span>
                    </div>
                    <p className="text-amber-600 text-xs">{resume.content.substring(0, 50)}...</p>
                    <button 
                      onClick={() => setResume(null)}
                      className="text-red-500 text-xs mt-2 flex items-center gap-1"
                    >
                      <X className="w-3 h-3" /> 重新上传
                    </button>
                  </div>
                ) : (
                  <label className="block">
                    <input 
                      type="file" 
                      ref={fileInputRef}
                      onChange={handleResumeUpload}
                      accept=".pdf,.doc,.docx,.txt"
                      className="hidden"
                    />
                    <div className="p-8 rounded-2xl border-3 border-dashed border-violet-200 hover:border-violet-400 transition-colors cursor-pointer text-center">
                      <FileUp className="w-10 h-10 text-violet-400 mx-auto mb-2" />
                      <p className="text-amber-700 font-bold">点击上传简历</p>
                      <p className="text-amber-500 text-xs">支持 PDF/Word/TXT</p>
                    </div>
                  </label>
                )}
              </div>

              {/* JD Upload */}
              <div className="p-6 rounded-3xl bg-white border-4 border-pink-100 shadow-lg">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-12 h-12 rounded-2xl bg-pink-100 flex items-center justify-center text-2xl">
                    💼
                  </div>
                  <div>
                    <h3 className="font-bold text-amber-900">目标JD</h3>
                    <p className="text-amber-600 text-xs">目标职位描述</p>
                  </div>
                </div>

                {jd ? (
                  <div className="p-4 rounded-2xl bg-pink-50 border-2 border-pink-200">
                    <div className="flex items-center gap-2 mb-2">
                      <CheckCircle className="w-5 h-5 text-emerald-500" />
                      <span className="font-bold text-amber-900">{jd.company}</span>
                    </div>
                    <p className="text-amber-600 text-sm font-bold">{jd.position}</p>
                    <button 
                      onClick={() => setJD(null)}
                      className="text-red-500 text-xs mt-2 flex items-center gap-1"
                    >
                      <X className="w-3 h-3" /> 重新上传
                    </button>
                  </div>
                ) : (
                  <label className="block">
                    <input 
                      type="file" 
                      ref={jdInputRef}
                      onChange={handleJDUpload}
                      accept=".pdf,.doc,.docx,.txt,.jpg,.png"
                      className="hidden"
                    />
                    <div className="p-8 rounded-2xl border-3 border-dashed border-pink-200 hover:border-pink-400 transition-colors cursor-pointer text-center">
                      <FileUp className="w-10 h-10 text-pink-400 mx-auto mb-2" />
                      <p className="text-amber-700 font-bold">点击上传JD</p>
                      <p className="text-amber-500 text-xs">支持 PDF/图片</p>
                    </div>
                  </label>
                )}
              </div>
            </div>

            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={startPractice}
              disabled={!resume || !jd}
              className={`w-full py-4 rounded-2xl font-bold text-lg shadow-lg transition-all flex items-center justify-center gap-2 ${
                resume && jd 
                  ? 'bg-amber-500 text-white hover:bg-amber-600' 
                  : 'bg-gray-200 text-gray-400 cursor-not-allowed'
              }`}
            >
              <MessageCircle className="w-5 h-5" />
              开始面试练习
            </motion.button>
          </motion.div>
        )}

        {/* Step 2: Practice */}
        {step === 'practice' && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
            <div className="flex gap-4 h-[600px]">
              {/* Chat Area */}
              <div className="flex-1 flex flex-col bg-white rounded-3xl border-4 border-amber-100 shadow-lg overflow-hidden">
                {/* Messages */}
                <div className="flex-1 p-4 overflow-y-auto space-y-4">
                  {messages.map((msg, i) => (
                    <div key={i} className={`flex gap-3 ${msg.role === 'user' ? 'flex-row-reverse' : ''}`}>
                      <div className={`w-10 h-10 rounded-2xl flex items-center justify-center flex-shrink-0 ${
                        msg.role === 'user' ? 'bg-violet-100' : 'bg-amber-100'
                      }`}>
                        {msg.role === 'user' ? <User className="w-5 h-5 text-violet-600" /> : <Bot className="w-5 h-5 text-amber-600" />}
                      </div>
                      <div className={`max-w-[70%] p-4 rounded-2xl ${
                        msg.role === 'user' 
                          ? 'bg-violet-500 text-white' 
                          : msg.type === 'feedback'
                          ? 'bg-emerald-50 border-2 border-emerald-200 text-amber-900'
                          : 'bg-amber-50 text-amber-900'
                      }`}>
                        <p className="whitespace-pre-line">{msg.content}</p>
                      </div>
                    </div>
                  ))}
                  {loading && (
                    <div className="flex gap-3">
                      <div className="w-10 h-10 rounded-2xl bg-amber-100 flex items-center justify-center">
                        <Bot className="w-5 h-5 text-amber-600" />
                      </div>
                      <div className="p-4 rounded-2xl bg-amber-50">
                        <Loader2 className="w-5 h-5 text-amber-600 animate-spin" />
                      </div>
                    </div>
                  )}
                </div>

                {/* Input */}
                <div className="p-4 border-t border-amber-100">
                  <div className="flex gap-2">
                    <input
                      type="text"
                      value={input}
                      onChange={e => setInput(e.target.value)}
                      onKeyDown={e => e.key === 'Enter' && handleSend()}
                      placeholder="输入你的回答..."
                      className="flex-1 px-4 py-3 rounded-2xl bg-amber-50 border-2 border-amber-200 text-amber-900 placeholder-amber-400 focus:outline-none focus:border-violet-400"
                    />
                    <button
                      onClick={handleSend}
                      disabled={loading || !input.trim()}
                      className="px-4 py-3 rounded-2xl bg-violet-500 text-white font-bold disabled:opacity-50"
                    >
                      <Send className="w-5 h-5" />
                    </button>
                  </div>
                </div>
              </div>

              {/* Sidebar */}
              <div className="w-64 space-y-4">
                <div className="p-4 rounded-2xl bg-white border-4 border-amber-100 shadow-lg">
                  <h4 className="font-bold text-amber-900 mb-2">📋 当前进度</h4>
                  <div className="text-sm text-amber-700">
                    <p>已回答 {messages.filter(m => m.role === 'user').length} 题</p>
                    <p>剩余 {interviewQuestions.length - messages.filter(m => m.type === 'question').length} 题</p>
                  </div>
                </div>

                <motion.button
                  whileHover={{ scale: 1.02 }}
                  onClick={generateReport}
                  className="w-full py-3 rounded-2xl bg-emerald-500 text-white font-bold shadow-lg flex items-center justify-center gap-2"
                >
                  <Download className="w-5 h-5" />
                  生成面试报告
                </motion.button>
              </div>
            </div>
          </motion.div>
        )}

        {/* Step 3: Report */}
        {step === 'report' && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
            <div className="text-center mb-8">
              <div className="text-6xl mb-4">🎉</div>
              <h2 className="text-2xl font-bold text-amber-900 mb-2">面试报告已生成</h2>
              <p className="text-amber-700">基于你的练习表现</p>
            </div>

            <div className="bg-white rounded-3xl border-4 border-amber-100 shadow-lg p-8">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-amber-400 to-orange-500 flex items-center justify-center text-3xl">
                  📊
                </div>
                <div>
                  <h3 className="text-xl font-bold text-amber-900">面试评估报告</h3>
                  <p className="text-amber-600">{jd?.company} - {jd?.position}</p>
                </div>
              </div>

              <div className="space-y-6">
                <div>
                  <h4 className="font-bold text-amber-900 mb-2">📈 综合评分</h4>
                  <div className="flex items-center gap-4">
                    <div className="flex-1 h-4 rounded-full bg-gray-200 overflow-hidden">
                      <div className="w-4/5 h-full bg-gradient-to-r from-emerald-400 to-teal-500 rounded-full" />
                    </div>
                    <span className="text-2xl font-bold text-amber-900">80分</span>
                  </div>
                </div>

                <div>
                  <h4 className="font-bold text-amber-900 mb-2">✅ 优点</h4>
                  <ul className="space-y-2 text-amber-700">
                    <li>✨ 表达清晰有条理</li>
                    <li>✨ 项目经验描述详细</li>
                    <li>✨ 技术栈匹配度高</li>
                  </ul>
                </div>

                <div>
                  <h4 className="font-bold text-amber-900 mb-2">💡 建议改进</h4>
                  <ul className="space-y-2 text-amber-700">
                    <li>📝 可以多举例说明解决问题的能力</li>
                    <li>📝 加强对系统设计问题的准备</li>
                    <li>📝 Behaviour 问题需要更具体的故事</li>
                  </ul>
                </div>

                <div>
                  <h4 className="font-bold text-amber-900 mb-2">🎯 高频考点</h4>
                  <div className="flex flex-wrap gap-2">
                    <span className="px-3 py-1 rounded-full bg-violet-100 text-violet-700 text-sm">React Hooks</span>
                    <span className="px-3 py-1 rounded-full bg-pink-100 text-pink-700 text-sm">性能优化</span>
                    <span className="px-3 py-1 rounded-full bg-emerald-100 text-emerald-700 text-sm">项目架构</span>
                    <span className="px-3 py-1 rounded-full bg-amber-100 text-amber-700 text-sm">团队协作</span>
                  </div>
                </div>
              </div>

              <div className="flex gap-4 mt-8">
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  className="flex-1 py-3 rounded-2xl bg-violet-500 text-white font-bold shadow-lg flex items-center justify-center gap-2"
                >
                  <Download className="w-5 h-5" />
                  下载 PDF 报告
                </motion.button>
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  onClick={() => setStep('practice')}
                  className="flex-1 py-3 rounded-2xl bg-amber-100 text-amber-700 font-bold shadow-lg flex items-center justify-center gap-2"
                >
                  <MessageCircle className="w-5 h-5" />
                  继续练习
                </motion.button>
              </div>
            </div>
          </motion.div>
        )}
      </div>
    </div>
  )
}