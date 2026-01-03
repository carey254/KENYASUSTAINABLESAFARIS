export async function fetchAbout(apiBaseUrl) {
  const base = apiBaseUrl || import.meta.env.VITE_API_BASE_URL || 'http://127.0.0.1:8000'

  const res = await fetch(`${base}/api/about`, {
    headers: { Accept: 'application/json' }
  })

  if (!res.ok) {
    throw new Error(`Failed to load About content (HTTP ${res.status})`)
  }

  return res.json()
}
