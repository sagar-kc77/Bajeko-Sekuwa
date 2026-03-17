/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import Navbar from './components/Navbar';
import Hero from './components/Hero';
import FeaturedMenu from './components/FeaturedMenu';
import USP from './components/USP';
import BranchLocator from './components/BranchLocator';
import Testimonials from './components/Testimonials';
import About from './components/About';
import Gallery from './components/Gallery';
import CTA from './components/CTA';
import Footer from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen bg-zinc-50 font-sans">
      <Navbar />
      <main>
        <Hero />
        <FeaturedMenu />
        <USP />
        <BranchLocator />
        <CTA />
        <Testimonials />
        <About />
        <Gallery />
      </main>
      <Footer />
    </div>
  );
}
