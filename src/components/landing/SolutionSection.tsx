'use client';

import { Card, CardTitle } from '@/components/ui/card';
import { Coins, Eye, Users, Hammer, LineChart as LineChartIcon, User, ArrowRight } from 'lucide-react';
import { AnimateOnScroll } from '@/components/AnimateOnScroll';
import { GradientIcon } from '@/components/ui/gradient-icon';

export function SolutionSection() {
    return (
        <section id="about" className="py-16 md:py-24">
            <div className="grid md:grid-cols-2 gap-12 items-center">
                <AnimateOnScroll className="space-y-4">
                    <h2 className="section-title gradient-text">Our Solution</h2>
                    <p className="text-lg text-muted-foreground">
                        ResiFund is a decentralized climate finance platform that democratizes access to climate adaptation through tokenized micro-investments.
                    </p>
                    <div className="space-y-6 pt-4">
                        <div className="flex items-start gap-4">
                            <GradientIcon icon={Coins} variant="financial" size="md" />
                            <div>
                                <h4 className="font-semibold text-lg">Tokenized Micro-Investments</h4>
                                <p className="text-muted-foreground">Purchase fractional ownership in real-world assets through secure, transparent tokens.</p>
                            </div>
                        </div>
                        <div className="flex items-start gap-4">
                            <GradientIcon icon={Eye} variant="impact" size="md" />
                            <div>
                                <h4 className="font-semibold text-lg">Transparent Impact Tracking</h4>
                                <p className="text-muted-foreground">Monitor project progress and environmental impact in real-time with IoT sensors and satellite data.</p>
                            </div>
                        </div>
                        <div className="flex items-start gap-4">
                            <GradientIcon icon={Users} variant="community" size="md" />
                            <div>
                                <h4 className="font-semibold text-lg">Community Governance</h4>
                                <p className="text-muted-foreground">Empower local communities with ownership and decision-making authority in project design and implementation.</p>
                            </div>
                        </div>
                    </div>
                </AnimateOnScroll>
                <AnimateOnScroll delay={200}>
                    <Card className="p-8 shadow-lg backdrop-blur-sm bg-gradient-to-br from-background/50 via-background/30 to-background/50">
                        <CardTitle className="text-center text-xl mb-6">Investment to Impact Flow</CardTitle>
                        <div className="flex flex-wrap items-center justify-center gap-2 md:gap-4 text-center">
                            <div className="flex flex-col items-center p-2">
                                <GradientIcon icon={User} variant="community" size="md" />
                                <span className="font-semibold text-sm">Investors</span>
                            </div>
                            <ArrowRight className="h-5 w-5 text-muted-foreground shrink-0" />
                            <div className="flex flex-col items-center p-2">
                                <GradientIcon icon={Coins} variant="financial" size="md" />
                                <span className="font-semibold text-sm">Tokens</span>
                            </div>
                            <ArrowRight className="h-5 w-5 text-muted-foreground shrink-0" />
                            <div className="flex flex-col items-center p-2">
                                <GradientIcon icon={Hammer} variant="impact" size="md" />
                                <span className="font-semibold text-sm">Projects</span>
                            </div>
                            <ArrowRight className="h-5 w-5 text-muted-foreground shrink-0" />
                            <div className="flex flex-col items-center p-2">
                                <GradientIcon icon={LineChartIcon} variant="environmental" size="md" />
                                <span className="font-semibold text-sm">Impact</span>
                            </div>
                        </div>
                    </Card>
                </AnimateOnScroll>
            </div>
        </section>
    );
}
