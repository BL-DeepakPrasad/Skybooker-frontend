import { BrowserRouter as Router, Routes, Route, Navigate, Link } from 'react-router-dom';
import { useContext } from 'react';
import { AuthProvider, AuthContext } from './context/AuthContext';
import FlightSearchPage from './pages/FlightSearchPage';
import LoginPage from './pages/LoginPage';
import SignupPage from './pages/SignupPage';
import OAuth2RedirectHandler from './pages/OAuth2RedirectHandler';
import './App.css';

const Navigation = () => {
  const { isAuthenticated, logout } = useContext(AuthContext);

  return (
    <header className="bg-white shadow-sm border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
        <div className="flex items-center">
          <Link to="/" className="text-blue-600 text-2xl font-bold tracking-tight">SkyBooker</Link>
        </div>
        <nav className="flex space-x-6 items-center">
          <Link to="/search" className="text-gray-500 hover:text-gray-900 font-medium">Flights</Link>
          
          {isAuthenticated ? (
            <button 
              onClick={logout}
              className="text-white bg-red-500 hover:bg-red-600 px-4 py-2 rounded-md font-medium transition-colors"
            >
              Logout
            </button>
          ) : (
            <Link to="/login" className="text-white bg-blue-600 hover:bg-blue-700 px-4 py-2 rounded-md font-medium transition-colors">
              Login
            </Link>
          )}
        </nav>
      </div>
    </header>
  );
};

function App() {
  return (
    <AuthProvider>
      <Router>
        <div className="App font-sans text-gray-900 bg-gray-50 min-h-screen">
          <Navigation />

          <main>
            <Routes>
              <Route path="/" element={<Navigate to="/search" replace />} />
              <Route path="/search" element={<FlightSearchPage />} />
              <Route path="/login" element={<LoginPage />} />
              <Route path="/signup" element={<SignupPage />} />
              <Route path="/oauth2/redirect" element={<OAuth2RedirectHandler />} />
            </Routes>
          </main>
        </div>
      </Router>
    </AuthProvider>
  );
}

export default App;
