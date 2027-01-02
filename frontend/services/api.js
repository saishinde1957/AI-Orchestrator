
const API_BASE_URL = (
  import.meta.env.VITE_API_BASE_URL || 'http://localhost:8000'
).replace(/\/$/, '')

const MAX_RETRIES = 6

const sleep = (ms) =>
  new Promise((resolve) => setTimeout(resolve, ms))

// Retry safe GET requests when the backend is temporarily unavailable.
async function fetchWithRetry(url, options = {}) {
  let lastError

  for (let attempt = 1; attempt <= MAX_RETRIES; attempt++) {
    const controller = new AbortController()
    const timeout = setTimeout(() => controller.abort(), 12000)

    try {
      const response = await fetch(url, {
        ...options,
        signal: controller.signal,
      })

      if (
        response.ok ||
        ![502, 503, 504].includes(response.status)
      ) {
        return response
      }

      lastError = new Error(
        `Backend temporarily unavailable: ${response.status}`
      )
    } catch (error) {
      lastError = error
    } finally {
      clearTimeout(timeout)
    }

    if (attempt < MAX_RETRIES) {
      await sleep(Math.min(attempt * 3000, 10000))
    }
  }

  throw new Error(
    `Unable to connect to the backend after ${MAX_RETRIES} attempts. Please try again. (${lastError?.message || 'Connection failed'})`
  )
}

async function parseResponse(response) {
  const data = await response.json()

  if (!response.ok) {
    throw new Error(
      data.detail || data.message || `Request failed: ${response.status}`
    )
  }

  return data
}

export async function getProviders() {
  const response = await fetchWithRetry(
    `${API_BASE_URL}/api/v1/providers`
  )

  return parseResponse(response)
}

export async function getHealth() {
  const response = await fetchWithRetry(
    `${API_BASE_URL}/health`
  )

  return parseResponse(response)
}

export async function sendChatMessage(provider, prompt) {
  // Wake up Render before sending the actual chat request.
  await getHealth()

  const response = await fetch(`${API_BASE_URL}/api/v1/chat`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      provider,
      prompt,
    }),
  })

  return parseResponse(response)
}

export async function getAnalytics() {
  const response = await fetchWithRetry(
    `${API_BASE_URL}/api/v1/analytics/summary`
  )

  return parseResponse(response)
}
