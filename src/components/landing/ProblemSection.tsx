'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { LineChart as LineChartIcon, Users, Home } from 'lucide-react';
import { AnimateOnScroll } from '@/components/AnimateOnScroll';
import { GradientIcon } from '@/components/ui/gradient-icon';

const problemCards = [
    { icon: LineChartIcon, title: "The Market Gap", description: "High-risk communities are often excluded from resilience investments, with less than 10% of climate finance supporting the urban poor.", variant: "financial" },
    { icon: Users, title: "The Social Gap", description: "Over 70% of city-level projects lack local participation, leading to solutions that fail due to low community trust and a poor fit.", variant: "community" },
    { icon: Home, title: "The Structural Gap", description: "Traditional funding tools are often slow, centralized, and rigid, preventing communities from accessing or guiding infrastructure decisions.", variant: "impact" },
];

export function ProblemSection() {
    return (
        <section id="problem" className="py-16 md:py-24 bg-card/50 rounded-lg">
             <AnimateOnScroll className="text-center space-y-3 mb-12">
                <h2 className="section-title gradient-text">The Climate Finance Crisis</h2>
                <p className="section-subtitle">Despite a $1.3T global climate finance market, less than 10% reaches local adaptation projects where it's needed most.</p>
            </AnimateOnScroll>
            <div className="grid md:grid-cols-3 gap-8">
                {problemCards.map((card, index) => (
                    <AnimateOnScroll key={card.title} delay={index * 150}>
                        <Card className="text-center h-full backdrop-blur-sm bg-gradient-to-br from-background/50 via-background/30 to-background/50 group relative overflow-hidden">
                            <CardHeader className="items-center">
                                <GradientIcon icon={card.icon} variant={card.variant as any} size="lg" />
                                <CardTitle>{card.title}</CardTitle>
                            </CardHeader>
                            <CardContent>
                                <p className="text-muted-foreground">{card.description}</p>
                            </CardContent>
                        </Card>
                    </AnimateOnScroll>
                ))}
            </div>
        </section>
    );
}
