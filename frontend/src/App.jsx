
import { useEffect, useState } from 'react'
import {
  Activity,
  AlertCircle,
  ArrowUpRight,
  BarChart3,
  Bell,
  BrainCircuit,
  CheckCircle2,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Clock3,
  Cpu,
  LayoutDashboard,
  MessageSquare,
  Network,
  Plus,
  Search,
  Settings,
  Zap,
} from 'lucide-react'

import {
  getProviders,
  getHealth,
  sendChatMessage,
  getAnalytics,
} from '../services/api'

const navigation = [
  { name: 'Overview', icon: LayoutDashboard },
  { name: 'AI Playground', icon: MessageSquare },
  { name: 'Providers', icon: Network },
  { name: 'Usage Analytics', icon: BarChart3 },
]

const providerDetails = {
  groq: {
    name: 'Groq',
    model: 'openai/gpt-oss-20b',
    description: 'High-speed inference',
    color: 'orange',
  },
  gemini: {
    name: 'Gemini',
    model: 'gemini-3.5-flash',
    description: 'Google AI models',
    color: 'blue',
  },
  mistral: {
    name: 'Mistral',
    model: 'mistral-small-2603',
    description: 'Mistral AI models',
    color: 'blue',
  },
  openrouter: {
    name: 'OpenRouter',
    model: 'z-ai/glm-5.3:free',
    description: 'GLM-5.3 via OpenRouter',
    color: 'blue',
  },
}

