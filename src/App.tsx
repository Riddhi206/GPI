import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { EnquiryProvider } from './components/EnquiryContext';
import { Layout } from './components/Layout';
import { HomePage } from './pages/HomePage';
import { AboutPage } from './pages/AboutPage';
import { FoundryPage } from './pages/FoundryPage';
import { OilAndGasPage } from './pages/OilAndGasPage';
import { OilGasDetailPage } from './pages/OilGasDetailPage';
import { MarinePage } from './pages/MarinePage';
import { MarineDetailPage } from './pages/MarineDetailPage';
import { TransmissionsPage } from './pages/TransmissionsPage';
import { TransmissionDetailPage } from './pages/TransmissionDetailPage';
import { SustainabilityPage } from './pages/SustainabilityPage';
import { CsrPage } from './pages/CsrPage';
import { InvestorsPage } from './pages/InvestorsPage';
import { CareersPage } from './pages/CareersPage';
import { ContactPage } from './pages/ContactPage';
import { LegalPage, SitemapPage } from './pages/LegalAndSitemapPage';

export function App() {
  return (
    <BrowserRouter basename={import.meta.env.BASE_URL}>
      <EnquiryProvider>
        <Layout>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/foundry" element={<FoundryPage />} />
            <Route path="/oil-and-gas" element={<OilAndGasPage />} />
            <Route path="/oil-and-gas/:slug" element={<OilGasDetailPage />} />
            <Route path="/marine" element={<MarinePage />} />
            <Route path="/marine/:slug" element={<MarineDetailPage />} />
            <Route path="/transmissions" element={<TransmissionsPage />} />
            <Route path="/transmissions/:slug" element={<TransmissionDetailPage />} />
            <Route path="/sustainability" element={<SustainabilityPage />} />
            <Route path="/csr" element={<CsrPage />} />
            <Route path="/investors" element={<InvestorsPage />} />
            <Route path="/careers" element={<CareersPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="/legal" element={<LegalPage />} />
            <Route path="/sitemap" element={<SitemapPage />} />
            {/* Legacy URL compatibility */}
            <Route path="/default.aspx" element={<Navigate to="/" replace />} />
            <Route path="/contact.aspx" element={<Navigate to="/contact" replace />} />
            <Route path="/privacy.aspx" element={<Navigate to="/legal#privacy" replace />} />
            <Route path="/terms.aspx" element={<Navigate to="/legal#terms" replace />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </Layout>
      </EnquiryProvider>
    </BrowserRouter>
  );
}

export default App;
