
const API_BASE_URL = import.meta.env.VITE_API_BASE_URL

const N8N_WEBHOOK_URL = 'http://localhost:5678/webhook/44f0ebdc-73e1-48ec-8544-2c123ab6e713'

export async function getProviders() {
  const response = await fetch(`${API_BASE_URL}/api/v1/providers`)

  if (!response.ok) {
    throw new Error(`Failed to fetch providers: ${response.status}`)
  }

  return response.json()
}

export async function getHealth() {
  const response = await fetch(`${API_BASE_URL}/health`)

  if (!response.ok) {
    throw new Error(`Backend health check failed: ${response.status}`)
  }

  return response.json()
}

export async function sendChatMessage(provider, prompt) {
  const response = await fetch(N8N_WEBHOOK_URL, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      provider,
      prompt,
    }),
  })

  const data = await response.json()

  if (!response.ok) {
    throw new Error(data.detail || data.message || `Request failed: ${response.status}`)
  }

  return data
}
export async function getAnalytics() {
  const response = await fetch(
    `${API_BASE_URL}/api/v1/analytics/summary`
  )

  if (!response.ok) {
    throw new Error(`Failed to fetch analytics: ${response.status}`)
  }

  return response.json()
}