import { ReactNode, useEffect, useState } from 'react';

const routes = ['/', '/letter', '/promises', '/forgive-me'] as const;

function currentPath() {
  const p = window.location.pathname.replace(/\/+$/, '') || '/';
  return (routes as readonly string[]).includes(p) ? p : '/';
}

export function Link({ href, children, className }: { href: string; children: ReactNode; className?: string }) {
  return (
    <a
      href={href}
      className={className}
      onClick={(e) => {
        e.preventDefault();
        window.history.pushState({}, '', href);
        window.dispatchEvent(new PopStateEvent('popstate'));
      }}
    >
      {children}
    </a>
  );
}

export function useRoute() {
  const [path, setPath] = useState(currentPath);
  useEffect(() => {
    const onNav = () => setPath(currentPath());
    window.addEventListener('popstate', onNav);
    return () => window.removeEventListener('popstate', onNav);
  }, []);
  return path;
}

export function navigate(href: string) {
  window.history.pushState({}, '', href);
  window.dispatchEvent(new PopStateEvent('popstate'));
}
