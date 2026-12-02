import { Suspense, lazy } from 'react';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { SiteLayout } from '@/components/layout/SiteLayout';
import { HomePage } from '@/pages/HomePage';

const EcosystemPage = lazy(() => import('@/pages/EcosystemPage'));
const HowItWorksPage = lazy(() => import('@/pages/HowItWorksPage'));
const CityImpactPage = lazy(() => import('@/pages/CityImpactPage'));
const DownloadsPage = lazy(() => import('@/pages/DownloadsPage'));
const AboutPage = lazy(() => import('@/pages/AboutPage'));
const ContactPage = lazy(() => import('@/pages/ContactPage'));
const NotFoundPage = lazy(() => import('@/pages/NotFoundPage'));

const PrivacyPage = lazy(() =>
  import('@/pages/LegalPages').then((mod) => ({ default: mod.PrivacyPage })),
);
const TermsPage = lazy(() =>
  import('@/pages/LegalPages').then((mod) => ({ default: mod.TermsPage })),
);
const DownloadSafetyPage = lazy(() =>
  import('@/pages/LegalPages').then((mod) => ({ default: mod.DownloadSafetyPage })),
);
const AccessibilityPage = lazy(() =>
  import('@/pages/LegalPages').then((mod) => ({ default: mod.AccessibilityPage })),
);

function RouteLoadingFallback() {
  return (
    <div className="civic-container py-20 text-center text-sm font-medium text-civic-muted">
      Loading...
    </div>
  );
}

/** Root application router with route-level code splitting for secondary pages. */
export function App() {
  return (
    <BrowserRouter>
      <SiteLayout>
        <Suspense fallback={<RouteLoadingFallback />}>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/ecosystem" element={<EcosystemPage />} />
            <Route path="/how-it-works" element={<HowItWorksPage />} />
            <Route path="/city-impact" element={<CityImpactPage />} />
            <Route path="/downloads" element={<DownloadsPage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="/privacy" element={<PrivacyPage />} />
            <Route path="/terms" element={<TermsPage />} />
            <Route path="/download-safety" element={<DownloadSafetyPage />} />
            <Route path="/accessibility" element={<AccessibilityPage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </Suspense>
      </SiteLayout>
    </BrowserRouter>
  );
}

export default App;
