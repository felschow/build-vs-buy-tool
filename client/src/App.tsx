import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AssessmentProvider } from './contexts/AssessmentContext';
import { Header, Navigation, Footer } from './components/layout';
import Dashboard from './pages/Dashboard';
import AssessmentFormPage from './pages/AssessmentFormPage';
import AssessmentDetail from './pages/AssessmentDetail';
import AnalyticsPage from './pages/AnalyticsPage';
import SamplesPage from './pages/SamplesPage';

function App() {
  return (
    <AssessmentProvider>
      <Router>
        <div className="min-h-screen flex flex-col bg-gray-50">
          <Header />
          <Navigation />

          <main className="flex-grow container mx-auto px-4 py-8">
            <Routes>
              <Route path="/" element={<Dashboard />} />
              <Route path="/assessment/new" element={<AssessmentFormPage />} />
              <Route path="/assessment/edit/:id" element={<AssessmentFormPage />} />
              <Route path="/assessment/:id" element={<AssessmentDetail />} />
              <Route path="/analytics" element={<AnalyticsPage />} />
              <Route path="/samples" element={<SamplesPage />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </main>

          <Footer />
        </div>
      </Router>
    </AssessmentProvider>
  );
}

// 404 Not Found component
function NotFound() {
  return (
    <div className="flex flex-col items-center justify-center py-16">
      <h1 className="text-4xl font-bold text-gray-800 mb-4">404</h1>
      <p className="text-xl text-gray-600 mb-8">Page not found</p>
      <a
        href="/"
        className="px-6 py-3 bg-provectus-blue text-white rounded-lg hover:bg-provectus-navy transition-colors"
      >
        Back to Dashboard
      </a>
    </div>
  );
}

export default App;
