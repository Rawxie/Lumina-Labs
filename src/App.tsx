import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import Layout from './components/Layout';
import Home from './pages/Home';
import Login from './pages/Login';
import CourseView from './pages/CourseView';
import LiveLab from './pages/LiveLab';
import Certificate from './pages/Certificate';
import Dashboard from './pages/Dashboard';

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Layout />}>
            <Route index element={<Home />} />
            <Route path="login" element={<Login />} />
            <Route path="dashboard" element={<Dashboard />} />
            <Route path="course/:courseId" element={<CourseView />} />
            <Route path="course/:courseId/lab" element={<LiveLab />} />
            <Route path="certificate/:courseId" element={<Certificate />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}