function App() {
  const [activePage, setActivePage] = useState('Overview')
  const [collapsed, setCollapsed] = useState(false)

  const [providers, setProviders] = useState([])
  const [backendStatus, setBackendStatus] = useState('checking')
  const [connectionError, setConnectionError] = useState('')
  const [analytics, setAnalytics] = useState(null)
  const [analyticsError, setAnalyticsError] = useState('')

  async function loadAnalytics() {
    try {
      const data = await getAnalytics()
      setAnalytics(data)
      setAnalyticsError('')
    } catch (error) {
      console.error('Analytics fetch failed:', error)
      setAnalyticsError(error.message || 'Unable to load analytics.')
    }
  }

  useEffect(() => {
    async function loadBackendData() {
      try {
        const [providerData, healthData] = await Promise.all([
          getProviders(),
          getHealth(),
        ])

        setProviders(
          Array.isArray(providerData.providers)
            ? providerData.providers
            : []
        )

        setBackendStatus(
          healthData.status === 'healthy'
            ? 'connected'
            : 'unavailable'
        )

        setConnectionError('')
      } catch (error) {
        console.error('Backend connection failed:', error)
        setBackendStatus('unavailable')
        setConnectionError(error.message)
        setProviders([])
      }
    }

    loadBackendData()
    loadAnalytics()
  }, [])

  const isBackendConnected = backendStatus === 'connected'

  function getProviderStatus(providerName) {
    if (!isBackendConnected) return 'Unknown'

    return providers.includes(providerName)
      ? 'Registered'
      : 'Not registered'
  }

  return (
    <div className="min-h-screen bg-[#09090f] text-slate-200">
      <div className="flex min-h-screen">

        {/* Sidebar */}
        <aside
          className={`flex flex-col border-r border-white/10 bg-[#0d0d16] transition-all duration-300 ${
            collapsed ? 'w-20' : 'w-64'
          }`}
        >
          <div className="flex h-20 items-center gap-3 border-b border-white/10 px-5">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-blue-500 to-violet-600 shadow-lg shadow-blue-500/20">
              <BrainCircuit size={23} className="text-white" />
            </div>

            {!collapsed && (
              <div>
                <h1 className="font-bold tracking-wide text-white">
                  AI Orchestrator
                </h1>
                <p className="text-xs text-slate-500">
                  Control Center
                </p>
              </div>
            )}
          </div>

          <div className="px-4 py-7">
            {!collapsed && (
              <p className="mb-3 px-3 text-[10px] font-semibold uppercase tracking-[0.2em] text-slate-600">
                Workspace
              </p>
            )}

            <nav className="space-y-2">
              {navigation.map((item) => {
                const Icon = item.icon
                const active = activePage === item.name

                return (
                  <button
                    key={item.name}
                    onClick={() => setActivePage(item.name)}
                    title={collapsed ? item.name : ''}
                    className={`flex w-full items-center gap-3 rounded-xl px-3 py-3 text-sm transition ${
                      active
                        ? 'bg-blue-500/15 text-blue-400 ring-1 ring-blue-500/20'
                        : 'text-slate-500 hover:bg-white/5 hover:text-white'
                    }`}
                  >
                    <Icon size={19} />
                    {!collapsed && <span>{item.name}</span>}
                  </button>
                )
              })}
            </nav>
          </div>

          <div className="mt-auto space-y-2 border-t border-white/10 p-4">
            <button className="flex w-full items-center gap-3 rounded-xl px-3 py-3 text-sm text-slate-500 hover:bg-white/5 hover:text-white">
              <Settings size={19} />
              {!collapsed && 'Settings'}
            </button>

            <button
              onClick={() => setCollapsed(!collapsed)}
              className="flex w-full items-center gap-3 rounded-xl px-3 py-3 text-sm text-slate-500 hover:bg-white/5 hover:text-white"
            >
              {collapsed ? (
                <ChevronRight size={19} />
              ) : (
                <ChevronLeft size={19} />
              )}
              {!collapsed && 'Collapse sidebar'}
            </button>
          </div>
        </aside>

        {/* Main Content */}
        <main className="min-w-0 flex-1">

          {/* Header */}
          <header className="flex h-20 items-center justify-between border-b border-white/10 px-8">
            <div>
              <p className="text-xs text-slate-500">
                Workspace / Dashboard
              </p>
              <h2 className="mt-1 text-lg font-semibold text-white">
                {activePage}
              </h2>
            </div>

            <div className="flex items-center gap-4">
              <button className="rounded-lg p-2 text-slate-500 hover:bg-white/5 hover:text-white">
                <Search size={19} />
              </button>

              <button className="relative rounded-lg p-2 text-slate-500 hover:bg-white/5 hover:text-white">
                <Bell size={19} />
                <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-blue-500" />
              </button>

              <div className="h-8 w-px bg-white/10" />

              <div className="flex items-center gap-3">
                <div className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-blue-500 to-violet-600 text-sm font-bold text-white">
                  AI
                </div>

                <div className="hidden sm:block">
                  <p className="text-sm font-medium text-white">
                    Developer
                  </p>
                  <p className="text-xs text-slate-500">
                    Personal workspace
                  </p>
                </div>

                <ChevronDown size={15} className="text-slate-500" />
              </div>
            </div>
          </header>

          {/* Persistent AI Playground - stays mounted during navigation */}
          <div
            className={activePage === 'AI Playground' ? 'block' : 'hidden'}
          >
            <AIPlayground
              providers={providers}
              backendConnected={isBackendConnected}
              onRequestComplete={loadAnalytics}
            />
          </div>

          {/* Page Content */}
          {activePage === 'Overview' ? (
            <div className="mx-auto max-w-[1500px] space-y-8 p-8">

              {/* Welcome */}
              <section className="flex flex-wrap items-center justify-between gap-4">
                <div>
                  <p className="text-sm text-blue-400">
                    YOUR AI COMMAND CENTER
                  </p>

                  <h1 className="mt-2 text-3xl font-bold tracking-tight text-white">
                    Welcome back, Developer.
                  </h1>

                  <p className="mt-2 text-sm text-slate-500">
                    Manage your AI providers, requests and orchestration from one place.
                  </p>
                </div>

                <button
                  onClick={() => setActivePage('AI Playground')}
                  className="flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-blue-600/20 transition hover:bg-blue-500"
                >
                  <Plus size={17} />
                  New Request
                </button>
              </section>

              {/* Backend connection warning */}
              {backendStatus === 'unavailable' && (
                <div className="flex items-start gap-3 rounded-xl border border-red-500/20 bg-red-500/5 p-4">
                  <AlertCircle size={20} className="shrink-0 text-red-400" />
                  <div>
                    <p className="text-sm font-medium text-red-400">
                      Backend connection unavailable
                    </p>
                    <p className="mt-1 text-xs text-slate-400">
                      {connectionError || 'Unable to communicate with the backend.'}
                    </p>
                  </div>
                </div>
              )}

              {/* Statistics */}
              <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
                <StatCard
                  title="Total Requests"
                  value={analytics ? analytics.total_requests.toLocaleString() : '—'}
                  subtitle="Recorded AI requests"
                  icon={Activity}
                  accent="blue"
                />

                <StatCard
                  title="Tokens Consumed"
                  value={analytics ? analytics.total_tokens.toLocaleString() : '—'}
                  subtitle="Across all providers"
                  icon={Zap}
                  accent="violet"
                />

                <StatCard
                  title="Registered Providers"
                  value={isBackendConnected ? providers.length : '—'}
                  subtitle="Fetched from FastAPI"
                  icon={Network}
                  accent="emerald"
                />

                <StatCard
                  title="Average Latency"
                  value={analytics ? `${analytics.average_response_time_ms.toLocaleString()} ms` : '—'}
                  subtitle="Average response time"
                  icon={Clock3}
                  accent="amber"
                />
              </section>

              {/* AI Providers */}
              <section>
                <div className="mb-5 flex items-center justify-between">
                  <div>
                    <h2 className="text-lg font-semibold text-white">
                      AI Providers
                    </h2>
                    <p className="mt-1 text-sm text-slate-500">
                      Providers registered with your backend.
                    </p>
                  </div>

                  <button
                    onClick={() => setActivePage('Providers')}
                    className="flex items-center gap-1 text-sm text-blue-400 hover:text-blue-300"
                  >
                    View all <ArrowUpRight size={16} />
                  </button>
                </div>

                <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
                  {isBackendConnected && providers.length > 0 ? (
                    providers.map((provider) => {
                      const details = providerDetails[provider]

                      if (!details) {
                        return (
                          <ProviderCard
                            key={provider}
                            name={provider}
                            model="Model information unavailable"
                            description="Registered AI provider"
                            color="blue"
                            status="Registered"
                          />
                        )
                      }

                      return (
                        <ProviderCard
                          key={provider}
                          {...details}
                          status="Registered"
                        />
                      )
                    })
                  ) : (
                    <div className="rounded-2xl border border-dashed border-white/10 p-8 text-center lg:col-span-2">
                      <Network size={28} className="mx-auto text-slate-600" />
                      <p className="mt-3 text-sm text-slate-400">
                        {isBackendConnected
                          ? 'No providers registered.'
                          : 'Waiting for backend connection...'}
                      </p>
                    </div>
                  )}
                </div>
              </section>

              {/* Bottom Panels */}
              <section className="grid grid-cols-1 gap-4 xl:grid-cols-3">

                {/* Usage */}
                <div className="rounded-2xl border border-white/10 bg-[#10101a] p-6 xl:col-span-2">
                  <div className="flex items-center justify-between">
                    <div>
                      <h2 className="font-semibold text-white">
                        Usage Overview
                      </h2>
                      <p className="mt-1 text-sm text-slate-500">
                        Request and token analytics.
                      </p>
                    </div>
                    <BarChart3 className="text-blue-400" size={22} />
                  </div>

                  <div className="mt-8 rounded-xl border border-white/10 bg-white/[0.02] p-5">
                    {analyticsError ? (
                      <p className="text-sm text-red-400">{analyticsError}</p>
                    ) : analytics?.provider_usage?.length ? (
                      <div className="space-y-4">
                        {analytics.provider_usage.map((item) => (
                          <div key={item.provider}>
                            <div className="mb-2 flex items-center justify-between text-sm">
                              <span className="font-medium capitalize text-slate-200">
                                {item.provider}
                              </span>
                              <span className="text-slate-400">
                                {item.requests.toLocaleString()} requests · {item.tokens.toLocaleString()} tokens
                              </span>
                            </div>
                            <div className="h-2 overflow-hidden rounded-full bg-white/10">
                              <div
                                className="h-full rounded-full bg-blue-500"
                                style={{
                                  width: `${analytics.total_requests ? (item.requests / analytics.total_requests) * 100 : 0}%`,
                                }}
                              />
                            </div>
                          </div>
                        ))}
                      </div>
                    ) : (
                      <div className="flex h-28 flex-col items-center justify-center text-center">
                        <Activity size={26} className="text-slate-600" />
                        <p className="mt-3 text-sm text-slate-400">
                          {analytics ? 'No requests recorded yet.' : 'Loading usage data...'}
                        </p>
                        <p className="mt-1 text-xs text-slate-600">
                          Send a message in AI Playground to start collecting usage.
                        </p>
                      </div>
                    )}
                  </div>
                </div>

                {/* System Status */}
                <div className="rounded-2xl border border-white/10 bg-[#10101a] p-6">
                  <h2 className="font-semibold text-white">
                    System Status
                  </h2>
                  <p className="mt-1 text-sm text-slate-500">
                    Current integration status.
                  </p>

                  <div className="mt-6 space-y-5">
                    <StatusItem
                      name="Frontend"
                      detail="React + Vite"
                      status="connected"
                    />

                    <StatusItem
                      name="Backend"
                      detail={backendStatus === 'checking' ? 'Checking connection...' : 'FastAPI'}
                      status={backendStatus}
                    />

                    <StatusItem
                      name="Groq"
                      detail={getProviderStatus('groq')}
                      status={
                        isBackendConnected && providers.includes('groq')
                          ? 'connected'
                          : backendStatus === 'checking'
                            ? 'checking'
                            : 'unavailable'
                      }
                    />

                    <StatusItem
                      name="Gemini"
                      detail={getProviderStatus('gemini')}
                      status={
                        isBackendConnected && providers.includes('gemini')
                          ? 'connected'
                          : backendStatus === 'checking'
                            ? 'checking'
                            : 'unavailable'
                      }
                    />
                  </div>
                </div>
              </section>

              <footer className="border-t border-white/10 pt-6 text-center text-xs text-slate-600">
                AI Orchestrator · Built for intelligent multi-provider AI management
              </footer>
            </div>
          ) : activePage === 'Usage Analytics' ? (
            <UsageAnalytics
              analytics={analytics}
              error={analyticsError}
              onRefresh={loadAnalytics}
            />
          ) : activePage === 'Providers' ? (
            <div className="mx-auto max-w-[1500px] space-y-6 p-8">
              <div>
                <p className="text-sm text-blue-400">WORKSPACE / DASHBOARD</p>
                <h1 className="mt-2 text-3xl font-bold text-white">Providers</h1>
                <p className="mt-2 text-sm text-slate-500">
                  AI providers registered with your backend.
                </p>
              </div>

              <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
                {providers.map((provider) => {
                  const details = providerDetails[provider]

                  return (
                    <ProviderCard
                      key={provider}
                      name={details?.name || provider}
                      model={details?.model || 'Model information unavailable'}
                      description={details?.description || 'Registered AI provider'}
                      color={details?.color || 'blue'}
                      status="Registered"
                    />
                  )
                })}
              </div>
            </div>
          ) : (
            <div className="mx-auto max-w-[1500px] p-8">
              <h1 className="text-2xl font-bold text-white">
                {activePage}
              </h1>
              <p className="mt-2 text-sm text-slate-500">
                This section is coming soon.
              </p>
            </div>
          )}
        </main>
      </div>
    </div>
  )
}

