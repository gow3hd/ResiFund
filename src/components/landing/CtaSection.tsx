'use client';

import { Button } from '@/components/ui/button';
import { Rocket } from 'lucide-react';
import Link from 'next/link';
import { AnimateOnScroll } from '@/components/AnimateOnScroll';
import { GradientIcon } from '@/components/ui/gradient-icon';

export function CtaSection() {
    return (
        <section className="py-16 md:py-24">
             <AnimateOnScroll>
                <div className="bg-primary text-primary-foreground p-12 rounded-lg text-center space-y-6 relative overflow-hidden">
                    <div className="absolute inset-0 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity">
                        <div className="absolute inset-0 bg-gradient-to-br from-primary/20 via-secondary/20 to-accent/20" />
                    </div>
                    <div className="relative z-10">
                        <h2 className="text-3xl md:text-4xl font-bold">Help Build the Future-Proof City</h2>
                        <p className="text-lg text-primary-foreground/80 max-w-2xl mx-auto">Join thousands of investors making climate resilience accessible to all. Start with just $10 and make a real impact.</p>
                        <div className="flex flex-col sm:flex-row gap-4 justify-center pt-6">
                           <Button size="lg" variant="secondary" asChild>
                               <Link href="/browse-projects"><Rocket className="mr-2 h-5 w-5" /> Start Investing Today</Link>
                           </Button>
                           <Button size="lg" variant="outline" className="bg-transparent border-primary-foreground/50 hover:bg-primary-foreground/10" asChild>
                               <Link href="#">Download Whitepaper</Link>
                           </Button>
                        </div>
                    </div>
                </div>
             </AnimateOnScroll>
        </section>
    );
}
