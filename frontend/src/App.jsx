import React from 'react';
import {BrowserRouter as Router, Routes, Route} from 'react-router-dom';
import {AuthProvider} from './context/AuthContext';
import {ToastContainer} from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

import Layout from './components/layout/Layout';
import ProtectedRoute from './utils/ProtectedRoute';

// Public Pages
import Home from './pages/public/Home';
import Services from './pages/public/Services';
import ServiceDetail from './pages/public/ServiceDetail';
import Providers from './pages/public/Providers';
import ProviderDetail from './pages/public/ProviderDetail';

// Auth Pages
import Login from './pages/auth/Login';
import Register from './pages/auth/Register';
import Profile from './pages/auth/Profile';

// Dashboard Pages
import Dashboard from './pages/dashboard/Dashboard';

function App() {
    return (
        <AuthProvider>
            <Router>
                <Layout>
                    <Routes>
                        {/* Public Routes */}
                        <Route path="/" element={<Home/>}/>
                        <Route path="/servicios" element={<Services/>}/>
                        <Route path="/servicios/:slug" element={<ServiceDetail/>}/>
                        <Route path="/prestadores" element={<Providers/>}/>
                        <Route path="/prestadores/:slug" element={<ProviderDetail/>}/>

                        {/* Auth Routes */}
                        <Route path="/login" element={<Login/>}/>
                        <Route path="/register" element={<Register/>}/>

                        {/* Protected Routes - Profile */}
                        <Route
                            path="/perfil"
                            element={
                                <ProtectedRoute>
                                    <Profile/>
                                </ProtectedRoute>
                            }
                        />

                        {/* Protected Routes - Dashboard */}
                        <Route
                            path="/dashboard"
                            element={
                                <ProtectedRoute requiredUserType="prestador">
                                    <Dashboard/>
                                </ProtectedRoute>
                            }
                        />

                        {/* 404 */}
                        <Route
                            path="*"
                            element={
                                <div className="min-h-screen flex items-center justify-center">
                                    <div className="text-center">
                                        <h1 className="text-6xl font-bold text-gray-800 mb-4">404</h1>
                                        <p className="text-gray-600 mb-4">Página no encontrada</p>
                                        <a href="/" className="text-primary-600 hover:underline">
                                            Volver al inicio
                                        </a>
                                    </div>
                                </div>
                            }
                        />
                    </Routes>
                </Layout>

                {/* Toast Notifications */}
                <ToastContainer
                    position="top-right"
                    autoClose={3000}
                    hideProgressBar={false}
                    newestOnTop={false}
                    closeOnClick
                    rtl={false}
                    pauseOnFocusLoss
                    draggable
                    pauseOnHover
                    theme="light"
                />
            </Router>
        </AuthProvider>
    );
}

export default App;