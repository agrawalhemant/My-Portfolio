import dynamic from 'next/dynamic';
import Header   from '@/components/Header';
import Hero     from '@/components/Hero';

const Projects  = dynamic(() => import('@/components/Projects'));
const Experience = dynamic(() => import('@/components/Experience'));
const Skills    = dynamic(() => import('@/components/Skills'));
const Contact   = dynamic(() => import('@/components/Contact'));
const Footer    = dynamic(() => import('@/components/Footer'));

export default function Home() {
  return (
    <>
      <Header />
      <main id="main-content">
        <Hero />
        <Projects />
        <Experience />
        <Skills />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
