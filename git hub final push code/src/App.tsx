import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Navigation } from './components/Navigation';
import { HomePage } from './components/HomePage';
import { LifecycleTracker } from './components/LifecycleTracker';
import { RealtimeMonitoring } from './components/RealtimeMonitoring';
import { RiskPrediction } from './components/RiskPrediction';
import { Analytics } from './components/Analytics';
import { ProfilePage } from './components/ProfilePage';
import { LoginPage } from './components/LoginPage';
import { SignUpPage } from './components/SignUpPage';
import { AnimatedBackground } from './components/AnimatedBackground';
import { ApiKeysManager } from './components/ApiKeysManager';

export default function App() {
  const [activeTab, setActiveTab] = useState('home');
  const [showProfile, setShowProfile] = useState(false);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [showSignUp, setShowSignUp] = useState(false);
  const [user, setUser] = useState<{ 
    email: string;
    name?: string;
    company?: string;
    phone?: string;
  } | null>(null);

  const handleLogin = (email: string, password: string) => {
    // Check localStorage for registered users
    const users = JSON.parse(localStorage.getItem('gpis_users') || '[]');
    const foundUser = users.find((u: any) => u.email === email && u.password === password);
    
    // Also check demo account
    if (email === 'admin@gpis.in' && password === 'admin123') {
      setUser({ 
        email,
        name: 'Rajesh Kumar',
        company: 'GPIS India Pvt. Ltd.',
        phone: '+91 98765 43210'
      });
      setIsAuthenticated(true);
    } else if (foundUser) {
      setUser({
        email: foundUser.email,
        name: foundUser.name,
        company: foundUser.company,
        phone: foundUser.phone,
      });
      setIsAuthenticated(true);
    } else {
      // Invalid credentials - will be handled in LoginPage
    }
  };

  const handleSignUp = (userData: {
    email: string;
    password: string;
    name: string;
    company: string;
    phone: string;
  }) => {
    // Get existing users from localStorage
    const users = JSON.parse(localStorage.getItem('gpis_users') || '[]');
    
    // Check if email already exists
    const existingUser = users.find((u: any) => u.email === userData.email);
    if (existingUser) {
      alert('Email already registered. Please use a different email or sign in.');
      return;
    }
    
    // Add new user
    users.push(userData);
    localStorage.setItem('gpis_users', JSON.stringify(users));
    
    // Auto-login after signup
    setUser({
      email: userData.email,
      name: userData.name,
      company: userData.company,
      phone: userData.phone,
    });
    setIsAuthenticated(true);
    setShowSignUp(false);
  };

  const handleLogout = () => {
    setUser(null);
    setIsAuthenticated(false);
    setActiveTab('home');
    setShowProfile(false);
  };

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-slate-950 relative">
        <AnimatedBackground />
        {showSignUp ? (
          <SignUpPage 
            onSignUp={handleSignUp}
            onBackToLogin={() => setShowSignUp(false)}
          />
        ) : (
          <LoginPage 
            onLogin={handleLogin}
            onSignUpClick={() => setShowSignUp(true)}
          />
        )}
      </div>
    );
  }

  const renderContent = () => {
    if (showProfile) {
      return <ProfilePage onClose={() => setShowProfile(false)} onLogout={handleLogout} user={user} />;
    }

    switch (activeTab) {
      case 'home':
        return <HomePage setActiveTab={setActiveTab} />;
      case 'lifecycle':
        return <LifecycleTracker />;
      case 'monitoring':
        return <RealtimeMonitoring />;
      case 'prediction':
        return <RiskPrediction />;
      case 'analytics':
        return <Analytics />;
      case 'apikeys':
        return <ApiKeysManager />;
      default:
        return <HomePage setActiveTab={setActiveTab} />;
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 relative">
      <AnimatedBackground />
      <Navigation 
        activeTab={activeTab} 
        setActiveTab={(tab) => {
          setActiveTab(tab);
          setShowProfile(false);
        }}
        onProfileClick={() => setShowProfile(!showProfile)}
        user={user}
      />
      <div className="relative z-10 pt-20">
        <AnimatePresence mode="wait">
          <motion.div
            key={showProfile ? 'profile' : activeTab}
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -20, scale: 0.95 }}
            transition={{ duration: 0.3, ease: 'easeOut' }}
          >
            {renderContent()}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}