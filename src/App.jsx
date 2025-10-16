import React from 'react'
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import ThrillophiliaWebsite from "./test"
import ThrillophiliaTourDetail from "./view"
import Dashboard from './admin/dashboard';
import PackageView from './packageview';

const App = () => {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<ThrillophiliaWebsite />} />
          <Route path="/view" element={<ThrillophiliaTourDetail />} />
          <Route path="/admin/dashboard" element={<Dashboard />} />
          <Route path="/package/:id" element={<PackageView />} />
      </Routes>
    </Router>
  )
}

export default App
