'use client'

import { useState, useRef, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { motion, AnimatePresence } from 'framer-motion'
import { 
  ChevronLeft, Upload, FileText, MessageCircle, 
  Send, Bot, User, Download, Loader2, Briefcase,
  CheckCircle, X, ArrowLeft
} from 'lucide-react'
import Link from 'next/link'

interface Message {
  role: 'user' | 'assistant'
  content: string
  type?: 'text' | 'question' | 'feedback'
}

interface Resume {
  name: string
  content: string
}

interface JD {
  company: string
  position: string
  content: string
}

const interviewQuestions = [
  "请简单介绍一下你自己",
  "请介绍一下你的项目经验",
  "你为什么对这个岗位感兴趣?",
  "你最大的优势是什么?",
  "你有什么问题想问的吗?",
]

export default function Interview() {
  const router = useRouter()
  const fileInputRef = useRef<HTMLInputElement>(null)
  const jdInputRef = useRef<HTMLInputElement>(null)
  const messagesEndRef = useRef<HTMLDivElement>(null)
  
  const [step, setStep] = useState<'upload' | 'practice' | 'report'>('upload')
  const [resume, setResume] = useState<Resume | null>(null)
  const [jd, setJD] = useState<JD | null>(null)
  const [loading, setLoading] = useState(false)
  const [messages, setMessages] = useState<Message[]>([])
  const [input, setInput] = useState('')

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages])

  const handleResumeUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      setResume({
        name: file.name,
        content: "张晓明\n全栈工程师\n5年工作经验\n擅长 React, Node.js, Python"
      })
    }
  }

  const handleJDUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      setJD({
        company: '字节跳动',
        position: '高级前端工程师',
        content: "岗位要求：\n1. 熟练掌握 React/Vue\n2. 3年以上前端开发经验\n3. 有大型项目经验"
      })
    }
  }

  const startPractice = () => {
    if (!resume || !jd) return
    
    setStep('practice')
    
    setMessages([
      {
        role: 'assistant',
        content: `你好！我是你的面试练习助手 📚\n\n我已了解你的简历和目标岗位（${jd.company} - ${jd.position}）。\n\n让我们开始模拟面试吧！\n\n**第一个问题：**\n${interviewQuestions[0]}`,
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

    setTimeout(() => {
      const questionIndex = messages.filter(m => m.type === 'question').length
      const nextQuestion = interviewQuestions[Math.min(questionIndex, interviewQuestions.length - 1)]
      
      const feedback: Message = {
        role: 'assistant',
        content: "回答得不错！建议：可以更具体地描述你在项目中承担的角色和取得的成果",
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
    <div className="min-h-screen bg-[#0D0D0F]">
      <header className="border-b border-white/5 bg-[#0D0D0F]/80 backdrop-blur-xl sticky top-0 z-10">
        <div className="max-w-4xl mx-auto px-4 py-3 flex items-center justify-between">
          <Link href="/dashboard" className="flex items-center gap-2 text-zinc-400 hover:text-white text-sm">
            <ChevronLeft className="w-4 h-4" />
            返回
          </Link>
          <span className="text-sm font-medium text-white">面试练习</span>
          <div className="w-14" />
        </div>
      </header>

      <div className="max-w-4xl mx-auto px-4 py-6">
        {/* Step 1: Upload */}
        {step === 'upload' && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
            <div className="text-center mb-8">
              <h2 className="text-xl font-semibold text-white mb-2">上传简历和目标JD</h2>
              <p className="text-zinc-500 text-sm">准备好进行面试练习了吗？</p>
            </div>

            <div className="grid md:grid-cols-2 gap-4 mb-8">
              {/* Resume */}
              <div className="p-5 rounded-xl bg-zinc-900 border border-zinc-800">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-lg bg-zinc-800 flex items-center justify-center text-zinc-400">
                    <FileText className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-sm font-medium text-white">简历</h3>
                    <p className="text-zinc-600 text-xs">上传你的简历</p>
                  </div>
                </div>

                {resume ? (
                  <div className="p-3 rounded-lg bg-zinc-950 border border-zinc-800">
                    <div className="flex items-center gap-2 mb-1">
                      <CheckCircle className="w-4 h-4 text-emerald-500" />
                      <span className="text-sm text-white">{resume.name}</span>
                    </div>
                    <button 
                      onClick={() => setResume(null)}
                      className="text-zinc-600 text-xs hover:text-white"
                    >
                      重新上传
                    </button>
                  </div>
                ) : (
                  <label className="block cursor-pointer">
                    <input 
                      type="file" 
                      ref={fileInputRef}
                      onChange={handleResumeUpload}
                      accept=".pdf,.doc,.docx,.txt"
                      className="hidden"
                    />
                    <div className="p-6 rounded-lg border-2 border-dashed border-zinc-800 hover:border-zinc-700 transition-colors text-center">
                      <Upload className="w-8 h-8 text-zinc-600 mx-auto mb-2" />
                      <p className="text-zinc-500 text-sm">点击上传简历</p>
                    </div>
                  </label>
                )}
              </div>

              {/* JD */}
              <div className="p-5 rounded-xl bg-zinc-900 border border-zinc-800">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-lg bg-zinc-800 flex items-center justify-center text-zinc-400">
                    <Briefcase className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-sm font-medium text-white">目标JD</h3>
                    <p className="text-zinc-600 text-xs">目标职位描述</p>
                  </div>
                </div>

                {jd ? (
                  <div className="p-3 rounded-lg bg-zinc-950 border border-zinc-800">
                    <div className="flex items-center gap-2 mb-1">
                      <CheckCircle className="w-4 h-4 text-emerald-500" />
                      <span className="text-sm text-white">{jd.company}</span>
                    </div>
                    <p className="text-zinc-600 text-xs">{jd.position}</p>
                    <button 
                      onClick={() => setJD(null)}
                      className="text-zinc-600 text-xs hover:text-white mt-1"
                    >
                      重新上传
                    </button>
                  </div>
                ) : (
                  <label className="block cursor-pointer">
                    <input 
                      type="file" 
                      ref={jdInputRef}
                      onChange={handleJDUpload}
                      accept=".pdf,.doc,.docx,.txt,.jpg,.png"
                      className="hidden"
                    />
                    <div className="p-6 rounded-lg border-2 border-dashed border-zinc-800 hover:border-zinc-700 transition-colors text-center">
                      <Upload className="w-8 h-8 text-zinc-600 mx-auto mb-2" />
                      <p className="text-zinc-500 text-sm">点击上传JD</p>
                    </div>
                  </label>
                )}
              </div>
            </div>

            <button
              onClick={startPractice}
              disabled={!resume || !jd}
              className={`w-full py-3 rounded-lg font-medium text-sm transition-colors flex items-center justify-center gap-2 ${
                resume && jd 
                  ? 'bg-white text-black hover:bg-zinc-200' 
                  : 'bg-zinc-800 text-zinc-500 cursor-not-allowed'
              }`}
            >
              <MessageCircle className="w-4 h-4" />
              开始面试练习
            </button>
          </motion.div>
        )}

        {/* Step 2: Practice */}
        {step === 'practice' && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
            <div className="flex gap-4 h-[500px]">
              {/* Chat */}
              <div className="flex-1 flex flex-col rounded-xl bg-zinc-900 border border-zinc-800 overflow-hidden">
                <div className="flex-1 p-4 overflow-y-auto space-y-3">
                  {messages.map((msg, i) => (
                    <div key={i} className={`flex gap-2.5 ${msg.role === 'user' ? 'flex-row-reverse' : ''}`}>
                      <div className={`w-7 h-7 rounded-lg flex items-center justify-center flex-shrink-0 ${
                        msg.role === 'user' ? 'bg-zinc-800' : 'bg-indigo-500/20'
                      }`}>
                        {msg.role === 'user' ? <User className="w-4 h-4 text-zinc-400" /> : <Bot className="w-4 h-4 text-indigo-400" />}
                      </div>
                      <div className={`max-w-[75%] p-3 rounded-lg text-sm ${
                        msg.role === 'user' 
                          ? 'bg-zinc-800 text-white' 
                          : msg.type === 'feedback'
                          ? 'bg-emerald-500/10 border border-emerald-500/30 text-zinc-300'
                          : 'bg-zinc-950 text-zinc-300'
                      }`}>
                        <p className="whitespace-pre-line">{msg.content}</p>
                      </div>
                    </div>
                  ))}
                  {loading && (
                    <div className="flex gap-2.5">
                      <div className="w-7 h-7 rounded-lg bg-indigo-500/20 flex items-center justify-center">
                        <Bot className="w-4 h-4 text-indigo-400" />
                      </div>
                      <div className="p-3 rounded-lg bg-zinc-950">
                        <Loader2 className="w-4 h-4 text-zinc-500 animate-spin" />
                      </div>
                    </div>
                  )}
                  <div ref={messagesEndRef} />
                </div>

                <div className="p-3 border-t border-zinc-800">
                  <div className="flex gap-2">
                    <input
                      type="text"
                      value={input}
                      onChange={e => setInput(e.target.value)}
                      onKeyDown={e => e.key === 'Enter' && handleSend()}
                      placeholder="输入你的回答..."
                      className="flex-1 px-3 py-2 rounded-lg bg-zinc-950 border border-zinc-800 text-white text-sm placeholder-zinc-600 focus:outline-none focus:border-indigo-500"
                    />
                    <button
                      onClick={handleSend}
                      disabled={loading || !input.trim()}
                      className="px-3 py-2 rounded-lg bg-white text-black disabled:opacity-50"
                    >
                      <Send className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>

              {/* Sidebar */}
              <div className="w-48 space-y-3">
                <div className="p-3 rounded-xl bg-zinc-900 border border-zinc-800">
                  <h4 className="text-xs font-medium text-zinc-400 mb-2">当前进度</h4>
                  <p className="text-sm text-white">已回答 {messages.filter(m => m.role === 'user').length} 题</p>
                </div>

                <button
                  onClick={generateReport}
                  className="w-full py-2.5 rounded-lg bg-emerald-600 text-white text-sm font-medium hover:bg-emerald-700 transition-colors flex items-center justify-center gap-2"
                >
                  <Download className="w-4 h-4" />
                  生成报告
                </button>
              </div>
            </div>
          </motion.div>
        )}

        {/* Step 3: Report */}
        {step === 'report' && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
            <div className="text-center mb-8">
              <h2 className="text-xl font-semibold text-white mb-2">面试报告已生成</h2>
              <p className="text-zinc-500 text-sm">基于你的练习表现</p>
            </div>

            <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-6">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-2xl">
                  📊
                </div>
                <div>
                  <h3 className="text-lg font-medium text-white">面试评估报告</h3>
                  <p className="text-zinc-500 text-sm">{jd?.company} - {jd?.position}</p>
                </div>
              </div>

              <div className="space-y-5">
                <div>
                  <h4 className="text-sm font-medium text-white mb-2">综合评分</h4>
                  <div className="flex items-center gap-3">
                    <div className="flex-1 h-2 rounded-full bg-zinc-800 overflow-hidden">
                      <div className="w-4/5 h-full bg-gradient-to-r from-emerald-500 to-teal-500 rounded-full" />
                    </div>
                    <span className="text-xl font-semibold text-white">80分</span>
                  </div>
                </div>

                <div>
                  <h4 className="text-sm font-medium text-white mb-2">优点</h4>
                  <ul className="text-zinc-400 text-sm space-y-1">
                    <li>✨ 表达清晰有条理</li>
                    <li>✨ 项目经验描述详细</li>
                  </ul>
                </div>

                <div>
                  <h4 className="text-sm font-medium text-white mb-2">建议改进</h4>
                  <ul className="text-zinc-400 text-sm space-y-1">
                    <li>📝 多举例说明解决问题的能力</li>
                    <li>📝 加强对系统设计问题的准备</li>
                  </ul>
                </div>
              </div>

              <div className="flex gap-3 mt-6">
                <button className="flex-1 py-2.5 rounded-lg bg-white text-black text-sm font-medium">
                  <Download className="w-4 h-4 inline mr-2" />
                  下载报告
                </button>
                <button 
                  onClick={() => setStep('practice')}
                  className="flex-1 py-2.5 rounded-lg bg-zinc-800 text-zinc-300 text-sm"
                >
                  继续练习
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </div>
    </div>
  )
}