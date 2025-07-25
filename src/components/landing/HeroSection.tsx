'use client';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Rocket, Leaf, PlayCircle } from 'lucide-react';
import Link from 'next/link';
import { AnimateOnScroll } from '@/components/AnimateOnScroll';
import { GradientIcon } from '@/components/ui/gradient-icon';

export function HeroSection() {
    return (
        <section id="home" className="py-20 md:py-32 min-h-screen flex items-center relative overflow-hidden">
             <div className="absolute inset-0 -z-10 bg-grid-light bg-grid-pattern [mask-image:linear-gradient(to_bottom,white_5%,transparent_90%)] dark:bg-grid-dark dark:bg-grid-pattern"></div>
            <div className="grid md:grid-cols-2 gap-12 items-center">
                <AnimateOnScroll className="space-y-6">
                    <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tighter">
                        <span className="gradient-text">Own a Share</span><br />
                        in the Future-Proof City
                    </h1>
                    <p className="text-lg text-muted-foreground max-w-xl">
                        Invest in community-led climate resilience projects for as little as <strong>$10</strong>. Earn returns, empower communities, and build a sustainable future with us.
                    </p>
                    <div className="flex flex-wrap gap-8 pt-4">
                        <div>
                            <p className="text-3xl font-bold text-primary">$10</p>
                            <p className="text-sm text-muted-foreground">Minimum Investment</p>
                        </div>
                         <div>
                            <p className="text-3xl font-bold text-primary">1,000+</p>
                            <p className="text-sm text-muted-foreground">Communities by 2030</p>
                        </div>
                         <div>
                            <p className="text-3xl font-bold text-primary">$1.3T</p>
                            <p className="text-sm text-muted-foreground">Climate Finance Gap</p>
                        </div>
                    </div>
                    <div className="flex flex-col sm:flex-row gap-4">
                        <Button size="lg" asChild className="animate-glow">
                            <Link href="/browse-projects"><Rocket className="mr-2 h-5 w-5" /> Start Investing</Link>
                        </Button>
                        <Button size="lg" variant="outline" asChild>
                            <Link href="#how-it-works">
                                <PlayCircle className="mr-2 h-5 w-5" /> Watch Demo
                            </Link>
                        </Button>
                    </div>
                </AnimateOnScroll>
                <AnimateOnScroll delay={200} className="relative flex items-center justify-center h-96">
                    <div className="absolute w-full max-w-md h-full">
                        {/* Ghost Card Behind */}
                        <Card className="absolute top-0 left-0 w-full h-full bg-primary/5 dark:bg-primary/10 animate-float-delay-1 opacity-50 rotate-[-4deg]"></Card>
                        {/* Main Card */}
                        <Card className="w-full max-w-md shadow-2xl animate-float-delay-2 relative z-10">
                           <CardHeader className="flex flex-row items-center gap-4">
                               <GradientIcon icon={Leaf} variant="environmental" size="lg" />
                               <div>
                                    <CardTitle>Flood Barrier System</CardTitle>
                                    <CardDescription>Coastal Community Resilience</CardDescription>
                               </div>
                           </CardHeader>
                           <CardContent className="space-y-4">
                                <div className="space-y-1">
                                    <div className="flex justify-between text-sm text-muted-foreground">
                                        <span>Funding Target</span>
                                        <span>$0 / $25,000</span>
                                    </div>
                                    <div className="h-2 w-full bg-muted rounded-full overflow-hidden">
                                        <div className="h-full bg-primary" style={{width: '0%'}}></div>
                                    </div>
                                </div>
                               <div className="grid grid-cols-2 gap-4 text-center border-t pt-4">
                                   <div>
                                       <p className="font-bold text-lg">500</p>
                                       <p className="text-sm text-muted-foreground">Households</p>
                                   </div>
                                   <div>
                                       <p className="font-bold text-lg">12t</p>
                                       <p className="text-sm text-muted-foreground">CO₂ to Save</p>
                                   </div>
                               </div>
                                <Button className="w-full" disabled>Funding opens soon</Button>
                           </CardContent>
                        </Card>
                    </div>
                </AnimateOnScroll>
            </div>
        </section>
    );
}
