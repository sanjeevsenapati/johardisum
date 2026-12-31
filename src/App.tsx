import { HashRouter, Route, Routes } from 'react-router-dom';
import { StoreProvider } from './context/StoreContext';
import { LanguageProvider } from './context/LanguageContext';
import { Layout } from './components/Layout';
import { HomePage } from './pages/HomePage';
import { AboutPage } from './pages/AboutPage';
import { MissionPage } from './pages/MissionPage';
import { ActivitiesPage } from './pages/ActivitiesPage';
import { SportsCulturePage } from './pages/SportsCulturePage';
import { SocialWelfarePage } from './pages/SocialWelfarePage';
import { RightsJusticePage } from './pages/RightsJusticePage';
import { MembersPage } from './pages/MembersPage';
import { GalleryPage } from './pages/GalleryPage';
import { NewsEventsPage } from './pages/NewsEventsPage';
import { ContactPage } from './pages/ContactPage';
import { JoinPage } from './pages/JoinPage';
import { NotFoundPage, PrivacyPolicyPage, TermsPage } from './pages/LegalPages';

export function App() {
  return (
    <LanguageProvider>
      <StoreProvider>
        <HashRouter>
          <Layout>
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/about" element={<AboutPage />} />
              <Route path="/mission" element={<MissionPage />} />
              <Route path="/activities" element={<ActivitiesPage />} />
              <Route path="/sports-culture" element={<SportsCulturePage />} />
              <Route path="/social-welfare" element={<SocialWelfarePage />} />
              <Route path="/rights-justice" element={<RightsJusticePage />} />
              <Route path="/members" element={<MembersPage />} />
              <Route path="/gallery" element={<GalleryPage />} />
              <Route path="/news-events" element={<NewsEventsPage />} />
              <Route path="/contact" element={<ContactPage />} />
              <Route path="/join" element={<JoinPage />} />
              <Route path="/privacy-policy" element={<PrivacyPolicyPage />} />
              <Route path="/terms" element={<TermsPage />} />
              <Route path="*" element={<NotFoundPage />} />
            </Routes>
          </Layout>
        </HashRouter>
      </StoreProvider>
    </LanguageProvider>
  );
}

export default App;
