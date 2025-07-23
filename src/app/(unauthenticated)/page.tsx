'use client';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Rocket, Eye, Users, Coins, Search, Hammer, Home, Zap, Wind, Droplets, Leaf, ShieldCheck, PlayCircle, Quote, LineChart as LineChartIcon, User } from 'lucide-react';
import Link from 'next/link';
import { AnimateOnScroll } from '@/components/AnimateOnScroll';
import { AnimatedCounter } from '@/components/AnimatedCounter';

export default function UnauthenticatedPage() { 
    
    const problemCards = [
        { icon: LineChartIcon, title: "Market Gap", description: "High-risk communities are excluded from resilience investments, with only 3.5% of climate finance supporting the urban poor." },
        { icon: Users, title: "Social Gap", description: "70% of city projects lack local participation, leading to solutions that fail due to low trust and poor community fit." },
        { icon: Home, title: "Structural Gap", description: "Existing tools are slow, centralized, and rigid. Communities can't access or guide infrastructure funding decisions." },
    ];

    const climateKits = [
        { icon: Home, title: "Flood-Resilient Shelter", description: "Elevated structures and water-resistant materials to protect homes." },
        { icon: Zap, title: "Solar Access & Energy", description: "Distributed solar microgrids providing clean, reliable energy." },
        { icon: Droplets, title: "Water & Sanitation", description: "Smart water systems with filtration, storage, and efficient distribution." },
        { icon: Wind, title: "Urban Heat & Air Quality", description: "Cooling centers and air purification systems to combat pollution." },
    ];

    const steps = [
        { icon: Search, title: "Project Selection", description: "Communities and NGOs submit climate vulnerability data. Our AI-powered Resilience Viability Engine scores projects based on climate risk, equity, and SDG alignment." },
        { icon: Coins, title: "Asset Tokenization", description: "Approved infrastructure is tokenized into ERC-20 tokens. Investors can purchase fractional ownership starting at $10." },
        { icon: Hammer, title: "Deployment & Monitoring", description: "Verified partners deploy climate kits with IoT sensors and QR tracking. Real-time data feeds into live impact dashboards." },
        { icon: LineChartIcon, title: "Impact & Returns", description: "Track measurable climate impact, community feedback, and financial returns. Continuous learning improves future projects." },
    ];
    
    const impactCards = [
        { icon: Home, value: 10000, label: "Households to Protect" },
        { icon: Leaf, value: 50000, label: "Tons CO₂ to Avoid" },
        { icon: Hammer, value: 500, label: "Projects to Fund" },
        { icon: Users, value: 100, label: "Communities to Serve" },
    ];

    const testimonials = [
        { quote: "ResiFund's approach to climate finance is revolutionary. The transparency and community involvement make it a game-changer for sustainable development.", author: "Dr. Sarah Chen", title: "Climate Finance Expert, World Bank" },
        { quote: "Finally, a platform that puts communities at the center of climate adaptation. The $10 minimum makes it accessible to everyone.", author: "Maria Rodriguez", title: "Community Leader, Manila" },
        { quote: "The transparency and real-time impact tracking give me confidence in my investments. This is the future of sustainable finance.", author: "James Thompson", title: "Impact Investor, Green Capital" },
    ];

    return (
        <div className="container mx-auto px-4 md:px-6">
            {/* Hero Section */}
            <section id="home" className="py-20 md:py-32 min-h-[90vh] flex items-center relative overflow-hidden">
                <div className="absolute inset-0 -z-10">
                    <div className="particle-system">
                        <div className="floating-element" style={{ top: '20%', left: '10%', width: '80px', height: '80px', animationDelay: '0s' }}></div>
                        <div className="floating-element" style={{ top: '60%', right: '15%', width: '40px', height: '40px', animationDelay: '2s' }}></div>
                        <div className="floating-element" style={{ bottom: '30%', left: '20%', width: '60px', height: '60px', animationDelay: '4s' }}></div>
                        <div className="floating-element" style={{ top: '40%', right: '30%', width: '50px', height: '50px', animationDelay: '6s' }}></div>
                    </div>
                </div>
                <div className="grid md:grid-cols-2 gap-12 items-center">
                    <AnimateOnScroll className="space-y-6">
                        <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tighter">
                            <span className="gradient-text">Own a Share</span><br />
                            in the Future-Proof City
                        </h1>
                        <p className="text-lg text-muted-foreground max-w-xl">
                            Democratize climate adaptation by investing as little as <strong>$10</strong> in tokenized climate-resilient infrastructure. Build resilience, earn returns, and empower communities worldwide.
                        </p>
                        <div className="flex flex-wrap gap-8 pt-4">
                            <div>
                                <p className="text-3xl font-bold text-primary">$10</p>
                                <p className="text-sm text-muted-foreground">Minimum Investment</p>
                            </div>
                             <div>
                                <p className="text-3xl font-bold text-primary">1000+</p>
                                <p className="text-sm text-muted-foreground">Communities by 2030</p>
                            </div>
                             <div>
                                <p className="text-3xl font-bold text-primary">$1.3T</p>
                                <p className="text-sm text-muted-foreground">Climate Finance Gap</p>
                            </div>
                        </div>
                        <div className="flex flex-col sm:flex-row gap-4">
                            <Button size="lg" asChild>
                                <Link href="/browse-projects"><Rocket className="mr-2 h-5 w-5" /> Start Investing</Link>
                            </Button>
                            <Button size="lg" variant="outline" asChild>
                                <Link href="#how-it-works">
                                    <PlayCircle className="mr-2 h-5 w-5" /> Watch Demo
                                </Link>
                            </Button>
                        </div>
                    </AnimateOnScroll>
                     <AnimateOnScroll delay={200} className="flex items-center justify-center">
                        <Card className="w-full max-w-md shadow-2xl animate-card-float">
                           <CardHeader className="flex flex-row items-center gap-4">
                               <div className="p-3 bg-primary/10 rounded-lg">
                                    <Leaf className="h-8 w-8 text-primary"/>
                               </div>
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
                    </AnimateOnScroll>
                </div>
            </section>
            
            {/* Problem Section */}
            <section id="problem" className="py-16 md:py-24 bg-card/50 rounded-lg">
                 <AnimateOnScroll className="text-center space-y-3 mb-12">
                    <h2 className="section-title">The Climate Finance Crisis</h2>
                    <p className="section-subtitle">Despite $1.3T in global climate finance, less than 10% reaches local adaptation projects where vulnerability is highest.</p>
                </AnimateOnScroll>
                <div className="grid md:grid-cols-3 gap-8">
                    {problemCards.map((card, index) => (
                        <AnimateOnScroll key={card.title} delay={index * 150}>
                            <Card className="text-center h-full border-t-4 border-t-primary pt-4">
                                <CardHeader className="items-center">
                                    <div className="p-4 bg-primary/10 rounded-full mb-4">
                                        <card.icon className="h-8 w-8 text-primary" />
                                    </div>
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
            
            {/* Solution Section */}
            <section id="about" className="py-16 md:py-24">
                <div className="grid md:grid-cols-2 gap-12 items-center">
                    <AnimateOnScroll className="space-y-4">
                        <h2 className="section-title">Our Solution</h2>
                        <p className="text-lg text-muted-foreground">ResiFund is a catalytic, decentralized climate finance platform that democratizes access to climate adaptation through tokenized micro-investments.</p>
                        <div className="space-y-4 pt-4">
                            <div className="flex items-start gap-4">
                                <Coins className="h-8 w-8 text-primary flex-shrink-0 mt-1"/>
                                <div>
                                    <h4 className="font-semibold">Tokenized Micro-Investments</h4>
                                    <p className="text-muted-foreground">Fractional ownership through secure tokens on an efficient blockchain.</p>
                                </div>
                            </div>
                             <div className="flex items-start gap-4">
                                <Eye className="h-8 w-8 text-primary flex-shrink-0 mt-1"/>
                                <div>
                                    <h4 className="font-semibold">Transparent Impact Tracking</h4>
                                    <p className="text-muted-foreground">Real-time dashboards with IoT sensors and satellite data.</p>
                                </div>
                            </div>
                             <div className="flex items-start gap-4">
                                <Users className="h-8 w-8 text-primary flex-shrink-0 mt-1"/>
                                <div>
                                    <h4 className="font-semibold">Community Governance</h4>
                                    <p className="text-muted-foreground">Local ownership and decision-making in project design.</p>
                                </div>
                            </div>
                        </div>
                    </AnimateOnScroll>
                    <AnimateOnScroll delay={200}>
                        <Card className="p-8 shadow-lg">
                            <div className="flex flex-col items-center gap-4 text-center">
                                <div className="flex flex-col items-center p-4 rounded-lg">
                                    <User className="h-10 w-10 text-primary mb-2" />
                                    <span className="font-semibold text-sm">Investors</span>
                                </div>
                                <div className="h-10 w-px bg-border my-2"></div>
                                 <div className="flex flex-col items-center p-4 rounded-lg">
                                    <Coins className="h-10 w-10 text-primary mb-2" />
                                    <span className="font-semibold text-sm">Tokens</span>
                                </div>
                                <div className="h-10 w-px bg-border my-2"></div>
                                 <div className="flex flex-col items-center p-4 rounded-lg">
                                    <Hammer className="h-10 w-10 text-primary mb-2" />
                                    <span className="font-semibold text-sm">Projects</span>
                                </div>
                                <div className="h-10 w-px bg-border my-2"></div>
                                 <div className="flex flex-col items-center p-4 rounded-lg">
                                    <LineChartIcon className="h-10 w-10 text-primary mb-2" />
                                    <span className="font-semibold text-sm">Impact</span>
                                </div>
                            </div>
                        </Card>
                    </AnimateOnScroll>
                </div>
            </section>

            {/* Climate Kits Section */}
            <section id="kits" className="py-16 md:py-24 bg-card/50 rounded-lg">
                <AnimateOnScroll className="text-center space-y-3 mb-12">
                    <h2 className="section-title">Climate-Ready Kits</h2>
                    <p className="section-subtitle">Modular, field-tested solutions designed to rapidly strengthen climate resilience in vulnerable communities.</p>
                </AnimateOnScroll>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                    {climateKits.map((kit, index) => (
                        <AnimateOnScroll key={kit.title} delay={index * 150}>
                            <Card className="text-center h-full hover:shadow-lg transition-shadow border-t-4 border-t-primary pt-4">
                                <CardHeader className="items-center">
                                    <div className="p-4 bg-primary/10 rounded-full mb-4">
                                        <kit.icon className="h-8 w-8 text-primary" />
                                    </div>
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

            {/* How It Works Section */}
            <section id="how-it-works" className="py-16 md:py-24">
                 <AnimateOnScroll className="text-center space-y-3 mb-12">
                    <h2 className="section-title">How ResiFund Works</h2>
                    <p className="section-subtitle">A simple, transparent process from investment to impact.</p>
                </AnimateOnScroll>
                <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
                   {steps.map((step, index) => (
                       <AnimateOnScroll key={step.title} delay={index * 150} className="text-center space-y-3">
                           <div className="relative flex justify-center">
                                <div className="p-5 bg-primary/10 rounded-full">
                                    <step.icon className="h-10 w-10 text-primary" />
                                </div>
                                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-5xl font-extrabold text-foreground/5 -z-10 select-none">{`0${index + 1}`}</div>
                           </div>
                           <h3 className="font-bold text-xl pt-2">{step.title}</h3>
                           <p className="text-muted-foreground">{step.description}</p>
                       </AnimateOnScroll>
                   ))}
                </div>
            </section>
            
            {/* Impact Section */}
            <section id="impact" className="py-16 md:py-24 bg-card/50 rounded-lg">
                <AnimateOnScroll className="text-center space-y-3 mb-12">
                    <h2 className="section-title">Projected Impact</h2>
                    <p className="section-subtitle">Our vision for climate resilience transformation.</p>
                </AnimateOnScroll>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                    {impactCards.map((card, index) => (
                        <AnimateOnScroll key={card.label} delay={index * 150}>
                            <Card className="text-center p-6 border-t-4 border-t-primary">
                                <div className="p-4 bg-primary/10 rounded-full mb-4 inline-block">
                                    <card.icon className="h-8 w-8 text-primary" />
                                </div>
                                <p className="text-4xl font-bold">
                                    <AnimatedCounter endValue={card.value} />
                                </p>
                                <p className="text-muted-foreground mt-1">{card.label}</p>
                            </Card>
                        </AnimateOnScroll>
                    ))}
                </div>
            </section>

            {/* Testimonials Section */}
            <section id="testimonials" className="py-16 md:py-24">
                <AnimateOnScroll className="text-center space-y-3 mb-12">
                    <h2 className="section-title">Trusted by Communities & Investors</h2>
                    <p className="section-subtitle">Real stories from our early adopters and pilot communities.</p>
                </AnimateOnScroll>
                <div className="grid md:grid-cols-3 gap-8">
                    {testimonials.map((testimonial, index) => (
                        <AnimateOnScroll key={index} delay={index * 150}>
                            <Card className="h-full flex flex-col bg-card/50">
                                <CardContent className="pt-6 flex-grow">
                                    <Quote className="h-8 w-8 text-primary/50 mb-4" />
                                    <p className="text-muted-foreground italic mb-4">"{testimonial.quote}"</p>
                                </CardContent>
                                <CardHeader className="border-t">
                                    <CardTitle className="text-base">{testimonial.author}</CardTitle>
                                    <CardDescription>{testimonial.title}</CardDescription>
                                </CardHeader>
                            </Card>
                        </AnimateOnScroll>
                    ))}
                </div>
            </section>

            {/* Call to Action */}
            <section className="py-16 md:py-24">
                 <AnimateOnScroll>
                    <div className="bg-primary text-primary-foreground p-12 rounded-lg text-center space-y-6">
                        <h2 className="text-3xl md:text-4xl font-bold">Help Build the Future-Proof City</h2>
                        <p className="text-lg text-primary-foreground/80 max-w-2xl mx-auto">Join thousands of investors making climate resilience accessible to all. Start with just $10 and make a real impact.</p>
                        <div className="flex flex-col sm:flex-row gap-4 justify-center">
                           <Button size="lg" variant="secondary" asChild>
                               <Link href="/browse-projects"><Rocket className="mr-2 h-5 w-5" /> Start Investing Today</Link>
                           </Button>
                           <Button size="lg" variant="outline" className="bg-transparent border-primary-foreground/50 hover:bg-primary-foreground/10" asChild>
                               <Link href="#">Download Whitepaper</Link>
                           </Button>
                        </div>
                    </div>
                 </AnimateOnScroll>
            </section>

        </div>
    );
};