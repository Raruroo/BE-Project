import React, { useEffect } from 'react';
import { BrowserRouter, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { AnimatePresence, motion } from 'framer-motion';
import Navbar from './components/Navbar';
import Login from './pages/Login';
import Register from './pages/Register';
import Home from './pages/Home';
import Sell from './pages/Sell';
import Profile from './pages/Profile';
import ProductDetail from './pages/ProductDetail';
import { useAuthStore } from './context/authStore';
import { userService } from './services';
import './styles/index.css';

const transitionVariants = {
  initial: { opacity: 0, y: 18, filter: 'blur(3px)' },
  in: { opacity: 1, y: 0, filter: 'blur(0px)' },
  out: { opacity: 0, y: -18, filter: 'blur(2px)' },
};

function PageTransition({ children }) {
  return (
    <motion.div
      initial="initial"
      animate="in"
      exit="out"
      variants={transitionVariants}
      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
      className="page-shell"
    >
      {children}
    </motion.div>
  );
}

function AppRoutes({ isLoggedIn }) {
  const location = useLocation();

  const ProtectedRoute = ({ children }) => {
    return isLoggedIn ? children : <Navigate to="/login" />;
  };

  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route path="/" element={<PageTransition>{isLoggedIn ? <Home /> : <Navigate to="/login" />}</PageTransition>} />
        <Route path="/login" element={<PageTransition><Login /></PageTransition>} />
        <Route path="/register" element={<PageTransition><Register /></PageTransition>} />
        <Route
          path="/sell"
          element={
            <PageTransition>
              <ProtectedRoute>
                <Sell />
              </ProtectedRoute>
            </PageTransition>
          }
        />
        <Route
          path="/profile"
          element={
            <PageTransition>
              <ProtectedRoute>
                <Profile />
              </ProtectedRoute>
            </PageTransition>
          }
        />
        <Route path="/product/:id" element={<PageTransition><ProductDetail /></PageTransition>} />
        <Route path="*" element={<Navigate to={isLoggedIn ? '/' : '/login'} />} />
      </Routes>
    </AnimatePresence>
  );
}

export default function App() {
  const { isLoggedIn, setUser } = useAuthStore();

  useEffect(() => {
    if (isLoggedIn) {
      loadUserProfile();
    }
  }, [isLoggedIn]);

  const loadUserProfile = async () => {
    try {
      const response = await userService.getProfile();
      setUser(response.data);
    } catch (error) {
      console.error('Failed to load user profile:', error);
    }
  };

  return (
    <BrowserRouter>
      <Navbar />
      <AppRoutes isLoggedIn={isLoggedIn} />
      <Toaster position="top-right" />
    </BrowserRouter>
  );
}
