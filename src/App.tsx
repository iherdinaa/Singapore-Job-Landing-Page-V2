/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { Features } from './components/Features';
import { JobCategories } from './components/JobCategories';
import { ComparisonSection } from './components/ComparisonSection';
import { Platforms } from './components/Platforms';
import { TimelineAndTips } from './components/TimelineAndTips';
import { LeadFormSection } from './components/LeadFormSection';
import { FAQ } from './components/FAQ';
import { SeoContent } from './components/SeoContent';
import { CTASection } from './components/CTASection';
import { Footer } from './components/Footer';
import { SuccessView } from './components/SuccessView';

export default function App() {
  const [userData, setUserData] = useState<{ name: string; company: string; email: string; phone: string } | null>(null);

  if (userData) {
    return <SuccessView userData={userData} />;
  }

  return (
    <div className="min-h-screen flex flex-col font-sans">
      <Header />
      <main className="flex-grow">
        <Hero />
        <ComparisonSection />
        <Features />
        <TimelineAndTips />
        <JobCategories />
        <Platforms />
        <LeadFormSection onSuccess={setUserData} />
        <SeoContent />
        <FAQ />
        <CTASection />
      </main>
      <Footer />
    </div>
  );
}

