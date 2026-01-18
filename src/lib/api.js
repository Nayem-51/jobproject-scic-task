/**
 * Get the API URL based on environment
 * In production (Vercel), use the Vercel URL or relative URLs
 * In development, use localhost
 */
export function getApiUrl() {
  // If we're in the browser, always use relative URLs (same origin)
  if (typeof window !== 'undefined') {
    return '';
  }
  
  // For server-side rendering in Vercel
  if (process.env.VERCEL_URL) {
    return `https://${process.env.VERCEL_URL}`;
  }
  
  // Use NEXTAUTH_URL if available (set for production)
  if (process.env.NEXTAUTH_URL) {
    return process.env.NEXTAUTH_URL;
  }
  
  // Fallback to NEXT_PUBLIC_API_URL if set (for custom deployments)
  if (process.env.NEXT_PUBLIC_API_URL) {
    return process.env.NEXT_PUBLIC_API_URL.replace('/api', '');
  }
  
  // Default to localhost for development
  return 'http://localhost:3000';
}

/**
 * Get the full API endpoint URL
 * @param {string} endpoint - API endpoint path (e.g., '/items', '/login')
 * @returns {string} Full API URL
 */
export function getApiEndpoint(endpoint) {
  const baseUrl = getApiUrl();
  const apiPath = endpoint.startsWith('/api') ? endpoint : `/api${endpoint}`;
  
  // For client-side, use relative URLs
  if (typeof window !== 'undefined') {
    return apiPath;
  }
  
  // For server-side, construct full URL
  return `${baseUrl}${apiPath}`;
}
