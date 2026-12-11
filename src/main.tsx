import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { HelmetProvider } from 'react-helmet-async';
import App from './App';
import './index.css';
import { StorageService } from './models/storage/StorageService';

const root = createRoot(document.getElementById('root')!);

// Los datos locales se cargan antes de pintar para que las vistas lean de forma síncrona.
StorageService.init().then(
  () =>
    root.render(
      <StrictMode>
        <HelmetProvider>
          <App />
        </HelmetProvider>
      </StrictMode>,
    ),
  (error) => {
    console.error(error);
    root.render(
      <p className="p-10 text-center">
        No se pudo acceder al almacenamiento del navegador. Habilítalo (o sal del modo restringido) y recarga la página.
      </p>,
    );
  },
);
