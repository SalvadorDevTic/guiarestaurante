import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './pages/Home';
import Step1 from './pages/Step1';
import Step2 from './pages/Step2';
import Step3 from './pages/Step3';
import Step4 from './pages/Step4';
import Step5 from './pages/Step5';
import Glossary from './pages/Glossary';
import Resources from './pages/Resources';

function App() {
  return (
    <Layout>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/paso-1" element={<Step1 />} />
        <Route path="/paso-2" element={<Step2 />} />
        <Route path="/paso-3" element={<Step3 />} />
        <Route path="/paso-4" element={<Step4 />} />
        <Route path="/paso-5" element={<Step5 />} />
        <Route path="/glosario" element={<Glossary />} />
        <Route path="/recursos" element={<Resources />} />
      </Routes>
    </Layout>
  );
}

export default App;
