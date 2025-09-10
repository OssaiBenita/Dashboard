import React from 'react'
import AppRouter from './routes/Router'
import Layout from './components/Layout'
import Home from './pages/Home'
import { HashRouter, Route, Routes } from 'react-router-dom'

const App = () => {
  return (
    <HashRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
        </Route>
      </Routes>
    </HashRouter>
  )
}

export default App
