'use client';

import { Card } from '@/components/ui/card';
import { Home, Leaf, Hammer, Users } from 'lucide-react';
import { AnimateOnScroll } from '@/components/AnimateOnScroll';
import { AnimatedCounter } from '@/components/AnimatedCounter';
import { GradientIcon } from '@/components/ui/gradient-icon';

const impactCards = [
    { icon: Home, value: 10000, label: "Households Protected", variant: "impact" },
    { icon: Leaf, value: 50000, label: "Tons CO₂ Avoided", variant: "environmental" },
    { icon: Hammer, value: 500, label: "Projects Funded", variant: "financial" },
    { icon: Users, value: 100, label: "Communities Served", variant: "community" },
];

export function ImpactSection() {
    return (
        <section id="impact" className="py-16 md:py-24 bg-card/50 rounded-lg">
            <AnimateOnScroll className="text-center space-y-3 mb-12">
                <h2 className="section-title gradient-text">Our Projected Impact</h2>
                <p className="section-subtitle">Our vision for a global climate resilience transformation.</p>
            </AnimateOnScroll>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 place-items-center">
                {impactCards.map((card, index) => (
                    <AnimateOnScroll key={card.label} delay={index * 150}>
                        <Card className="text-center p-6 backdrop-blur-sm bg-gradient-to-br from-background/50 via-background/30 to-background/50 group relative overflow-hidden">
                            <GradientIcon icon={card.icon} variant={card.variant as any} size="lg" className="mx-auto mb-4" />
                            <p className="text-4xl font-bold">
                                <AnimatedCounter endValue={card.value} />
                            </p>
                            <p className="text-muted-foreground mt-1">{card.label}</p>
                        </Card>
                    </AnimateOnScroll>
                ))}
            </div>
        </section>
    );
}
