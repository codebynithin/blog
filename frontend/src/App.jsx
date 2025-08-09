import React, { useState, useEffect } from 'react';
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
} from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import Dashboard from './components/Dashboard';
import BlogDetail from './components/BlogDetail';

function App() {
  const [user, setUser] = useState(null);
  const handleLoginSuccess = (userData) => {
    setUser(userData);
  };
  const handleLogout = () => {
    localStorage.removeItem('user');
    setUser(null);
  };

  useEffect(() => {
    const storedUser = localStorage.getItem('user');

    if (storedUser) {
      try {
        const userData = JSON.parse(storedUser);
        const currentTime = new Date().getTime();
        const userTime = new Date(userData.updatedAt).getTime();
        const ttl = userData.ttl || 1800000;

        if (currentTime - userTime < ttl) {
          setUser(userData);
        } else {
          localStorage.removeItem('user');
        }
      } catch (error) {
        console.error('Error parsing user data from localStorage:', error);
        localStorage.removeItem('user');
      }
    }
  }, []);

  return (
    <Router>
      <div className="flex flex-col min-h-screen">
        <Header
          user={user}
          onLoginSuccess={handleLoginSuccess}
          onLogout={handleLogout}
        />
        <main className="flex-1">
          <Routes>
            <Route
              path="/"
              element={
                <Dashboard
                  user={user}
                  onBlogCreateSuccess={handleLoginSuccess}
                  onBlogUpdateSuccess={handleLoginSuccess}
                />
              }
            />
            <Route
              path="/blog/:slug/:id"
              element={<BlogDetail user={user} />}
            />
            <Route path="*" element={<Navigate to="/" />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}

export default App;
