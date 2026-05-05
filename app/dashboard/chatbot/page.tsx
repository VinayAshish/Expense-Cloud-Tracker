'use client'

import { useState, useRef, useEffect } from 'react'
import { motion } from 'framer-motion'
import { useStore } from '@/lib/store'
import { ProtectedRoute } from '@/components/protected-route'
import { DashboardNav } from '@/components/dashboard-nav'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Send, Trash2, Lightbulb } from 'lucide-react'

interface Message {
  id: string
  role: 'user' | 'bot'
  content: string
  timestamp: string
}

// Sample bot responses for demo
const SAMPLE_BOT_RESPONSES: Record<string, string> = {
  hello: "Hello! I'm your AI expense assistant. I can help you track expenses, analyze spending patterns, and provide budgeting advice. How can I help?",
  expense: "I can help you log expenses! Just describe what you bought and how much it cost. For example: 'I spent $15 on coffee' or 'Gas station, $50'",
  budget: "For budget tracking, I recommend setting limits for categories like Food, Transportation, and Shopping. Would you like help setting up your budgets?",
  spending: "To analyze your spending, I look at your expense history and identify patterns. You can also see detailed analytics in the Analytics Dashboard!",
  savings: "Great savings tips: Track all expenses, set category budgets, use the 50/30/20 rule (needs/wants/savings), and review monthly!",
  default: "I'm here to help with your expenses! Ask me about budgets, spending patterns, or expense tracking tips."
}

const getSampleResponse = (userInput: string): string => {
  const input = userInput.toLowerCase()
  if (input.includes('hello') || input.includes('hi')) return SAMPLE_BOT_RESPONSES.hello
  if (input.includes('expense') || input.includes('add')) return SAMPLE_BOT_RESPONSES.expense
  if (input.includes('budget')) return SAMPLE_BOT_RESPONSES.budget
  if (input.includes('spending') || input.includes('analyze')) return SAMPLE_BOT_RESPONSES.spending
  if (input.includes('save') || input.includes('tip')) return SAMPLE_BOT_RESPONSES.savings
  return SAMPLE_BOT_RESPONSES.default
}

