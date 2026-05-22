/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import Navbar from './components/Navbar';
import Hero from './components/Hero';
import WhoWeAre from './components/WhoWeAre';
import Philosophy from './components/Philosophy';
import ServicesGrid from './components/ServicesGrid';
import Team from './components/Team';
import Contact from './components/Contact';
import Footer from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-50 font-sans selection:bg-red-500/30 selection:text-white pb-0">
      <Navbar />
      <main>
        <Hero />
        <WhoWeAre />
        <Philosophy />
        <ServicesGrid />
        <Team />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
