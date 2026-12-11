import { MotionConfig } from 'framer-motion';
import { lazy, Suspense } from 'react';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { AdminLayout } from './views/layouts/AdminLayout';
import { PublicLayout } from './views/layouts/PublicLayout';
import { Toaster } from './views/components/Toaster';
import LandingPage from './views/public/LandingPage';

const LoginPage = lazy(() => import('./views/admin/LoginPage'));
const InboxPage = lazy(() => import('./views/admin/InboxPage'));
const ContentPage = lazy(() => import('./views/admin/ContentPage'));
const FieldsPage = lazy(() => import('./views/admin/FieldsPage'));
const MediaPage = lazy(() => import('./views/admin/MediaPage'));
const AnimationsPage = lazy(() => import('./views/admin/AnimationsPage'));
const SeoPage = lazy(() => import('./views/admin/SeoPage'));

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <BrowserRouter basename={import.meta.env.BASE_URL.replace(/\/$/, '') || '/'} future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
        <Suspense fallback={<div className="min-h-screen bg-forest" />}>
          <Routes>
            <Route element={<PublicLayout />}>
              <Route path="/" element={<LandingPage />} />
            </Route>
            <Route path="/admin/login" element={<LoginPage />} />
            <Route path="/admin" element={<AdminLayout />}>
              <Route index element={<InboxPage />} />
              <Route path="contenido" element={<ContentPage />} />
              <Route path="campos" element={<FieldsPage />} />
              <Route path="imagenes" element={<MediaPage />} />
              <Route path="animaciones" element={<AnimationsPage />} />
              <Route path="seo" element={<SeoPage />} />
            </Route>
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </Suspense>
        <Toaster />
      </BrowserRouter>
    </MotionConfig>
  );
}
