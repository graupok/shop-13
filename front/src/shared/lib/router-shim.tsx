"use client";
import React, { forwardRef, useEffect } from 'react';
import NextLink from 'next/link';

// Link shim: supports `to` (react-router) and `href` (Next)
export const Link = forwardRef<HTMLAnchorElement, Omit<React.ComponentProps<typeof NextLink>, 'href'> & { to?: string; href?: string }>(
  ({ to, href, ...props }, ref) => {
    const finalHref = (to ?? href) || '/';
    // @ts-expect-error NextLink accepts ref
    return <NextLink ref={ref as any} href={finalHref} {...props} />;
  }
);
Link.displayName = 'Link';

// useNavigate shim
export function useNavigate() {
  return (to: string) => {
    if (typeof window !== 'undefined') {
      window.location.href = to;
    }
  };
}

// Navigate component shim
export function Navigate({ to, replace = false }: { to: string; replace?: boolean }) {
  useEffect(() => {
    if (typeof window !== 'undefined') {
      if (replace) window.location.replace(to);
      else window.location.href = to;
    }
  }, [to, replace]);
  return null;
}

// useLocation shim (reactive) - server-safe: do not call next/navigation hooks during build
export function useLocation() {
  if (typeof window === 'undefined') {
    return { pathname: '', search: '', hash: '' } as const;
  }

  const getLoc = () => ({ pathname: window.location.pathname, search: window.location.search || '', hash: window.location.hash || '' });

  const [loc, setLoc] = React.useState(getLoc);

  React.useEffect(() => {
    const onChange = () => setLoc(getLoc());

    // Patch history methods once per window to emit events when called
    if (!(window as any).__routerShimPatched) {
      (window as any).__routerShimPatched = true;
      const origPush = history.pushState;
      const origReplace = history.replaceState;
      const patched = (orig: typeof origPush, name: string) => function (this: any, ...args: any[]) {
        const result = orig.apply(this, args as any);
        try { window.dispatchEvent(new Event(name)); } catch {}
        try { window.dispatchEvent(new Event('navigation')); } catch {}
        return result;
      };
      (history as any).pushState = patched(origPush, 'pushstate');
      (history as any).replaceState = patched(origReplace, 'replacestate');
    }

    window.addEventListener('popstate', onChange);
    window.addEventListener('pushstate', onChange);
    window.addEventListener('replacestate', onChange);
    window.addEventListener('navigation', onChange);

    return () => {
      window.removeEventListener('popstate', onChange);
      window.removeEventListener('pushstate', onChange);
      window.removeEventListener('replacestate', onChange);
      window.removeEventListener('navigation', onChange);
    };
  }, []);

  return loc as const;
}

// useParams shim (server-safe)
// This shim attempts to extract a single 'id' param from common URL patterns.
// It must avoid treating reserved route segments (like 'new' or 'edit') as ids,
// because Next file-based routes coexist with react-router-style route usage in the codebase.
export function useParams<T extends Record<string, string>>() {
  if (typeof window === 'undefined') {
    return {} as T;
  }
  const parts = window.location.pathname.split('/').filter(Boolean);
  // Attempt to map common param patterns, e.g. /product/:id or /products/:id
  const params: Record<string,string> = {};
  const idx = parts.findIndex(p => p === 'product' || p === 'products' || p === 'product-detail');
  // Reserved path segments that should not be treated as resource identifiers
  const reserved = new Set(['new', 'edit', 'create', 'list', 'add']);
  if (idx !== -1 && parts.length > idx + 1) {
    const candidate = parts[idx + 1];
    // If candidate is a reserved word (e.g., 'new'), do not treat it as an id.
    if (candidate && !reserved.has(candidate)) {
      params['id'] = candidate;
    }
  } else if (parts.length > 0) {
    // fallback: last segment as id if it doesn't look like a reserved word
    const last = parts[parts.length - 1];
    if (last && last.length > 0 && !reserved.has(last)) params['id'] = last;
  }
  return params as T;
}

// useSearchParams shim with setter compatible with react-router-dom (server-safe)
export function useSearchParams(): [URLSearchParams, (init: URLSearchParams | Record<string, string> | string) => void] {
  if (typeof window === 'undefined') {
    return [new URLSearchParams(), () => {}];
  }

  const pathname = window.location.pathname;

  const setSearchParams = (init: URLSearchParams | Record<string, string> | string) => {
    let next = '';
    if (typeof init === 'string') {
      next = init.startsWith('?') ? init : `?${init}`;
    } else if (init instanceof URLSearchParams) {
      next = `?${init.toString()}`;
    } else {
      const usp = new URLSearchParams(init as Record<string, string>);
      next = usp.toString() ? `?${usp.toString()}` : '';
    }
    if (typeof window !== 'undefined') {
      const url = `${pathname}${next}`;
      window.history.pushState({}, '', url);
    }
  };

  const current = new URLSearchParams(window.location.search || '');
  return [current, setSearchParams];
}

// BrowserRouter shim (no-op wrapper)
export function BrowserRouter({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}

// Outlet shim - not used in Next, components should use `{children}` in layouts
export function Outlet() {
  return null;
}

// Routes and Route shims for compatibility
export function Routes({ children }: { children?: React.ReactNode }) {
  return <>{children}</>;
}
export function Route(_: any) {
  return null;
}
