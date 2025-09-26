import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import FuelDesbloqLoteForm from './pages/FuelDesbloqLoteForm';
import FuelDesbloqLoteLista from './pages/FuelDesbloqLoteLista';
import FuelDesbloqLoteOk from './pages/FuelDesbloqLoteOk';

const App: React.FC = () => {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/fuel-desbloq-lote" replace />} />
      <Route path="/fuel-desbloq-lote" element={<FuelDesbloqLoteForm />} />
      <Route path="/fuel-desbloq-lote/lista" element={<FuelDesbloqLoteLista />} />
      <Route path="/fuel-desbloq-lote/ok" element={<FuelDesbloqLoteOk />} />
      <Route path="*" element={<Navigate to="/fuel-desbloq-lote" replace />} />
    </Routes>
  );
};

export default App;