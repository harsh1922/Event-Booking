import React, { useState } from 'react';
import { Routes, Route, Navigate } from "react-router-dom"; // Import Navigate
import './App.css';
import AuthPage from './pages/Auth';
import EventPage from './pages/Event';
import BookingPage from './pages/Booking';

import MainNavigation from './components/navigation/Mainnavigation';

import AuthContext from './context/auth-context';

function App() {
  // Define state, login, and logout using useState hook
  const [state, setState] = useState({
    token: null,
    userId: null
  });

  const login = (token, userId, tokenExpiration) => {
    setState({ token: token, userId: userId });
  };

  const logout = () => {
    setState({ token: null, userId: null });
  };

  return (
    <AuthContext.Provider
      value={{
        token: state.token,
        userId: state.userId,
        login: login,
        logout: logout
      }}
    >
      <MainNavigation />
      <main className="main-content">
        <Routes>
          {!state.token && <Route path='/' element={<Navigate to='/auth' exact/>} />} 
          {!state.token && <Route path='/booking' element={<Navigate to='/auth' exact/>} />}
          {state.token && <Route path='/' element={<Navigate to='/event' exact />} />} 
          {state.token && <Route path='/auth' element={<Navigate to='/event' exact />} />} 
          {!state.token && <Route path='/auth' element={<AuthPage />} />} 
          <Route path='/event' element={<EventPage />} /> 
          {state.token && <Route path='/booking' element={<BookingPage />} />} 
        </Routes>
      </main>
    </AuthContext.Provider>
  );
}

export default App;
