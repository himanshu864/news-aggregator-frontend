'use server'

import { ApiError } from './exceptions'

// Standard error shape from backend
interface BackendErrorResponse {
  error?: string
  message?: string
}

/**
 * Generic API fetch wrapper that returns parsed JSON or throws ApiError.
 * @param path - endpoint path (appended to BACKEND_URL)
 * @param options - fetch options
 */
export async function fetchApi<T = unknown>(
  path: string,
  options: RequestInit = {},
): Promise<T> {
  const baseUrl = process.env.BACKEND_URL
  const apiUrl = `${baseUrl}${path}`

  // Merge headers, allowing overrides
  const headers = {
    // 'Content-Type': 'application/json',
    ...(options.headers as Record<string, string>),
  }

  let response: Response
  try {
    response = await fetch(apiUrl, {
      credentials: 'include',
      ...options,
      headers,
    })
  } catch (err) {
    console.error('[api] Network Error:', err)
    throw new ApiError(`Network error: ${err}`, 503)
  }

  // Handle non-2xx statuses
  if (!response.ok) {
    let errorMsg = `API request failed with status ${response.status}`
    try {
      const body: BackendErrorResponse = await response.json()
      errorMsg = body.error ?? body.message ?? errorMsg
    } catch {
      // ignore parse errors
    }
    throw new ApiError(errorMsg, response.status)
  }

  // No content
  if (response.status === 204) {
    return null as T
  }

  // Parse JSON
  try {
    return (await response.json()) as T
  } catch {
    throw new ApiError('Invalid JSON received from server', 500)
  }
}