function UsageAnalytics({ analytics, error, onRefresh }) {
  const formatNumber = (value) => Number(value || 0).toLocaleString()

  return (
    <div className="mx-auto max-w-[1500px] space-y-8 p-8">
      <section className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="text-sm text-blue-400">WORKSPACE / DASHBOARD</p>
          <h1 className="mt-2 text-3xl font-bold text-white">Usage Analytics</h1>
          <p className="mt-2 text-sm text-slate-500">
            Monitor requests, token consumption, latency and provider fallback activity.
          </p>
        </div>
        <button
          onClick={onRefresh}
          className="rounded-xl border border-white/10 bg-white/5 px-4 py-2.5 text-sm font-medium text-slate-200 transition hover:bg-white/10"
        >
          Refresh analytics
        </button>
      </section>

      {error && (
        <div className="rounded-xl border border-red-500/20 bg-red-500/5 p-4 text-sm text-red-400">
          {error}
        </div>
      )}

      <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard title="Total Requests" value={analytics ? formatNumber(analytics.total_requests) : '—'} subtitle="Recorded AI requests" icon={Activity} accent="blue" />
        <StatCard title="Tokens Consumed" value={analytics ? formatNumber(analytics.total_tokens) : '—'} subtitle="Across all providers" icon={Zap} accent="violet" />
        <StatCard title="Average Latency" value={analytics ? `${formatNumber(analytics.average_response_time_ms)} ms` : '—'} subtitle="Average response time" icon={Clock3} accent="amber" />
        <StatCard title="Fallback Requests" value={analytics ? formatNumber(analytics.fallback_count) : '—'} subtitle={analytics ? `${analytics.fallback_rate_percent}% of all requests` : 'Fallback activity'} icon={Network} accent="emerald" />
      </section>

      <section className="rounded-2xl border border-white/10 bg-[#10101a] p-6">
        <div className="mb-6 flex items-center justify-between">
          <div>
            <h2 className="font-semibold text-white">Provider Usage</h2>
            <p className="mt-1 text-sm text-slate-500">
              Requests and tokens grouped by the provider that responded.
            </p>
          </div>
          <BarChart3 className="text-blue-400" size={22} />
        </div>

        {!analytics ? (
          <p className="py-10 text-center text-sm text-slate-500">
            {error ? 'Analytics could not be loaded.' : 'Loading analytics...'}
          </p>
        ) : analytics.provider_usage?.length ? (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[480px] text-left text-sm">
              <thead className="border-b border-white/10 text-xs uppercase tracking-wide text-slate-500">
                <tr>
                  <th className="pb-3 font-medium">Provider</th>
                  <th className="pb-3 text-right font-medium">Requests</th>
                  <th className="pb-3 text-right font-medium">Tokens</th>
                </tr>
              </thead>
              <tbody>
                {analytics.provider_usage.map((item) => (
                  <tr key={item.provider} className="border-b border-white/5 last:border-0">
                    <td className="py-4 font-medium capitalize text-slate-200">{item.provider}</td>
                    <td className="py-4 text-right tabular-nums text-slate-300">{formatNumber(item.requests)}</td>
                    <td className="py-4 text-right tabular-nums text-slate-300">{formatNumber(item.tokens)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="py-10 text-center">
            <Activity size={28} className="mx-auto text-slate-600" />
            <p className="mt-3 text-sm text-slate-400">No usage data collected yet.</p>
            <p className="mt-1 text-xs text-slate-600">
              Send a prompt through AI Playground to populate this page.
            </p>
          </div>
        )}
      </section>
    </div>
  )
}

function AIPlayground({ providers, backendConnected, onRequestComplete }) {
  const [selectedProvider, setSelectedProvider] = useState('groq')
  const [prompt, setPrompt] = useState('')
  const [messages, setMessages] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  async function handleSend(event) {
    event.preventDefault()

    const userPrompt = prompt.trim()

    if (!userPrompt || loading) return

    if (!backendConnected) {
      setError('Backend is not connected.')
      return
    }

    if (!providers.includes(selectedProvider)) {
      setError('The selected provider is not registered.')
      return
    }

    setError('')
    setPrompt('')
    setMessages((previous) => [
      ...previous,
      { role: 'user', content: userPrompt },
    ])

    setLoading(true)

    try {
      const data = await sendChatMessage(selectedProvider, userPrompt)

      const answer =
        data.response ??
        data.message ??
        data.content ??
        data.reply

      setMessages((previous) => [
        ...previous,
        {
          role: 'assistant',
          content:
            typeof answer === 'string'
              ? answer
              : JSON.stringify(data, null, 2),
          metadata: {
            provider: data.provider,
            requestedProvider: data.requested_provider ?? selectedProvider,
            fallbackUsed: data.fallback_used ?? false,
            responseTimeMs: data.response_time_ms,
            model: data.model,
            totalTokens:
              data.usage?.total_tokens ??
              data.usage?.totalTokenCount,
          },
        },
      ])

      await onRequestComplete?.()
    } catch (err) {
      setError(err.message || 'Something went wrong.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="mx-auto flex h-[calc(100vh-80px)] max-w-[1200px] flex-col p-6 md:p-8">
      <div className="mb-6">
        <p className="text-sm text-blue-400">AI WORKSPACE</p>
        <h1 className="mt-2 text-3xl font-bold text-white">AI Playground</h1>
        <p className="mt-2 text-sm text-slate-500">
          Chat with different AI providers from one place.
        </p>
      </div>

      <div className="mb-5 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-white/10 bg-[#10101a] p-4">
        <div>
          <p className="text-sm font-medium text-white">Select AI Provider</p>
          <p className="mt-1 text-xs text-slate-500">
            Choose which model will process your request.
          </p>
        </div>

        <select
          value={selectedProvider}
          onChange={(event) => setSelectedProvider(event.target.value)}
          disabled={loading}
          className="rounded-xl border border-white/10 bg-[#191927] px-4 py-3 text-sm text-white outline-none focus:border-blue-500"
        >
          {providers.map((provider) => {
            const providerLabels = {
              groq: 'Groq · GPT OSS 20B',
              gemini: 'Gemini · 3.5 Flash',
              mistral: 'Mistral · Small',
              openrouter: 'OpenRouter · GLM-5.3',
            }

            return (
              <option key={provider} value={provider}>
                {providerLabels[provider] || provider}
              </option>
            )
          })}
        </select>
      </div>

      <div className="flex min-h-0 flex-1 flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#10101a]">
        <div className="flex items-center justify-between border-b border-white/10 px-5 py-4">
          <div>
            <p className="font-semibold text-white">Conversation</p>
            <p className="text-xs text-slate-500">
              Selected provider: {selectedProvider}
            </p>
          </div>

          <button
            onClick={() => {
              setMessages([])
              setError('')
            }}
            disabled={loading}
            className="text-xs text-slate-400 transition hover:text-white disabled:opacity-40"
          >
            Clear chat
          </button>
        </div>

        <div className="flex-1 space-y-5 overflow-y-auto p-5">
          {messages.length === 0 && (
            <div className="flex h-full min-h-64 flex-col items-center justify-center text-center">
              <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-blue-500/10 text-blue-400">
                <BrainCircuit size={32} />
              </div>
              <h2 className="text-lg font-semibold text-white">
                Start a conversation
              </h2>
              <p className="mt-2 max-w-sm text-sm text-slate-500">
                Ask a question, explore an idea, or get help with your code.
              </p>
            </div>
          )}

          {messages.map((message, index) => (
            <div
              key={index}
              className={`flex ${
                message.role === 'user' ? 'justify-end' : 'justify-start'
              }`}
            >
              <div className="max-w-[85%]">
                <div
                  className={`whitespace-pre-wrap rounded-2xl px-4 py-3 text-sm leading-7 ${
                    message.role === 'user'
                      ? 'bg-blue-600 text-white'
                      : 'border border-white/10 bg-[#191927] text-slate-200'
                  }`}
                >
                  {message.content}
                </div>

                {message.role === 'assistant' && message.metadata && (
                  <div className="mt-2 rounded-xl border border-white/10 bg-[#0d0d16] p-3">
                    <div className="flex flex-wrap items-center gap-2 text-xs">
                      <span className="text-slate-500">Requested:</span>
                      <span className="font-medium text-slate-300">
                        {message.metadata.requestedProvider}
                      </span>

                      <span className="text-slate-700">→</span>

                      <span className="text-slate-500">Actual:</span>
                      <span className="font-medium text-blue-400">
                        {message.metadata.provider || 'Unknown'}
                      </span>

                      <span
                        className={`rounded-full px-2 py-1 ${
                          message.metadata.fallbackUsed
                            ? 'bg-amber-500/10 text-amber-400'
                            : 'bg-emerald-500/10 text-emerald-400'
                        }`}
                      >
                        {message.metadata.fallbackUsed
                          ? 'Fallback used'
                          : 'Direct response'}
                      </span>
                    </div>

                    <div className="mt-3 flex flex-wrap gap-x-5 gap-y-2 text-xs text-slate-500">
                      <span>
                        Model: {message.metadata.model || 'Unknown'}
                      </span>

                      {message.metadata.responseTimeMs != null && (
                        <span>
                          Response time: {message.metadata.responseTimeMs} ms
                        </span>
                      )}

                      {message.metadata.totalTokens != null && (
                        <span>
                          Tokens: {message.metadata.totalTokens}
                        </span>
                      )}
                    </div>
                  </div>
                )}
              </div>
            </div>
          ))}

          {loading && (
            <div className="flex justify-start">
              <div className="rounded-2xl border border-white/10 bg-[#191927] px-4 py-3 text-sm text-blue-300">
                <span className="animate-pulse">AI is thinking...</span>
              </div>
            </div>
          )}
        </div>

        {error && (
          <div className="mx-5 mb-3 rounded-xl border border-red-500/20 bg-red-500/10 p-3 text-sm text-red-400">
            {error}
          </div>
        )}

        <form onSubmit={handleSend} className="border-t border-white/10 p-4">
          <div className="flex items-end gap-3 rounded-xl border border-white/10 bg-[#191927] p-2 focus-within:border-blue-500/50">
            <textarea
              value={prompt}
              onChange={(event) => setPrompt(event.target.value)}
              onKeyDown={(event) => {
                if (event.key === 'Enter' && !event.shiftKey) {
                  event.preventDefault()
                  event.currentTarget.form.requestSubmit()
                }
              }}
              placeholder="Message your AI..."
              rows={2}
              disabled={loading}
              className="max-h-32 min-h-12 flex-1 resize-y bg-transparent px-3 py-2 text-sm text-white outline-none placeholder:text-slate-600"
            />

            <button
              type="submit"
              disabled={loading || !prompt.trim() || !backendConnected}
              className="flex h-11 items-center gap-2 rounded-lg bg-blue-600 px-4 text-sm font-semibold text-white transition hover:bg-blue-500 disabled:cursor-not-allowed disabled:opacity-40"
            >
              <span>Send</span>
              <ArrowUpRight size={16} />
            </button>
          </div>

          <p className="mt-2 text-center text-[11px] text-slate-600">
            Enter to send · Shift + Enter for a new line
          </p>
        </form>
      </div>
    </div>
  )
}

function StatCard({ title, value, subtitle, icon: Icon, accent }) {
  const accents = {
    blue: 'bg-blue-500/10 text-blue-400',
    violet: 'bg-violet-500/10 text-violet-400',
    emerald: 'bg-emerald-500/10 text-emerald-400',
    amber: 'bg-amber-500/10 text-amber-400',
  }

  return (
    <div className="rounded-2xl border border-white/10 bg-[#10101a] p-5 transition hover:border-white/20">
      <div className="flex items-center justify-between">
        <p className="text-sm text-slate-400">{title}</p>
        <div className={`rounded-xl p-2.5 ${accents[accent]}`}>
          <Icon size={19} />
        </div>
      </div>

      <h3 className="mt-5 text-3xl font-bold text-white">{value}</h3>
      <p className="mt-2 text-xs text-slate-500">{subtitle}</p>
    </div>
  )
}

function ProviderCard({ name, model, description, color, status }) {
  const colors = {
    orange: 'bg-orange-500/10 text-orange-400',
    blue: 'bg-blue-500/10 text-blue-400',
  }

  return (
    <div className="rounded-2xl border border-white/10 bg-[#10101a] p-5 transition hover:border-white/20">
      <div className="flex items-start justify-between">
        <div className="flex items-center gap-3">
          <div
            className={`flex h-12 w-12 items-center justify-center rounded-xl ${
              colors[color] || colors.blue
            }`}
          >
            <Cpu size={24} />
          </div>

          <div>
            <h3 className="font-semibold text-white">{name}</h3>
            <p className="text-xs text-slate-500">{description}</p>
          </div>
        </div>

        <span className="flex items-center gap-1.5 rounded-full bg-emerald-500/10 px-3 py-1 text-xs text-emerald-400">
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
          {status}
        </span>
      </div>

      <div className="mt-5 border-t border-white/10 pt-4">
        <p className="text-xs text-slate-500">Default model</p>
        <p className="mt-1 text-sm font-medium text-slate-300">{model}</p>
      </div>
    </div>
  )
}

function StatusItem({ name, detail, status }) {
  const statusStyles = {
    connected: 'text-emerald-400',
    checking: 'text-amber-400',
    unavailable: 'text-red-400',
  }

  const Icon =
    status === 'connected'
      ? CheckCircle2
      : status === 'checking'
        ? Clock3
        : AlertCircle

  return (
    <div className="flex items-center justify-between gap-2">
      <div>
        <p className="text-sm text-slate-300">{name}</p>
        <p className="mt-0.5 text-xs text-slate-600">{detail}</p>
      </div>

      <Icon
        size={18}
        className={`shrink-0 ${statusStyles[status] || 'text-slate-500'}`}
      />
    </div>
  )
}

export default App
