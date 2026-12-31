import { AppProvider, useApp } from './context/AppContext';
import { Backdrop } from './components/Backdrop';
import { Cursor } from './components/Cursor';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Stack } from './components/Stack';
import { Projects } from './components/Projects';
import { ProjectDetail } from './components/ProjectDetail';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';

function SkipLink() {
  const { t } = useApp();
  return (
    <a href="#main" className="skip-link">
      {t.nav.skip}
    </a>
  );
}

export default function App() {
  return (
    <AppProvider>
      <SkipLink />
      <Backdrop />
      <Cursor />
      <Navbar />
      <main id="main">
        <Hero />
        <About />
        <Stack />
        <Projects />
        <Contact />
      </main>
      <ProjectDetail />
      <Footer />
    </AppProvider>
  );
}
