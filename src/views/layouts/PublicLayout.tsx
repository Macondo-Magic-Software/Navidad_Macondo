import { Outlet } from 'react-router-dom';
import { useAnimationController } from '../../controllers/useAnimationController';
import { ChristmasCanvas } from '../components/ChristmasCanvas';
import { Footer } from '../public/Footer';
import { Header } from '../public/Header';

export function PublicLayout() {
  const { settings } = useAnimationController();
  return (
    <>
      <Header />
      <main>
        <Outlet />
      </main>
      <Footer />
      <ChristmasCanvas settings={settings} />
    </>
  );
}
