import { useCallback, useEffect, useState } from 'react';
import { DealershipSettings, VehicleModel } from './types';
import { DEFAULT_SETTINGS, DEFAULT_VEHICLES } from './data/defaultData';
import { Navbar } from './components/Navbar';
import { Footer, LegalTab } from './components/Footer';
import { WhatsAppButton } from './components/WhatsAppButton';
import { LegalModal } from './components/LegalModal';
import { HomePage } from './pages/HomePage';
import { AboutPage } from './pages/AboutPage';
import { CarsPage } from './pages/CarsPage';
import { CarDetailPage } from './pages/CarDetailPage';
import { ServicesPage } from './pages/ServicesPage';
import { FinancePage } from './pages/FinancePage';
import { TestDrivePage } from './pages/TestDrivePage';
import { OnRoadPricePage } from './pages/OnRoadPricePage';
import { GalleryPage } from './pages/GalleryPage';
import { ContactPage } from './pages/ContactPage';
import { AdminPage } from './pages/AdminPage';

function normalizePath(pathname: string): string {
  const basePath = import.meta.env.BASE_URL.replace(/\/$/, '');
  const appPath =
    basePath && (pathname === basePath || pathname.startsWith(`${basePath}/`))
      ? pathname.slice(basePath.length) || '/'
      : pathname;
  if (!appPath || appPath === '/') return '/';
  return appPath.endsWith('/') ? appPath.slice(0, -1) : appPath;
}

export default function App() {
  const [currentPath, setCurrentPath] = useState<string>(() =>
    normalizePath(window.location.pathname)
  );
  const [preselectedModel, setPreselectedModel] = useState<string>('');
  const [settings, setSettings] = useState<DealershipSettings>(DEFAULT_SETTINGS);
  const [vehicles, setVehicles] = useState<VehicleModel[]>(DEFAULT_VEHICLES);
  const [legalTab, setLegalTab] = useState<LegalTab | null>(null);

  const refreshBootstrap = useCallback(async () => {
    try {
      const res = await fetch('/api/bootstrap');
      if (!res.ok) return;
      const data = await res.json();
      if (data.settings) setSettings(data.settings);
      if (Array.isArray(data.vehicles) && data.vehicles.length > 0) {
        setVehicles(data.vehicles);
      }
    } catch {
      // Keep verified defaults loaded if backend is briefly unavailable
    }
  }, []);

  useEffect(() => {
    void refreshBootstrap();
  }, [refreshBootstrap]);

  useEffect(() => {
    const onPopState = () => {
      setCurrentPath(normalizePath(window.location.pathname));
      window.scrollTo({ top: 0 });
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const handleNavigate = useCallback((path: string, model?: string) => {
    const clean = normalizePath(path);
    setPreselectedModel(model || '');
    if (normalizePath(window.location.pathname) !== clean) {
      window.history.pushState(
        {},
        '',
        `${import.meta.env.BASE_URL}${clean.slice(1)}`
      );
    }
    setCurrentPath(clean);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const renderPage = () => {
    if (currentPath === '/') {
      return <HomePage settings={settings} vehicles={vehicles} onNavigate={handleNavigate} />;
    }
    if (currentPath === '/about') {
      return <AboutPage settings={settings} onNavigate={handleNavigate} />;
    }
    if (currentPath === '/cars') {
      return <CarsPage vehicles={vehicles} onNavigate={handleNavigate} />;
    }
    if (currentPath.startsWith('/cars/')) {
      const slug = currentPath.slice('/cars/'.length);
      return (
        <CarDetailPage
          slug={slug}
          vehicles={vehicles}
          settings={settings}
          onNavigate={handleNavigate}
        />
      );
    }
    if (currentPath === '/services') {
      return <ServicesPage vehicles={vehicles} onNavigate={handleNavigate} />;
    }
    if (currentPath === '/finance') {
      return <FinancePage vehicles={vehicles} />;
    }
    if (currentPath === '/test-drive') {
      return (
        <TestDrivePage
          vehicles={vehicles}
          settings={settings}
          preselectedModel={preselectedModel}
        />
      );
    }
    if (currentPath === '/on-road-price') {
      return (
        <OnRoadPricePage
          vehicles={vehicles}
          settings={settings}
          preselectedModel={preselectedModel}
        />
      );
    }
    if (currentPath === '/gallery') {
      return <GalleryPage vehicles={vehicles} />;
    }
    if (currentPath === '/contact') {
      return <ContactPage settings={settings} vehicles={vehicles} />;
    }
    if (currentPath === '/admin') {
      return (
        <AdminPage
          settings={settings}
          vehicles={vehicles}
          onDataUpdated={refreshBootstrap}
        />
      );
    }
    return <HomePage settings={settings} vehicles={vehicles} onNavigate={handleNavigate} />;
  };

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#1E293B]">
      <Navbar currentPath={currentPath} onNavigate={handleNavigate} />
      <main className="flex-1">{renderPage()}</main>
      <Footer
        settings={settings}
        onNavigate={handleNavigate}
        onOpenLegal={(tab) => setLegalTab(tab)}
      />
      {currentPath !== '/admin' && <WhatsAppButton settings={settings} />}
      <LegalModal
        activeTab={legalTab}
        settings={settings}
        onClose={() => setLegalTab(null)}
        onSwitchTab={(tab) => setLegalTab(tab)}
      />
    </div>
  );
}
