const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5500'

// GraphQL over HTTP and subscriptions over WebSocket share one path on the backend
export const GRAPHQL_HTTP_URL = `${API_URL}/api/graphql`

export const GRAPHQL_WS_URL =
  process.env.NEXT_PUBLIC_WS_URL || GRAPHQL_HTTP_URL.replace(/^http/, 'ws')
