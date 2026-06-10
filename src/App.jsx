import React, { useState, useEffect } from 'react';

import './components/AuthUnderConstruction.css';

import Homepage from './components/Homepage';
import AuthUnderConstruction from './components/AuthUnderConstruction';

function App() {
  const [currentRoute, setCurrentRoute] = useState(window.location.hash);

  useEffect(() => {
    const handleHashChange = () => {
      setCurrentRoute(window.location.hash);
      window.scrollTo(0, 0);
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const handleNavigateHome = () => {
    window.location.hash = '';
    setCurrentRoute('');
  };

  const isAuthRoute =
    currentRoute === '#/auth' ||
    currentRoute.startsWith('#/login') ||
    currentRoute.startsWith('#/signup') ||
    currentRoute.startsWith('#/auth');

  if (isAuthRoute) {
    return <AuthUnderConstruction onNavigateHome={handleNavigateHome} />;
  }

  return <Homepage />;
}

export default App;
