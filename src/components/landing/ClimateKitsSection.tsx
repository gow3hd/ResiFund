'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Home, Zap, Wind, Droplets } from 'lucide-react';
import { AnimateOnScroll } from '@/components/AnimateOnScroll';
import { GradientIcon } from '@/components/ui/gradient-icon';

const climateKits = [
    { icon: Home, title: "Flood-Resilient Shelter", description: "Elevated structures and water-resistant materials to protect homes from flooding.", variant: "impact" },
    { icon: Zap, title: "Solar Access & Energy", description: "Distributed solar microgrids providing clean, reliable, and affordable energy.", variant: "environmental" },
    { icon: Droplets, title: "Water & Sanitation", description: "Smart water systems with filtration, storage, and efficient distribution.", variant: "community" },
    { icon: Wind, title: "Urban Cooling", description: "Green roofs and air purification systems to combat urban heat and pollution.", variant: "environmental" },
];

export function ClimateKitsSection() {
    return (
        <section id="kits" className="py-16 md:py-24 bg-card/50 rounded-lg">
            <AnimateOnScroll className="text-center space-y-3 mb-12">
                <h2 className="section-title gradient-text">Climate-Ready Kits</h2>
                <p className="section-subtitle">Modular, field-tested solutions designed to rapidly strengthen climate resilience in vulnerable communities.</p>
            </AnimateOnScroll>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                {climateKits.map((kit, index) => (
                    <AnimateOnScroll key={kit.title} delay={index * 150}>
                        <Card className="text-center h-full backdrop-blur-sm bg-gradient-to-br from-background/50 via-background/30 to-background/50 group relative overflow-hidden">
                            <CardHeader className="items-center">
                                <GradientIcon icon={kit.icon} variant={kit.variant as any} size="lg" />
                                <CardTitle className="text-lg">{kit.title}</CardTitle>
                            </CardHeader>
                            <CardContent>
                                <p className="text-muted-foreground text-sm">{kit.description}</p>
                            </CardContent>
                        </Card>
                    </AnimateOnScroll>
                ))}
            </div>
        </section>
    );
}
