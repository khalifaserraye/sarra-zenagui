import { Hero } from '@/components/sections/Hero';
import { About } from '@/components/sections/About';
import { Experience } from '@/components/sections/Experience';
import { Expertise } from '@/components/sections/Expertise';
import { Academic } from '@/components/sections/Academic';
import { ToolsLanguages } from '@/components/sections/ToolsLanguages';
import { Qualities } from '@/components/sections/Qualities';
import { Contact } from '@/components/sections/Contact';

export default function Home() {
  return (
    <>
      <Hero />
      <About />
      <Experience />
      <Expertise />
      <Academic />
      <ToolsLanguages />
      <Qualities />
      <Contact />
    </>
  );
}
