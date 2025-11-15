import React from 'react'
import { Routes, Route } from 'react-router-dom'
import Layout from './layout/Layout'
import Dashboard from './pages/Dashboard'
import Disasters from './pages/Disaster'
import Resources from './pages/Resources'
import Volunteers from './pages/Volunteers'
import Alerts from './pages/Alerts'
import MissingPerson from './pages/MissingPerson'

const App = () => {
  return (
    <Routes>
      {/* Layout as the parent wrapper */}
      <Route path="/" element={<Layout />}>
        {/* Nested pages rendered inside <Outlet /> */}
        <Route index element={<Dashboard />} />
        <Route path="missing-persons" element={<MissingPerson />} />
        <Route path="disasters" element={<Disasters />} />
        <Route path="resources" element={<Resources />} />
        <Route path="volunteers" element={<Volunteers />} />
        <Route path="alerts" element={<Alerts />} />
      </Route>
    </Routes>
  )
}

export default App
