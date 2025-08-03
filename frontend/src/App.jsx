import React, { useState } from 'react';
import Header from './components/Header';
import Footer from './components/Footer';
import './App.scss';

function App() {
  const [user, setUser] = useState(null);

  const handleLoginSuccess = (userData) => {
    setUser(userData);
  };
  const handleLogout = () => {
    setUser(null);
  };
  return (
    <div className="app-container">
      <Header user={user} onLoginSuccess={handleLoginSuccess} onLogout={handleLogout} />
      <main className="main-content">
        {/* Your page content will go here */}
        <h1>Welcome to My Blog</h1>
      </main>
      <Footer />
    </div>
  );
}

export default App;
