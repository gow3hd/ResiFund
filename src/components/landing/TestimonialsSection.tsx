'use client';

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Quote } from 'lucide-react';
import { AnimateOnScroll } from '@/components/AnimateOnScroll';
import { GradientIcon } from '@/components/ui/gradient-icon';

const testimonials = [
    { quote: "ResiFund's approach to climate finance is revolutionary. The transparency and community involvement make it a game-changer for sustainable development.", author: "Dr. Sarah Chen", title: "Climate Finance Expert, World Bank", variant: "financial" },
    { quote: "Finally, a platform that puts communities at the center of climate adaptation. The $10 minimum makes it accessible to everyone, empowering real change.", author: "Maria Rodriguez", title: "Community Leader, Manila", variant: "community" },
    { quote: "The transparency and real-time impact tracking give me complete confidence in my investments. This is the future of sustainable finance.", author: "James Thompson", title: "Impact Investor, Green Capital", variant: "impact" },
];

export function TestimonialsSection() {
    return (
        <section id="testimonials" className="py-16 md:py-24">
            <AnimateOnScroll className="text-center space-y-3 mb-12">
                <h2 className="section-title">Trusted by Communities & Investors</h2>
                <p className="section-subtitle">Real stories from our early adopters and partners.</p>
            </AnimateOnScroll>
            <div className="grid md:grid-cols-3 gap-8">
                {testimonials.map((testimonial, index) => (
                    <AnimateOnScroll key={index} delay={index * 150}>
                        <Card className="h-full flex flex-col backdrop-blur-sm bg-gradient-to-br from-background/50 via-background/30 to-background/50 group relative overflow-hidden">
                            <CardContent className="pt-6 flex-grow">
                                <GradientIcon icon={Quote} variant={testimonial.variant as any} size="lg" className="mb-4" />
                                <p className="text-muted-foreground italic mb-4">"{testimonial.quote}"</p>
                            </CardContent>
                            <CardHeader className="border-t">
                                <CardTitle className="text-base">{testimonial.author}</CardTitle>
                            </CardHeader>
                        </Card>
                    </AnimateOnScroll>
                ))}
            </div>
        </section>
    );
}
