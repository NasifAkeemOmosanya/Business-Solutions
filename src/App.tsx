import { useCallback, useEffect, useState } from 'react';
import { PageRoute, ROUTE_PATHS } from './data/firmData';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { AssistantChatbot } from './components/AssistantChatbot';
import { LaunchSplash } from './components/LaunchSplash';
import { HomePage } from './pages/HomePage';
import { ServicesPage } from './pages/ServicesPage';
import { PracticeAreasPage } from './pages/PracticeAreasPage';
import { SectorsPage } from './pages/SectorsPage';
import { AboutUsPage } from './pages/AboutUsPage';
import { ContactUsPage } from './pages/ContactUsPage';
import { BookAppointmentsPage } from './pages/BookAppointmentsPage';
import { ConsultPage } from './pages/ConsultPage';

const PAGE_TITLES: Record<PageRoute, string> = {
  home: 'Kolade Akinyele & Associates | Global Law Firm',
  services: 'Our Services — Kolade Akinyele & Associates | Global Law Firm',
  'practice-areas': 'Practice Areas — Kolade Akinyele & Associates | Global Law Firm',
  sectors: 'Sectors — Kolade Akinyele & Associates | Global Law Firm',
  about: 'About Us — Kolade Akinyele & Associates | Global Law Firm',
  contact: 'Contact Us — Kolade Akinyele & Associates | Global Law Firm',
  book: 'Book Appointments — Kolade Akinyele & Associates | Global Law Firm',
  consult: 'Consult — Kolade Akinyele & Associates | Global Law Firm',
};

function resolveRouteFromPath(pathname: string): PageRoute {
  const clean = pathname.replace(/\/+$/, '') || '/';
  const entry = (Object.entries(ROUTE_PATHS) as [PageRoute, string][]).find(
    ([, path]) => path === clean
  );
  return entry ? entry[0] : 'home';
}

export default function App() {
  const [route, setRoute] = useState<PageRoute>(() =>
    resolveRouteFromPath(window.location.pathname)
  );
  const [theme, setTheme] = useState<'light' | 'dark'>(() => {
    try {
      return localStorage.getItem('kaa-theme') === 'dark' ? 'dark' : 'light';
    } catch {
      return 'light';
    }
  });
  const [presetCategory, setPresetCategory] = useState<string | undefined>(undefined);
  const [presetPartnerId, setPresetPartnerId] = useState<string | undefined>(undefined);

  useEffect(() => {
    document.title = PAGE_TITLES[route];
  }, [route]);

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      localStorage.setItem('kaa-theme', theme);
    } catch {
      // Ignore storage restrictions
    }
  }, [theme]);

  const toggleTheme = useCallback(() => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  }, []);

  useEffect(() => {
    function handlePopState() {
      setRoute(resolveRouteFromPath(window.location.pathname));
    }
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const navigate = useCallback(
    (nextRoute: PageRoute, options?: { category?: string; partnerId?: string }) => {
      setPresetCategory(options?.category);
      setPresetPartnerId(options?.partnerId);
      setRoute(nextRoute);
      const nextPath = ROUTE_PATHS[nextRoute];
      if (window.location.pathname !== nextPath) {
        window.history.pushState({ route: nextRoute }, '', nextPath);
      }
      window.scrollTo({ top: 0, behavior: 'smooth' });
    },
    []
  );

  function renderPage() {
    switch (route) {
      case 'services':
        return <ServicesPage onNavigate={navigate} />;
      case 'practice-areas':
        return (
          <PracticeAreasPage
            initialFilter={presetCategory}
            onNavigate={navigate}
          />
        );
      case 'sectors':
        return <SectorsPage onNavigate={navigate} />;
      case 'about':
        return (
          <AboutUsPage
            initialPartnerId={presetPartnerId}
            onNavigate={navigate}
          />
        );
      case 'contact':
        return <ContactUsPage />;
      case 'book':
        return <BookAppointmentsPage initialCategory={presetCategory} />;
      case 'consult':
        return (
          <ConsultPage
            initialCategory={presetCategory}
            onNavigate={navigate}
          />
        );
      case 'home':
      default:
        return <HomePage onNavigate={navigate} />;
    }
  }

  return (
    <div className="min-h-screen flex flex-col bg-light-surface text-light-on-surface">
      <LaunchSplash />
      <Header
        activeRoute={route}
        onNavigate={navigate}
        theme={theme}
        onToggleTheme={toggleTheme}
      />
      <main className="flex-1 animate-ka-enter" key={route}>
        {renderPage()}
      </main>
      <Footer onNavigate={navigate} />
      <AssistantChatbot onNavigate={navigate} />
    </div>
  );
}
