import { useState } from 'react';
import AboutSection from './components/AboutSection';
import CaseStudyModal from './components/CaseStudyModal';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';
import HeroSection from './components/HeroSection';
import IntroStrip from './components/IntroStrip';
import Navbar from './components/Navbar';
import Reveal from './components/Reveal';
import ResumeModal from './components/ResumeModal';
import ToolkitSection from './components/ToolkitSection';
import WorkSection from './components/WorkSection';

export default function App() {
  const [selectedProject, setSelectedProject] = useState(null);
  const [resumeOpen, setResumeOpen] = useState(false);

  return (
    <div className="min-h-screen bg-[var(--background)] text-[var(--foreground)]">
      <Navbar onOpenResume={() => setResumeOpen(true)} />

      <main>
        <HeroSection />
        <IntroStrip />
        <WorkSection onSelectProject={setSelectedProject} />
        <Reveal><AboutSection /></Reveal>
        <Reveal><ToolkitSection /></Reveal>
        <Reveal><ContactSection /></Reveal>
      </main>

      <Footer />

      <CaseStudyModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />

      <ResumeModal
        isOpen={resumeOpen}
        onClose={() => setResumeOpen(false)}
      />
    </div>
  );
}
