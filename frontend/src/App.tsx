import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Layout from './components/Layout'
import HomePage from './pages/HomePage'
import LoginPage from './pages/LoginPage'
import RegisterPage from './pages/RegisterPage'
import { AuthProvider } from './auth/AuthContext'
import ProtectedRoute from './auth/ProtectedRoute'
import ProfilePage from './pages/ProfilePage'
import RequestPage from './pages/RequestPage'
import CreateRequestPage from './pages/CreateRequestPage'
import MyRequestsPage from './pages/MyRequestsPage'


function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          <Route element={<Layout />}>
            <Route path="/" element={<HomePage />} />
            <Route path="/login" element={<LoginPage />} />
            <Route path="/register" element={<RegisterPage />} />

            <Route element={<ProtectedRoute />}>
              <Route path="/profile" element={<ProfilePage />} />
              <Route path="/requests/new" element={<CreateRequestPage />} />
              <Route path="/requests/me" element={<MyRequestsPage />} />
            </Route>
            <Route path="/requests/:id" element={<RequestPage />} />
            
          </Route>
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  )
}

export default App
