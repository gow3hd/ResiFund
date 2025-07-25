'use client';

import { HeroSection } from '@/components/landing/HeroSection';
import { ProblemSection } from '@/components/landing/ProblemSection';
import { SolutionSection } from '@/components/landing/SolutionSection';
import { ClimateKitsSection } from '@/components/landing/ClimateKitsSection';
import { HowItWorksSection } from '@/components/landing/HowItWorksSection';
import { ImpactSection } from '@/components/landing/ImpactSection';
import { TestimonialsSection } from '@/components/landing/TestimonialsSection';
import { CtaSection } from '@/components/landing/CtaSection';

export default function UnauthenticatedPage() {
    return (
        <div className="container mx-auto px-4 md:px-6">
            <HeroSection />
            <ProblemSection />
            <SolutionSection />
            <ClimateKitsSection />
            <HowItWorksSection />
            <ImpactSection />
            <TestimonialsSection />
            <CtaSection />
        </div>
    );
}
