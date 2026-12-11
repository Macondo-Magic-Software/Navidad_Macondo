import { ExternalLink, FileText, Images, Inbox, ListPlus, LogOut, Search, Sparkles } from 'lucide-react';
import { Suspense, useEffect } from 'react';
import { Helmet } from 'react-helmet-async';
import { Navigate, NavLink, Outlet } from 'react-router-dom';
import { useAuthController } from '../../controllers/useAuthController';
import { useBookingController } from '../../controllers/useBookingController';
import { useCMSController } from '../../controllers/useCMSController';
import { Logo } from '../components/Logo';

const LINKS = [
  { to: '/admin', icon: Inbox, label: 'Buzón', end: true },
  { to: '/admin/contenido', icon: FileText, label: 'Contenido' },
  { to: '/admin/campos', icon: ListPlus, label: 'Campos' },
  { to: '/admin/imagenes', icon: Images, label: 'Imágenes' },
  { to: '/admin/animaciones', icon: Sparkles, label: 'Animaciones' },
  { to: '/admin/seo', icon: Search, label: 'SEO' },
];

export function AdminLayout() {
  const { isAuthenticated, logout } = useAuthController();
  const { content } = useCMSController();
  const { unread } = useBookingController();

  // Evita que soltar un archivo fuera de la zona de carga abandone el panel.
  useEffect(() => {
    const prevent = (e: DragEvent) => e.preventDefault();
    window.addEventListener('dragover', prevent);
    window.addEventListener('drop', prevent);
    return () => {
      window.removeEventListener('dragover', prevent);
      window.removeEventListener('drop', prevent);
    };
  }, []);

  if (!isAuthenticated) return <Navigate to="/admin/login" replace />;

  return (
    <div className="min-h-screen bg-forest lg:flex">
      <Helmet>
        <title>{`Panel | ${content.brand.name}`}</title>
        <meta name="robots" content="noindex, nofollow" />
      </Helmet>
      <aside className="z-20 border-b border-champagne/15 bg-obsidian lg:sticky lg:top-0 lg:flex lg:h-screen lg:w-64 lg:shrink-0 lg:flex-col lg:border-b-0 lg:border-r">
        <div className="p-5"><Logo name={content.brand.name} tagline="Panel de control" /></div>
        <nav className="scrollbar-none flex gap-1 overflow-x-auto px-3 pb-3 lg:flex-1 lg:flex-col" aria-label="Administración">
          {LINKS.map(({ to, icon: Icon, label, end }) => (
            <NavLink key={to} to={to} end={end} className={({ isActive }) => `flex shrink-0 items-center gap-3 rounded-lg px-4 py-2.5 text-sm transition ${isActive ? 'bg-champagne/15 text-champagne' : 'text-ivory/65 hover:bg-ivory/5'}`}>
              <Icon className="h-4 w-4" /> {label}
              {to === '/admin' && unread > 0 && <span className="ml-auto rounded-full bg-crimson px-2 py-0.5 text-[10px] text-ivory">{unread}</span>}
            </NavLink>
          ))}
        </nav>
        <div className="flex gap-2 border-t border-champagne/10 p-3 lg:flex-col">
          <a href={import.meta.env.BASE_URL} target="_blank" rel="noreferrer" className="btn-ghost btn-sm"><ExternalLink className="h-3.5 w-3.5" /> Ver sitio</a>
          <button type="button" className="btn-danger" onClick={logout}><LogOut className="h-3.5 w-3.5" /> Cerrar sesión</button>
        </div>
      </aside>
      <main className="min-w-0 flex-1 p-5 sm:p-8">
        <Suspense fallback={<p className="text-sm text-ivory/50">Cargando…</p>}>
          <Outlet />
        </Suspense>
      </main>
    </div>
  );
}
