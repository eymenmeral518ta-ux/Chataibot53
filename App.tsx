
import React from 'react';
import ChatPanel from './components/ChatPanel';
import Particles from './components/Particles';
import Login from './components/Login';
import { AuthProvider, useAuth } from './contexts/AuthContext';

const AppContent: React.FC = () => {
  const { currentUser } = useAuth();
  return (
    <main className="relative w-full h-screen min-h-[600px] overflow-hidden bg-gradient-to-br from-base-start via-slate-900 to-base-end text-white flex flex-col items-center justify-center p-4">
      <Particles />
      <div className="absolute top-0 left-0 w-full h-full bg-black/20 z-0"></div>
      {currentUser ? <ChatPanel /> : <Login />}
    </main>
  );
};

const App: React.FC = () => {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  );
};

export default App;