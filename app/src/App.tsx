import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './contexts/AuthContext';
import Header from './sections/Header';
import Hero from './sections/Hero';
import QuickActions from './sections/QuickActions';
import DigitalBanking from './sections/DigitalBanking';
import CardsShowcase from './sections/CardsShowcase';
import FinancialCalculator from './sections/Calculator';
import Services from './sections/Services';
import Stats from './sections/Stats';
import Footer from './sections/Footer';

// Job Portal Pages
import Jobs from './pages/Jobs';
import JobDetails from './pages/JobDetails';
import ApplyJob from './pages/ApplyJob';
import Login from './pages/Login';
import Register from './pages/Register';
import MyApplications from './pages/MyApplications';

// Admin Pages
import AdminDashboard from './pages/admin/AdminDashboard';
import AdminJobs from './pages/admin/AdminJobs';
import PostJob from './pages/admin/PostJob';
import AdminApplications from './pages/admin/AdminApplications';

// Home Page Component
function HomePage() {
  return (
    <>
      <Hero />
      <QuickActions />
      <DigitalBanking />
      <CardsShowcase />
      <FinancialCalculator />
      <Services />
      <Stats />
    </>
  );
}

function App() {
  return (
    <AuthProvider>
      <Router>
        <div className="min-h-screen bg-white overflow-x-hidden">
          <Header />
          <main>
            <Routes>
              {/* Public Routes */}
              <Route path="/" element={<HomePage />} />
              <Route path="/jobs" element={<Jobs />} />
              <Route path="/jobs/:id" element={<JobDetails />} />
              
              {/* Auth Routes */}
              <Route path="/login" element={<Login />} />
              <Route path="/register" element={<Register />} />
              
              {/* Protected User Routes */}
              <Route path="/jobs/:id/apply" element={<ApplyJob />} />
              <Route path="/my-applications" element={<MyApplications />} />
              
              {/* Admin Routes */}
              <Route path="/admin" element={<AdminDashboard />} />
              <Route path="/admin/jobs" element={<AdminJobs />} />
              <Route path="/admin/jobs/new" element={<PostJob />} />
              <Route path="/admin/applications" element={<AdminApplications />} />
            </Routes>
          </main>
          <Footer />
        </div>
      </Router>
    </AuthProvider>
  );
}

export default App;
