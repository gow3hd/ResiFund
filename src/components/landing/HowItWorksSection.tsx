'use client';

import { Search, Coins, Hammer, LineChart as LineChartIcon } from 'lucide-react';
import { AnimateOnScroll } from '@/components/AnimateOnScroll';
import { GradientIcon } from '@/components/ui/gradient-icon';

const steps = [
    { icon: Search, title: "Project Selection", description: "We identify and vet high-impact projects submitted by communities and NGOs, using an AI-powered engine to score for climate risk, equity, and SDG alignment.", variant: "community" },
    { icon: Coins, title: "Asset Tokenization", description: "Approved infrastructure is tokenized into shares on an efficient blockchain. Investors can purchase fractional ownership starting at just $10.", variant: "financial" },
    { icon: Hammer, title: "Deployment & Monitoring", description: "Verified partners deploy climate kits with IoT sensors. Real-time data feeds into live impact dashboards for full transparency.", variant: "impact" },
    { icon: LineChartIcon, title: "Impact & Returns", description: "Track your measurable climate impact, review community feedback, and monitor financial returns as projects generate revenue.", variant: "environmental" },
];

export function HowItWorksSection() {
    return (
        <section id="how-it-works" className="py-16 md:py-24">
             <AnimateOnScroll className="text-center space-y-3 mb-12">
                <h2 className="section-title gradient-text">How ResiFund Works</h2>
                <p className="section-subtitle">A simple and transparent four-step process from investment to impact.</p>
            </AnimateOnScroll>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
               {steps.map((step, index) => (
                   <AnimateOnScroll key={step.title} delay={index * 150} className="text-center space-y-3">
                       <div className="relative flex justify-center">
                            <GradientIcon icon={step.icon} variant={step.variant as any} size="lg" />
                            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-5xl font-extrabold text-foreground/5 -z-10 select-none">{`0${index + 1}`}</div>
                       </div>
                       <h3 className="font-bold text-xl pt-2">{step.title}</h3>
                       <p className="text-muted-foreground">{step.description}</p>
                   </AnimateOnScroll>
               ))}
            </div>
        </section>
    );
}
