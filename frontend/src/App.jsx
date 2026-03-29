import React from 'react';
import { BrowserRouter as Router } from 'react-router-dom';
import AppRoutes from './routes/AppRoutes';
import { AuthProvider } from './context/AuthContext';

function App() {
  return (
    <Router>
      <AuthProvider>
        <div className="min-h-screen bg-background text-text flex flex-col font-sans selection:bg-primary/30">
          <AppRoutes />
        </div>
      </AuthProvider>
    </Router>
  );
}

export default App;
