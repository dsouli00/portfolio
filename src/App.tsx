import { ThemeProvider } from '@/theme';
import MouseSpotlight from '@/components/MouseSpotlight';
import ThemeToggle from '@/components/ThemeToggle';
import MobileNav from '@/components/MobileNav';
import Sidebar from '@/components/Sidebar';
import About from '@/components/sections/About';
import Skills from '@/components/sections/Skills';
import Projects from '@/components/sections/Projects';
import Experience from '@/components/sections/Experience';
import Contact from '@/components/sections/Contact';

function App() {
  return (
    <ThemeProvider>
      <div className="relative min-h-screen bg-base">
        <MouseSpotlight />
        <ThemeToggle />
        <MobileNav />

        <div className="mx-auto max-w-[1220px] px-6 sm:px-8 lg:px-12 xl:px-16">
          <div className="lg:grid lg:min-h-screen lg:grid-cols-[340px_minmax(0,1fr)] lg:gap-16 xl:grid-cols-[360px_minmax(0,1fr)] xl:gap-20">
            <Sidebar />
            <main className="mx-auto w-full max-w-[720px] pt-4 lg:pt-16 pb-24">
              <About />
              <Skills />
              <Projects />
              <Experience />
              <Contact />
            </main>
          </div>
        </div>
      </div>
    </ThemeProvider>
  );
}

export default App;
