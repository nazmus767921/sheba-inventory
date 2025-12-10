/**
 * Configuration options for determining active state
 */
export interface IsActiveOptions {
  /**
   * If true, the path must match exactly.
   * If false (default), it matches if the current path starts with the link path (useful for nested routes).
   */
  exact?: boolean

  /**
   * If true, query parameters (?id=1) are ignored in the comparison.
   * Default: true
   */
  ignoreQueryParams?: boolean

  /**
   * If true, the hash fragment (#section) is ignored.
   * Default: true
   */
  ignoreHash?: boolean

  /**
   * If true, trailing slashes are removed before comparison (/about/ becomes /about).
   * Default: true
   */
  ignoreTrailingSlash?: boolean
}

/**
 * Helper to remove trailing slashes from a path (unless the path is just "/")
 */
const stripTrailingSlash = (path: string): string => {
  if (path === '/') return path
  return path.endsWith('/') ? path.slice(0, -1) : path
}

/**
 * A robust, production-grade function to check if a navigation link is active.
 * * @param currentPath - The full current URL or pathname (e.g. window.location.href or usePathname())
 * @param linkHref - The destination of the navigation link
 * @param options - Configuration object
 * @returns boolean
 */
export function isLinkActive(currentPath: string, linkHref: string, options: IsActiveOptions = {}): boolean {
  const { exact = false, ignoreQueryParams = true, ignoreHash = true, ignoreTrailingSlash = true } = options

  // 1. Safety check for empty inputs
  if (!currentPath || !linkHref) return false

  // 2. Handle external links or non-navigation schemes (mailto, tel)
  // If it's an external link, it's rarely "active" in the context of a SPA,
  // but if the current URL matches the external link exactly, we allow it.
  if (linkHref.startsWith('http') && !linkHref.startsWith(window.location.origin)) {
    return currentPath === linkHref
  }

  try {
    // 3. Normalize URLs using the URL API
    // We use a dummy base for relative paths to ensure URL() constructor doesn't throw
    const base = window.location.origin
    const currentUrl = new URL(currentPath, base)
    const linkUrl = new URL(linkHref, base)

    // 4. Compare Pathnames
    let currentPathname = currentUrl.pathname
    let linkPathname = linkUrl.pathname

    if (ignoreTrailingSlash) {
      currentPathname = stripTrailingSlash(currentPathname)
      linkPathname = stripTrailingSlash(linkPathname)
    }

    // 5. Logic for Exact vs Partial Matching
    let pathMatches = false

    if (exact) {
      pathMatches = currentPathname === linkPathname
    } else {
      // Partial match logic (Inclusive)
      // We must ensure that "/car" does not match "/career"
      // It must either match exactly, or start with the link path followed by a slash
      pathMatches =
        currentPathname === linkPathname ||
        (currentPathname.startsWith(linkPathname) && currentPathname.charAt(linkPathname.length) === '/')

      // Special case: If link is root "/", strict match is usually required
      // otherwise "/" would be active for EVERY page.
      if (linkPathname === '/' && !exact) {
        pathMatches = currentPathname === '/'
      }
    }

    if (!pathMatches) return false

    // 6. Query Parameter Comparison
    if (!ignoreQueryParams) {
      const currentParams = new URLSearchParams(currentUrl.search)
      const linkParams = new URLSearchParams(linkUrl.search)

      // Check if all params in the link exist in the current URL with same values
      // Note: We allow current URL to have *more* params, but not fewer/different
      // if we want to determine if this specific link led to this state.
      for (const [key, value] of linkParams.entries()) {
        if (currentParams.get(key) !== value) {
          return false
        }
      }
    }

    // 7. Hash Comparison
    if (!ignoreHash) {
      if (currentUrl.hash !== linkUrl.hash) {
        return false
      }
    }

    return true
  } catch (error) {
    // Fallback for malformed URLs
    console.error('Error parsing navigation URLs:', error)
    return false
  }
}

// ==========================================
// TanStack Router Hook
// ==========================================

// /**
//  * A React hook that determines if a link is active using TanStack Router.
//  * * @param href - The target link path (e.g., "/dashboard")
//  * @param options - Options to customize active matching behavior
//  * @returns boolean
//  */
// export const useActiveLink = (href: string, options?: IsActiveOptions) => {
//   // We use useLocation with a selector for optimization.
//   // We retrieve 'pathname' and 'searchStr' (which includes the '?')
//   // to reconstruct the full relative path.
//   const { pathname, searchStr } = useLocation({
//     select: (location) => ({
//       pathname: location.pathname,
//       searchStr: location.searchStr,
//     }),
//   });

//   // Construct full current path including params if needed.
//   // We use 'searchStr' (raw string) instead of 'search' (parsed object)
//   // to ensure 'isLinkActive' can parse it consistently with standard URL logic.
//   const currentPath = options?.ignoreQueryParams
//     ? pathname
//     : `${pathname}${searchStr}`;

//   return isLinkActive(currentPath, href, options);
// };
