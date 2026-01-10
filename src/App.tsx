import { Routes, Route } from 'react-router-dom';
import { Layout } from './components/Layout';
import { GeneratorForm } from './features/generator/GeneratorForm';
import { LoginForm, RegisterForm } from './features/auth/AuthForms';
import { PricingPage, HistoryPage, ProfileSettings } from './pages';
import './index.css';

function App() {
  return (
    <Layout>
      <Routes>
        <Route path="/" element={
          <div className="container">
            <GeneratorForm />
          </div>
        } />
        <Route path="/login" element={<LoginForm />} />
        <Route path="/register" element={<RegisterForm />} />
        <Route path="/pricing" element={<PricingPage />} />
        <Route path="/history" element={<HistoryPage />} />
        <Route path="/settings" element={<ProfileSettings />} />
      </Routes>
    </Layout>
  );
}

export default App;
