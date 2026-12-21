import { useEffect, useState } from 'react';
import { Navbar, type NavRoute } from './components/Navbar';
import { Footer } from './components/Footer';
import { HomePage } from './pages/HomePage';
import { AboutPage } from './pages/AboutPage';
import { BrandsPage } from './pages/BrandsPage';
import { ContactPage } from './pages/ContactPage';

const VALID_ROUTES: NavRoute[] = ['/', '/about', '/brands', '/contact'];

function resolveRoute(pathname: string): NavRoute {
  const normalized = pathname.replace(/\/+$/, '') || '/';
  return VALID_ROUTES.includes(normalized as NavRoute) ? (normalized as NavRoute) : '/';
}

export function App() {
  const [route, setRoute] = useState<NavRoute>(() => resolveRoute(window.location.pathname));

  useEffect(() => {
    const onPopState = () => {
      setRoute(resolveRoute(window.location.pathname));
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const navigate = (nextRoute: NavRoute) => {
    if (nextRoute !== route) {
      window.history.pushState({}, '', nextRoute);
      setRoute(nextRoute);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div style={{ minHeight: '100svh', display: 'flex', flexDirection: 'column' }}>
      <Navbar currentRoute={route} onNavigate={navigate} />

      <main style={{ flex: 1 }}>
        {route === '/' && <HomePage onNavigate={navigate} />}
        {route === '/about' && <AboutPage onNavigate={navigate} />}
        {route === '/brands' && <BrandsPage />}
        {route === '/contact' && <ContactPage />}
      </main>

      <Footer onNavigate={navigate} />
    </div>
  );
}

export default App;
