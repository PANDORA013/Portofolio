import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import HomePage from './HomePage';
import RepositoriesPage from './RepositoriesPage';
import IdentityPage from './IdentityPage';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/repositories" element={<RepositoriesPage />} />
        <Route path="/identity" element={<IdentityPage />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;