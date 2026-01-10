import { Routes, Route, Navigate } from 'react-router-dom';
import { Layout } from './components/Layout';
import { GeneratorForm } from './features/generator/GeneratorForm';
import { LoginForm, RegisterForm } from './features/auth/AuthForms';
import { PricingPage, HistoryPage, ProfileSettings, PaymentSuccess, PaymentCancel, TermsPage, PrivacyPage } from './pages';
import { LanguageProvider } from './contexts/LanguageContext';
import './index.css';

function App() {
  return (
    <LanguageProvider>
      <Layout>
        <Routes>
          <Route path="/login" element={<LoginForm />} />
          <Route path="/register" element={<RegisterForm />} />
          <Route path="/" element={<GeneratorForm />} />
          <Route path="/pricing" element={<PricingPage />} />
          <Route path="/history" element={<HistoryPage />} />
          <Route path="/settings" element={<ProfileSettings />} />
          <Route path="/payment-success" element={<PaymentSuccess />} />
          <Route path="/payment-cancel" element={<PaymentCancel />} />
          <Route path="/terms" element={<TermsPage />} />
          <Route path="/privacy" element={<PrivacyPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Layout>
    </LanguageProvider>
  );
}

export default App;
