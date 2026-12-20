import { useCallback, useEffect, useState } from 'react';
import { PageRoute, SERVICE_BY_SLUG, ServiceSlug } from './data/services';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { HomePage } from './pages/HomePage';
import { AboutPage } from './pages/AboutPage';
import { ServicePage } from './pages/ServicePage';

const VALID_SLUGS: ServiceSlug[] = ['cad', 'cae', 'plm', 'iot', 'mes', 'ai'];

function parseHashRoute(hash: string): PageRoute {
  const cleaned = hash.replace(/^#\/?/, '').split('?')[0].trim().toLowerCase();
  if (cleaned === 'about') {
    return { page: 'about' };
  }
  if (cleaned.startsWith('services/')) {
    const slug = cleaned.replace('services/', '') as ServiceSlug;
    if (VALID_SLUGS.includes(slug)) {
      return { page: 'service', slug };
    }
  }
  return { page: 'home' };
}

function routeToHash(route: PageRoute): string {
  if (route.page === 'about') return '#/about';
  if (route.page === 'service') return `#/services/${route.slug}`;
  return '#/';
}

export default function App() {
  const [route, setRoute] = useState<PageRoute>(() =>
    typeof window !== 'undefined' ? parseHashRoute(window.location.hash) : { page: 'home' }
  );
  const [preselectedService, setPreselectedService] = useState<ServiceSlug | undefined>(
    undefined
  );

  useEffect(() => {
    const handleHashChange = () => {
      setRoute(parseHashRoute(window.location.hash));
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  useEffect(() => {
    if (route.page === 'home') {
      document.title =
        'Aaptive Technologies — Engineering Precision Meets Industrial Intelligence';
    } else if (route.page === 'about') {
      document.title = 'About Us — Aaptive Technologies';
    } else {
      const svc = SERVICE_BY_SLUG[route.slug];
      document.title = `${svc.menuTitle} — Aaptive Technologies`;
    }
  }, [route]);

  const handleNavigate = useCallback(
    (
      nextRoute: PageRoute,
      options?: { scrollToId?: string; preselectService?: ServiceSlug }
    ) => {
      if (options?.preselectService) {
        setPreselectedService(options.preselectService);
      }

      const nextHash = routeToHash(nextRoute);
      if (window.location.hash !== nextHash) {
        window.location.hash = nextHash;
      }
      setRoute(nextRoute);

      if (options?.scrollToId) {
        window.requestAnimationFrame(() => {
          window.setTimeout(() => {
            const target = document.getElementById(options.scrollToId!);
            if (target) {
              target.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
          }, 40);
        });
      } else {
        window.scrollTo({ top: 0, behavior: 'auto' });
      }
    },
    []
  );

  return (
    <div className="min-h-screen flex flex-col bg-light-surface text-light-on-surface font-body">
      <Header route={route} onNavigate={handleNavigate} />

      <main className="flex-1">
        {route.page === 'home' && (
          <HomePage
            onNavigate={handleNavigate}
            preselectedService={preselectedService}
          />
        )}
        {route.page === 'about' && <AboutPage onNavigate={handleNavigate} />}
        {route.page === 'service' && (
          <ServicePage slug={route.slug} onNavigate={handleNavigate} />
        )}
      </main>

      <Footer onNavigate={handleNavigate} />
    </div>
  );
}
