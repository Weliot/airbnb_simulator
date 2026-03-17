/**
 * Utility functions to handle paths with basePath
 * The app runs under /airbnb_simulator basePath in production
 */

/**
 * Ensures a path is absolute (starts with /) for proper basePath handling
 * @param path - The path to ensure is absolute
 * @returns The absolute path (with leading /)
 */
export function getAbsolutePath(path: string): string {
  if (!path) return '/';
  
  // Remove leading slashes to avoid double slashes
  const normalizedPath = path.replace(/^\/+/, '');
  
  // Return with single leading slash
  return normalizedPath ? `/${normalizedPath}` : '/';
}

/**
 * Gets the full path including basePath for direct href usage
 * @param path - The path to convert
 * @returns The path with basePath prefix (for development/testing)
 */
export function getFullPath(path: string): string {
  const absolutePath = getAbsolutePath(path);
  // In Next.js, Link component automatically handles basePath
  // So we just return the absolute path
  return absolutePath;
}

const pathUtils = { getAbsolutePath, getFullPath };
export default pathUtils;
