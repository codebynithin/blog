import React from 'react';
import Header from './components/Header/Header';
import Footer from './components/Footer/Footer';
import './App.scss';

function App() {
  return (
    <div className="app-container">
      <Header />
      <main className="main-content">
        {/* Your page content will go here */}
        <h1>Welcome to My Blog</h1>
      </main>
      <Footer />
    </div>
  );
}

export default App;