export default function ChatbotPage() {
  const user = useStore((state) => state.user)
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      role: 'bot',
      content: `Hello ${user?.name}! I'm your AI expense assistant. I can help you with expense tracking, budgeting advice, and spending analysis. How can I help you today?`,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    }
  ])
  const [inputValue, setInputValue] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const messagesEndRef = useRef<HTMLDivElement>(null)
  const [activeTab, setActiveTab] = useState<'chat' | 'guide'>('chat')

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!inputValue.trim()) return

    setIsLoading(true)

    // Add user message
    const userMessage: Message = {
      id: Date.now().toString(),
      role: 'user',
      content: inputValue,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    }

    setMessages((prev) => [...prev, userMessage])
    setInputValue('')

    // Simulate bot response delay
    setTimeout(() => {
      const botResponse: Message = {
        id: (Date.now() + 1).toString(),
        role: 'bot',
        content: getSampleResponse(inputValue),
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      }
      setMessages((prev) => [...prev, botResponse])
      setIsLoading(false)
    }, 500)
  }

  const clearChat = () => {
    setMessages([
      {
        id: '1',
        role: 'bot',
        content: `Hello ${user?.name}! I'm your AI expense assistant. I can help you with expense tracking, budgeting advice, and spending analysis. How can I help you today?`,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      }
    ])
  }

  return (
    <ProtectedRoute>
      <div className="min-h-screen bg-background">
        <DashboardNav />

        <main className="ml-72 p-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <h1 className="text-4xl font-bold mb-2">AI Expense Assistant</h1>
            <p className="text-muted-foreground mb-8">Chat with your intelligent expense tracking assistant</p>

            {/* Tabs */}
            <div className="flex gap-2 mb-6 border-b border-border">
              <button
                onClick={() => setActiveTab('chat')}
                className={`px-4 py-2 font-medium transition-all ${
                  activeTab === 'chat'
                    ? 'text-primary border-b-2 border-primary'
                    : 'text-muted-foreground hover:text-foreground'
                }`}
              >
                Chat Interface
              </button>
              <button
                onClick={() => setActiveTab('guide')}
                className={`px-4 py-2 font-medium transition-all ${
                  activeTab === 'guide'
                    ? 'text-primary border-b-2 border-primary'
                    : 'text-muted-foreground hover:text-foreground'
                }`}
              >
                LLM Integration Guide
              </button>
            </div>

            {activeTab === 'chat' ? (
              // Chat Interface
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Chat Window */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 }}
                  className="lg:col-span-2"
                >
                  <Card className="flex flex-col h-[600px] backdrop-blur-sm">
                    {/* Messages */}
                    <div className="flex-1 overflow-y-auto p-6 space-y-4">
                      {messages.map((message, index) => (
                        <motion.div
                          key={message.id}
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: index * 0.05 }}
                          className={`flex ${message.role === 'user' ? 'justify-end' : 'justify-start'}`}
                        >
                          <div
                            className={`max-w-xs px-4 py-3 rounded-lg ${
                              message.role === 'user'
                                ? 'bg-gradient-to-r from-primary to-accent text-primary-foreground'
                                : 'bg-muted text-foreground border border-border'
                            }`}
                          >
                            <p className="text-sm">{message.content}</p>
                            <p className={`text-xs mt-1 ${
                              message.role === 'user'
                                ? 'text-primary-foreground/70'
                                : 'text-muted-foreground'
                            }`}>
                              {message.timestamp}
                            </p>
                          </div>
                        </motion.div>
                      ))}
                      {isLoading && (
                        <motion.div
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          className="flex justify-start"
                        >
                          <div className="bg-muted px-4 py-3 rounded-lg border border-border">
                            <div className="flex gap-2">
                              <div className="w-2 h-2 bg-muted-foreground rounded-full animate-bounce" />
                              <div className="w-2 h-2 bg-muted-foreground rounded-full animate-bounce delay-100" />
                              <div className="w-2 h-2 bg-muted-foreground rounded-full animate-bounce delay-200" />
                            </div>
                          </div>
                        </motion.div>
                      )}
                      <div ref={messagesEndRef} />
                    </div>

                    {/* Input */}
                    <div className="border-t border-border p-4">
                      <form onSubmit={handleSendMessage} className="flex gap-2">
                        <Input
                          type="text"
                          placeholder="Ask me anything about your expenses..."
                          value={inputValue}
                          onChange={(e) => setInputValue(e.target.value)}
                          disabled={isLoading}
                          className="flex-1"
                        />
                        <Button
                          type="submit"
                          disabled={isLoading || !inputValue.trim()}
                          className="bg-gradient-to-r from-primary to-accent"
                        >
                          <Send className="w-4 h-4" />
                        </Button>
                      </form>
                    </div>
                  </Card>
                </motion.div>

                {/* Sidebar - Quick Actions */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.15 }}
                  className="space-y-4"
                >
                  <Card className="p-4 backdrop-blur-sm">
                    <h3 className="font-semibold mb-3 flex items-center gap-2">
                      <Lightbulb className="w-4 h-4 text-yellow-500" />
                      Try asking about:
                    </h3>
                    <div className="space-y-2">
                      {[
                        'How to log expenses',
                        'Budget tips',
                        'Spending analysis',
                        'Saving strategies',
                        'Money management'
                      ].map((topic, index) => (
                        <motion.button
                          key={topic}
                          initial={{ opacity: 0, x: -10 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: 0.2 + index * 0.05 }}
                          onClick={() => {
                            setInputValue(`Tell me about ${topic.toLowerCase()}`)
                          }}
                          className="w-full text-left text-sm p-2 rounded hover:bg-muted transition-colors cursor-pointer"
                        >
                          → {topic}
                        </motion.button>
                      ))}
                    </div>
                  </Card>

                  <Card className="p-4 backdrop-blur-sm bg-gradient-to-br from-blue-500/10 to-transparent border-blue-500/20">
                    <h3 className="font-semibold text-sm mb-2">Demo Mode</h3>
                    <p className="text-xs text-muted-foreground mb-3">
                      This chatbot uses sample responses. See the guide tab to learn how to integrate real LLMs.
                    </p>
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={clearChat}
                      className="w-full text-xs"
                    >
                      <Trash2 className="w-3 h-3 mr-1" />
                      Clear Chat
                    </Button>
                  </Card>
                </motion.div>
              </div>
            ) : (
              // LLM Integration Guide
              <div className="space-y-6 max-w-4xl">
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 }}
                >
                  <Card className="p-8 backdrop-blur-sm">
                    <h2 className="text-2xl font-bold mb-4">How to Integrate an LLM</h2>
                    <p className="text-muted-foreground mb-6">
                      The chatbot interface you just saw is a demo without actual LLM integration. Here's how to add real AI capabilities:
                    </p>

                    <div className="space-y-6">
                      {/* OpenAI Section */}
                      <div className="border-l-4 border-blue-500 pl-4">
                        <h3 className="text-xl font-bold mb-2">1. Using OpenAI GPT-4</h3>
                        <div className="bg-muted p-4 rounded-lg mb-3 font-mono text-sm overflow-x-auto">
{`npm install openai

// In your API route: api/chat.ts
import OpenAI from 'openai'

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
})

export async function POST(req: Request) {
  const { messages } = await req.json()
  
  const completion = await openai.chat.completions.create({
    model: 'gpt-4',
    messages: messages,
    temperature: 0.7,
  })
  
  return Response.json(completion.choices[0])
}`}
                        </div>
                        <p className="text-sm text-muted-foreground">
                          Get API key at <span className="font-mono text-primary">openai.com/api-keys</span>
                        </p>
                      </div>

                      {/* Anthropic Claude */}
                      <div className="border-l-4 border-orange-500 pl-4">
                        <h3 className="text-xl font-bold mb-2">2. Using Anthropic Claude</h3>
                        <div className="bg-muted p-4 rounded-lg mb-3 font-mono text-sm overflow-x-auto">
{`npm install @anthropic-ai/sdk

// In your API route: api/chat.ts
import Anthropic from '@anthropic-ai/sdk'

const client = new Anthropic({
  apiKey: process.env.ANTHROPIC_API_KEY,
})

export async function POST(req: Request) {
  const { messages } = await req.json()
  
  const response = await client.messages.create({
    model: 'claude-3-opus-20240229',
    max_tokens: 1024,
    messages: messages,
  })
  
  return Response.json(response)
}`}
                        </div>
                        <p className="text-sm text-muted-foreground">
                          Get API key at <span className="font-mono text-primary">console.anthropic.com</span>
                        </p>
                      </div>

                      {/* Groq */}
                      <div className="border-l-4 border-green-500 pl-4">
                        <h3 className="text-xl font-bold mb-2">3. Using Groq (Fast & Cheap)</h3>
                        <div className="bg-muted p-4 rounded-lg mb-3 font-mono text-sm overflow-x-auto">
{`npm install groq-sdk

// In your API route: api/chat.ts
import Groq from 'groq-sdk'

const groq = new Groq({
  apiKey: process.env.GROQ_API_KEY,
})

export async function POST(req: Request) {
  const { messages } = await req.json()
  
  const completion = await groq.chat.completions.create({
    messages: messages,
    model: 'mixtral-8x7b-32768',
    temperature: 0.7,
  })
  
  return Response.json(completion)
}`}
                        </div>
                        <p className="text-sm text-muted-foreground">
                          Get API key at <span className="font-mono text-primary">console.groq.com</span>
                        </p>
                      </div>

                      {/* Vercel AI SDK */}
                      <div className="border-l-4 border-purple-500 pl-4">
                        <h3 className="text-xl font-bold mb-2">4. Using Vercel AI SDK (Recommended)</h3>
                        <div className="bg-muted p-4 rounded-lg mb-3 font-mono text-sm overflow-x-auto">
{`npm install ai @ai-sdk/openai

// In your API route: api/chat.ts
import { generateText } from 'ai'
import { openai } from '@ai-sdk/openai'

export async function POST(req: Request) {
  const { messages } = await req.json()
  
  const { text } = await generateText({
    model: openai('gpt-4'),
    messages: messages,
  })
  
  return Response.json({ content: text })
}`}
                        </div>
                        <p className="text-sm text-muted-foreground">
                          Works with multiple providers, unified API, streaming support
                        </p>
                      </div>
                    </div>
                  </Card>
                </motion.div>

                {/* Training Guide */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.15 }}
                >
                  <Card className="p-8 backdrop-blur-sm bg-gradient-to-br from-green-500/10 to-transparent border-green-500/20">
                    <h2 className="text-2xl font-bold mb-4">Training Your Expense Assistant</h2>
                    
                    <div className="space-y-4">
                      <div>
                        <h4 className="font-semibold mb-2">Step 1: Create a System Prompt</h4>
                        <div className="bg-muted p-4 rounded-lg font-mono text-sm overflow-x-auto">
{`const systemPrompt = \`You are an AI expense tracking assistant. 
Your role is to:
- Help users log and categorize expenses
- Provide budgeting advice
- Analyze spending patterns
- Suggest savings opportunities
- Answer questions about personal finance

Always be helpful, concise, and provide practical advice.\`
`}
                        </div>
                      </div>

                      <div>
                        <h4 className="font-semibold mb-2">Step 2: Train with Few-Shot Examples</h4>
                        <div className="bg-muted p-4 rounded-lg font-mono text-sm overflow-x-auto">
{`const trainingExamples = [
  {
    user: "I spent $50 on groceries",
    assistant: "That's been logged as a Food & Dining expense for $50. Would you like to add more details?"
  },
  {
    user: "My entertainment budget is $100/month",
    assistant: "Got it! I'll track your Entertainment category at $100/month. You've spent $30 so far."
  },
  // Add more examples...
]`}
                        </div>
                      </div>

                      <div>
                        <h4 className="font-semibold mb-2">Step 3: Fine-tune (Optional)</h4>
                        <p className="text-sm text-muted-foreground">
                          OpenAI and Anthropic offer fine-tuning for better performance on your specific use case. Requires 50+ examples.
                        </p>
                      </div>

                      <div>
                        <h4 className="font-semibold mb-2">Step 4: Handle Context</h4>
                        <div className="bg-muted p-4 rounded-lg font-mono text-sm overflow-x-auto">
{`// Pass user's expense history for better responses
const context = {
  currentMonth: monthlyTotal,
  budgets: userBudgets,
  recentExpenses: lastFiveExpenses,
  savingsGoal: userSavingsTarget,
}

// Add to system prompt:
\`Current context: \${JSON.stringify(context)}\``}
                        </div>
                      </div>
                    </div>
                  </Card>
                </motion.div>

                {/* Best Practices */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 }}
                >
                  <Card className="p-8 backdrop-blur-sm">
                    <h2 className="text-2xl font-bold mb-4">Best Practices</h2>
                    <ul className="space-y-3">
                      <li className="flex gap-3">
                        <span className="text-primary font-bold">✓</span>
                        <span>Keep API keys secure - use environment variables only</span>
                      </li>
                      <li className="flex gap-3">
                        <span className="text-primary font-bold">✓</span>
                        <span>Implement rate limiting to control costs</span>
                      </li>
                      <li className="flex gap-3">
                        <span className="text-primary font-bold">✓</span>
                        <span>Cache responses for common questions</span>
                      </li>
                      <li className="flex gap-3">
                        <span className="text-primary font-bold">✓</span>
                        <span>Monitor token usage and costs</span>
                      </li>
                      <li className="flex gap-3">
                        <span className="text-primary font-bold">✓</span>
                        <span>Test thoroughly before production</span>
                      </li>
                      <li className="flex gap-3">
                        <span className="text-primary font-bold">✓</span>
                        <span>Implement fallback responses if API fails</span>
                      </li>
                    </ul>
                  </Card>
                </motion.div>
              </div>
            )}
          </motion.div>
        </main>
      </div>
    </ProtectedRoute>
  )
}
