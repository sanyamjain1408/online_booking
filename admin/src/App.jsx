import './App.css'
import AdminPanel from './AdminPanel'
import AdminHeader from './AdminHeader'
import AdminHistory from './AdminHistory'
import { BrowserRouter, Routes, Route } from 'react-router-dom'

function App() {
  return (
    <BrowserRouter>
      <AdminHeader />   {/* Header is inside Router */}
      <Routes>
        <Route path="/" element={<AdminPanel />} />
        <Route path="/adminhistory" element={<AdminHistory />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
