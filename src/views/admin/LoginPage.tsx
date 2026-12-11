import { motion } from 'framer-motion';
import { KeyRound, LogIn, Wand2 } from 'lucide-react';
import { useState, type FormEvent } from 'react';
import { Link, Navigate, useNavigate } from 'react-router-dom';
import { useAnimationController } from '../../controllers/useAnimationController';
import { DEMO_CREDENTIALS, useAuthController } from '../../controllers/useAuthController';
import { useCMSController } from '../../controllers/useCMSController';
import { PHOTOS } from '../../models/seed/seedData';
import { ChristmasCanvas } from '../components/ChristmasCanvas';
import { Logo } from '../components/Logo';
import { SmartImage } from '../components/SmartImage';

export default function LoginPage() {
  const { content } = useCMSController();
  const { settings } = useAnimationController();
  const { isAuthenticated, login } = useAuthController();
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  if (isAuthenticated) return <Navigate to="/admin" replace />;

  const enter = (user: string, pass: string) => {
    if (login(user, pass)) navigate('/admin', { replace: true });
    else setError('Credenciales incorrectas. Usa el botón de autocompletar.');
  };
  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    enter(email, password);
  };

  return (
    <div className="grid min-h-screen bg-forest lg:grid-cols-2">
      <div className="relative hidden overflow-hidden lg:block">
        <SmartImage src={PHOTOS.litBranches} alt="" className="absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-forest via-forest/30" />
        <p className="absolute bottom-12 left-12 max-w-md font-display text-4xl">El estudio detrás de cada noche iluminada.</p>
      </div>
      <div className="flex items-center justify-center p-6">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="w-full max-w-sm">
          <Logo name={content.brand.name} tagline={content.brand.tagline} />
          <h1 className="mt-10 font-display text-4xl">Acceso al estudio</h1>
          <p className="mt-2 text-sm text-ivory/55">Autenticación simulada para la demostración.</p>
          <form onSubmit={onSubmit} className="mt-8 space-y-4">
            <div>
              <label htmlFor="email" className="label">Usuario</label>
              <input id="email" type="email" autoComplete="username" className="input" value={email} onChange={(e) => setEmail(e.target.value)} />
            </div>
            <div>
              <label htmlFor="password" className="label">Contraseña</label>
              <input id="password" type="password" autoComplete="current-password" className="input" value={password} onChange={(e) => setPassword(e.target.value)} />
            </div>
            {error && <p role="alert" className="text-sm text-crimson-light">{error}</p>}
            <button type="submit" className="btn-gold w-full"><LogIn className="h-4 w-4" /> Ingresar</button>
            <button type="button" className="btn-ghost w-full" onClick={() => { setEmail(DEMO_CREDENTIALS.email); setPassword(DEMO_CREDENTIALS.password); setError(''); }}>
              <Wand2 className="h-4 w-4" /> Autocompletar credenciales Demo
            </button>
            <button type="button" className="flex w-full items-center justify-center gap-2 py-1 text-xs text-champagne hover:underline" onClick={() => enter(DEMO_CREDENTIALS.email, DEMO_CREDENTIALS.password)}>
              <KeyRound className="h-3.5 w-3.5" /> Acceso directo a la demo
            </button>
          </form>
          <Link to="/" className="mt-8 block text-center text-xs text-ivory/40 hover:text-champagne">← Volver al sitio público</Link>
        </motion.div>
      </div>
      <ChristmasCanvas settings={settings} />
    </div>
  );
}
