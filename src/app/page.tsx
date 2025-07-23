
'use client';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Rocket, Eye, Users, Coins, Search, Hammer, Home, Zap, Wind, Droplets, Leaf, ShieldCheck, PlayCircle, Quote, LineChart as LineChartIcon, User, ArrowRight } from 'lucide-react';
import Link from 'next/link';
import { AnimateOnScroll } from '@/components/AnimateOnScroll';
import { AnimatedCounter } from '@/components/AnimatedCounter';

export default function UnauthenticatedPage() {
    const problemCards = [
        { icon: LineChartIcon, title: "The Market Gap", description: "High-risk communities are often excluded from resilience investments, with less than 10% of climate finance supporting the urban poor." },
        { icon: Users, title: "The Social Gap", description: "Over 70% of city-level projects lack local participation, leading to solutions that fail due to low community trust and a poor fit." },
        { icon: Home, title: "The Structural Gap", description: "Traditional funding tools are often slow, centralized, and rigid, preventing communities from accessing or guiding infrastructure decisions." },
    ];

    const climateKits = [
        { icon: Home, title: "Flood-Resilient Shelter", description: "Elevated structures and water-resistant materials to protect homes from flooding." },
        { icon: Zap, title: "Solar Access & Energy", description: "Distributed solar microgrids providing clean, reliable, and affordable energy." },
        { icon: Droplets, title: "Water & Sanitation", description: "Smart water systems with filtration, storage, and efficient distribution." },
        { icon: Wind, title: "Urban Cooling", description: "Green roofs and air purification systems to combat urban heat and pollution." },
    ];

    const steps = [
        { icon: Search, title: "Project Selection", description: "We identify and vet high-impact projects submitted by communities and NGOs, using an AI-powered engine to score for climate risk, equity, and SDG alignment." },
        { icon: Coins, title: "Asset Tokenization", description: "Approved infrastructure is tokenized into shares on an efficient blockchain. Investors can purchase fractional ownership starting at just $10." },
        { icon: Hammer, title: "Deployment & Monitoring", description: "Verified partners deploy climate kits with IoT sensors. Real-time data feeds into live impact dashboards for full transparency." },
        { icon: LineChartIcon, title: "Impact & Returns", description: "Track your measurable climate impact, review community feedback, and monitor financial returns as projects generate revenue." },
    ];

    const impactCards = [
        { icon: Home, value: 10000, label: "Households Protected" },
        { icon: Leaf, value: 50000, label: "Tons CO₂ Avoided" },
        { icon: Hammer, value: 500, label: "Projects Funded" },
        { icon: Users, value: 100, label: "Communities Served" },
    ];

    const testimonials = [
        { quote: "ResiFund's approach to climate finance is revolutionary. The transparency and community involvement make it a game-changer for sustainable development.", author: "Dr. Sarah Chen", title: "Climate Finance Expert, World Bank" },
        { quote: "Finally, a platform that puts communities at the center of climate adaptation. The $10 minimum makes it accessible to everyone, empowering real change.", author: "Maria Rodriguez", title: "Community Leader, Manila" },
        { quote: "The transparency and real-time impact tracking give me complete confidence in my investments. This is the future of sustainable finance.", author: "James Thompson", title: "Impact Investor, Green Capital" },
    ];

    return (
        <div className="container mx-auto px-4 md:px-6">
            {/* Hero Section */}
            <section id="home" className="py-20 md:py-32 min-h-screen flex items-center relative overflow-hidden">
                 <div className="absolute inset-0 -z-10 bg-grid-slate-100/50 [mask-image:linear-gradient(to_bottom,white_5%,transparent_90%)] dark:bg-grid-slate-700/50"></div>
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
                        </div>
                    </AnimateOnScroll>
                </div>
            </section>
            
            {/* Problem Section */}
            <section id="problem" className="py-16 md:py-24 bg-card/50 rounded-lg">
                 <AnimateOnScroll className="text-center space-y-3 mb-12">
                    <h2 className="section-title">The Climate Finance Crisis</h2>
                    <p className="section-subtitle">Despite a $1.3T global climate finance market, less than 10% reaches local adaptation projects where it's needed most.</p>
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
                        <p className="text-lg text-muted-foreground">
                            ResiFund is a decentralized climate finance platform that democratizes access to climate adaptation through tokenized micro-investments.
                        </p>
                        <div className="space-y-6 pt-4">
                            <div className="flex items-start gap-4">
                                <div className="p-3 bg-primary/10 rounded-full">
                                    <Coins className="h-6 w-6 text-primary flex-shrink-0" />
                                </div>
                                <div>
                                    <h4 className="font-semibold text-lg">Tokenized Micro-Investments</h4>
                                    <p className="text-muted-foreground">Purchase fractional ownership in real-world assets through secure, transparent tokens.</p>
                                </div>
                            </div>
                            <div className="flex items-start gap-4">
                                <div className="p-3 bg-primary/10 rounded-full">
                                    <Eye className="h-6 w-6 text-primary flex-shrink-0" />
                                </div>
                                <div>
                                    <h4 className="font-semibold text-lg">Transparent Impact Tracking</h4>
                                    <p className="text-muted-foreground">Monitor project progress and environmental impact in real-time with IoT sensors and satellite data.</p>
                                </div>
                            </div>
                            <div className="flex items-start gap-4">
                                <div className="p-3 bg-primary/10 rounded-full">
                                    <Users className="h-6 w-6 text-primary flex-shrink-0" />
                                </div>
                                <div>
                                    <h4 className="font-semibold text-lg">Community Governance</h4>
                                    <p className="text-muted-foreground">Empower local communities with ownership and decision-making authority in project design and implementation.</p>
                                </div>
                            </div>
                        </div>
                    </AnimateOnScroll>
                    <AnimateOnScroll delay={200}>
                        <Card className="p-8 shadow-lg">
                            <CardTitle className="text-center text-xl mb-6">Investment to Impact Flow</CardTitle>
                            <div className="flex flex-wrap items-center justify-center gap-2 md:gap-4 text-center">
                                <div className="flex flex-col items-center p-2">
                                    <div className="p-3 bg-primary/10 rounded-full mb-2"><User className="h-6 w-6 text-primary" /></div>
                                    <span className="font-semibold text-sm">Investors</span>
                                </div>
                                <ArrowRight className="h-5 w-5 text-muted-foreground shrink-0" />
                                <div className="flex flex-col items-center p-2">
                                    <div className="p-3 bg-primary/10 rounded-full mb-2"><Coins className="h-6 w-6 text-primary" /></div>
                                    <span className="font-semibold text-sm">Tokens</span>
                                </div>
                                <ArrowRight className="h-5 w-5 text-muted-foreground shrink-0" />
                                <div className="flex flex-col items-center p-2">
                                    <div className="p-3 bg-primary/10 rounded-full mb-2"><Hammer className="h-6 w-6 text-primary" /></div>
                                    <span className="font-semibold text-sm">Projects</span>
                                </div>
                                <ArrowRight className="h-5 w-5 text-muted-foreground shrink-0" />
                                <div className="flex flex-col items-center p-2">
                                    <div className="p-3 bg-primary/10 rounded-full mb-2"><LineChartIcon className="h-6 w-6 text-primary" /></div>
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
                    <p className="section-subtitle">A simple and transparent four-step process from investment to impact.</p>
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
                    <h2 className="section-title">Our Projected Impact</h2>
                    <p className="section-subtitle">Our vision for a global climate resilience transformation.</p>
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
                    <p className="section-subtitle">Real stories from our early adopters and partners.</p>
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
}
