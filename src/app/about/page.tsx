'use client';

import { AnimateOnScroll } from '@/components/AnimateOnScroll';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Check, CheckCircle, Diamond, Gauge, GitBranch, Handshake, Landmark, Lightbulb, LucideIcon, Map, Milestone, Scale, Telescope, Users, Vote, Building, LineChart, Users2, LandmarkIcon, DollarSign, Globe, ShieldCheck } from 'lucide-react';
import { GradientIcon } from '@/components/ui/gradient-icon';
import { FloatingElements } from '@/components/floating-elements';

const MissionSection = () => (
    <section className="relative py-16 md:py-24 bg-gradient-to-br from-background via-background/80 to-background overflow-hidden">
        <FloatingElements />
        <div className="container mx-auto px-4 md:px-6 text-center relative">
            <AnimateOnScroll>
                <h1 className="text-4xl md:text-5xl font-bold mb-4">
                    <span className="gradient-text">Our Mission & Vision</span>
                </h1>
                <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto">
                    We are dedicated to democratizing climate adaptation finance. Our mission is to empower vulnerable communities by connecting them with global investors through a transparent, efficient, and impactful platform. We envision a world where every community has the resources to build a resilient and sustainable future.
                </p>
            </AnimateOnScroll>
        </div>
    </section>
);

const MELSection = () => {
    const metrics: { title: string; items: { icon: LucideIcon; text: string, variant: 'environmental' | 'financial' | 'community' | 'impact' }[] }[] = [
        {
            title: "Quantitative Metrics",
            items: [
                { icon: CheckCircle, text: "Climate kits deployed and maintained", variant: "environmental" },
                { icon: Scale, text: "Value of fractional investments raised per project", variant: "financial" },
                { icon: Gauge, text: "Percentage increase in resilience coverage (e.g., solar access)", variant: "impact" },
                { icon: Diamond, text: "SDG alignment scores by asset", variant: "community" },
                { icon: GitBranch, text: "GHG emissions avoided or reduced", variant: "environmental" },
            ]
        },
        {
            title: "Qualitative Metrics",
            items: [
                { icon: Users, text: "Resident testimonials and behavioral feedback", variant: "community" },
                { icon: Vote, text: "Community engagement levels (e.g., votes cast)", variant: "impact" },
                { icon: Landmark, text: "Policy uptake and replication interest from partners", variant: "financial" },
                { icon: Handshake, text: "Investor trust and platform satisfaction scores", variant: "community" },
            ]
        },
        {
            title: "Data Collection Tools",
            items: [
                { icon: Lightbulb, text: "Smart sensors (e.g., water, solar, flood risk)", variant: "environmental" },
                { icon: Map, text: "Satellite and GIS data overlays", variant: "impact" },
                { icon: Check, text: "Blockchain-enabled investment logs", variant: "financial" },
                { icon: Telescope, text: "Feedback APIs from community mobile portals", variant: "community" },
            ]
        }
    ];

    return (
        <section className="relative py-16 md:py-24 overflow-hidden">
            <FloatingElements />
            <div className="container mx-auto px-4 md:px-6">
                <AnimateOnScroll className="text-center space-y-3 mb-12">
                    <h2 className="section-title gradient-text">Monitoring, Evaluation & Learning</h2>
                    <p className="section-subtitle">We use comprehensive tracking for measurable impact and continuous improvement.</p>
                </AnimateOnScroll>
                <div className="grid md:grid-cols-3 gap-8">
                    {metrics.map((metric, index) => (
                         <AnimateOnScroll key={metric.title} delay={index * 100}>
                            <div className="relative group overflow-hidden backdrop-blur-sm rounded-2xl p-6 transition-all duration-500 bg-gradient-to-br from-background/50 via-background/30 to-background/50 hover:shadow-lg">
                                <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-primary/20 via-secondary/20 to-accent/20 group-hover:opacity-100 transition-opacity opacity-0" />
                                <div className="relative z-10">
                                    <h3 className="text-xl font-semibold mb-6 gradient-text">{metric.title}</h3>
                                    <div className="space-y-4">
                                        {metric.items.map(item => (
                                            <div key={item.text} className="flex items-start gap-4 group/item">
                                                <div className="w-8 h-8">
                                                    <GradientIcon
                                                        icon={item.icon}
                                                        variant={item.variant}
                                                        size="sm"
                                                        className="transition-all duration-300 group-hover/item:scale-110"
                                                    />
                                                </div>
                                                <span className="text-muted-foreground group-hover/item:text-foreground transition-colors">
                                                    {item.text}
                                                </span>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity">
                                    <div className="absolute inset-[-100%] w-[400%] translate-x-[-100%] animate-[shimmer_2s_infinite] bg-gradient-shimmer" />
                                </div>
                            </div>
                        </AnimateOnScroll>
                    ))}
                </div>
            </div>
        </section>
    );
};


const RoadmapSection = () => {
    const roadmapItems = [
        {
            phase: "Phase 1: Foundation (Current)",
            title: "Foundation & Pilot Preparation",
            description: "Onboarding communities, assessing climate risk, and collecting baseline data for our first 2-3 city deployments in flood-prone zones.",
            status: "active",
            variant: "environmental"
        },
        {
            phase: "Months 4-6",
            title: "Kit Deployment & Tokenization",
            description: "Deploying our first climate kits (solar, water, housing) and launching the tokenized investment platform with real-time tracking.",
            status: "next",
            variant: "financial"
        },
        {
            phase: "Months 7-12",
            title: "Impact Tracking & Feedback",
            description: "Activating real-time impact monitoring, community feedback loops, stakeholder reporting, and pilot optimization.",
            status: "planned",
            variant: "impact"
        },
        {
            phase: "Phase 2",
            title: "Regional Expansion",
            description: "Scaling to 10+ cities using pilot data and establishing local manufacturing partnerships to boost community employment.",
            status: "future",
            variant: "community"
        },
    ];

    return (
        <section className="relative py-16 md:py-24 bg-gradient-to-br from-background via-background/80 to-background">
            <FloatingElements />
            <div className="container mx-auto px-4 md:px-6 relative">
                <AnimateOnScroll className="text-center space-y-3 mb-16">
                    <h2 className="section-title gradient-text">Our Journey to Scale</h2>
                    <p className="section-subtitle">Following our strategic milestones for global climate resilience.</p>
                </AnimateOnScroll>
                <div className="relative">
                    <div className="absolute left-1/2 -translate-x-1/2 h-full w-0.5 bg-border/20" aria-hidden="true"></div>
                    <div className="space-y-12">
                         {roadmapItems.map((item, index) => (
                            <AnimateOnScroll key={item.title} className="relative flex items-center"
                                style={{
                                    justifyContent: index % 2 === 0 ? 'flex-start' : 'flex-end'
                                }}
                            >
                                 <div className={`w-full md:w-5/12 p-6 rounded-2xl shadow-lg backdrop-blur-sm bg-gradient-to-br from-background/50 via-background/30 to-background/50 group relative overflow-hidden`}>
                                    <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-primary/20 via-secondary/20 to-accent/20 opacity-0 group-hover:opacity-100 transition-opacity" />
                                    <div className="relative z-10">
                                        <p className={`font-semibold mb-1 ${item.status === 'active' ? 'gradient-text' : 'text-muted-foreground'}`}>{item.phase}</p>
                                        <h3 className="text-lg font-bold my-1">{item.title}</h3>
                                        <p className="text-muted-foreground text-sm">{item.description}</p>
                                    </div>
                                </div>
                                <div className="absolute top-1/2 -translate-y-1/2 left-1/2 -translate-x-1/2 bg-background p-1 rounded-full">
                                    <div className={`h-5 w-5 rounded-full ${item.status === 'active' ? 'bg-primary animate-pulse' : 'bg-border'}`}></div>
                                </div>
                            </AnimateOnScroll>
                         ))}
                    </div>
                </div>
            </div>
        </section>
    );
};

const TeamSection = () => {
    const teamMembers = [
        { name: "Maureen Letlatsa", image: "/images/team/Senate-Maureen-Letlatsa.png" },
        { name: "Hassan Gulfraz", image: "/images/team/Hassan-Gulfraz.png" },
        { name: "Karim Soliman", image: "/images/team/Karim-Soliman.png" },
        { name: "Lala Aghayeva", image: "/images/team/Lala-Aghayeva.png" },
        { name: "David Osei-Okopu", image: "/images/team/David-Osei-Okopu.png" },
        { name: "El Mehdi Majoug", image: "/images/team/El-Mehdi-Majoug.png" },
        { name: "Cherkti Rim", image: "/images/team/Cherkti-Rim.png" },
        { name: "Patricia Gamuchirai Huni", image: "/images/team/Patricia-Gamuchirai-Huni.png" },
    ];
    return (
        <section className="py-16 md:py-24">
            <div className="container mx-auto px-4 md:px-6">
                <AnimateOnScroll className="text-center space-y-3 mb-12">
                    <h2 className="section-title gradient-text">Our Team & Partners</h2>
                    <p className="section-subtitle">The dedicated experts and strategic partners driving our mission forward.</p>
                </AnimateOnScroll>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
                    {teamMembers.map((member, index) => (
                        <AnimateOnScroll key={member.name} delay={index * 100}>
                            <div className="group relative text-center">
                                <div className="relative w-32 h-32 mx-auto mb-4 rounded-full overflow-hidden bg-gradient-to-br from-primary/10 via-secondary/10 to-accent/10 p-1">
                                    <div className="relative w-full h-full rounded-full overflow-hidden">
                                        <div className="absolute inset-0 bg-gradient-to-br from-primary/20 via-secondary/20 to-accent/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                                        <img
                                            src={member.image}
                                            alt={member.name}
                                            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                                        />
                                    </div>
                                </div>
                                <h3 className="text-lg font-medium group-hover:gradient-text transition-all duration-300">{member.name}</h3>
                            </div>
                        </AnimateOnScroll>
                    ))}
                </div>
            </div>
        </section>
    );
};

const ScalingAndFinancialsSection = () => {
    const scalingPathways = [
        { icon: LandmarkIcon, title: "Public Sector", description: "Municipal adoption through co-financing and integration with public resilience plans.", variant: "impact" },
        { icon: Building, title: "Private Sector", description: "Institutional investment via ESG-aligned vehicles, catalytic capital, and green bonds.", variant: "financial" },
        { icon: Users2, title: "Community Sector", description: "Micro-investments and governance voting from citizens using tokenized fractional ownership.", variant: "community" },
    ];
    const investmentHighlights = [
        { icon: LineChart, title: "$1.3T Market Opportunity", description: "Addressing the massive, underserved climate adaptation market.", variant: "financial" },
        { icon: Users, title: "Market Validation", description: "Strong community interest and partnership opportunities already identified.", variant: "community" },
        { icon: ShieldCheck, title: "Risk Mitigation", description: "A diversified portfolio of projects with transparent, real-time impact tracking.", variant: "environmental" },
    ]
    return (
        <section className="relative py-16 md:py-24 bg-gradient-to-br from-background via-background/80 to-background">
            <FloatingElements />
            <div className="container mx-auto px-4 md:px-6 relative">
                <div className="grid lg:grid-cols-5 gap-12">
                    <div className="lg:col-span-3">
                         <AnimateOnScroll className="space-y-3 mb-12">
                            <h2 className="section-title gradient-text">Scaling & Financial Sustainability</h2>
                            <p className="section-subtitle text-left !ml-0">Our multi-sector pathways for a global climate resilience transformation.</p>
                        </AnimateOnScroll>
                        <div className="space-y-8">
                            {scalingPathways.map((pathway, index) => (
                                <AnimateOnScroll key={pathway.title} delay={index * 100}>
                                    <div className="group relative overflow-hidden rounded-xl p-4 transition-all duration-300 hover:bg-gradient-to-br hover:from-background/80 hover:to-background/60">
                                        <div className="absolute inset-0 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity">
                                            <div className="absolute inset-0 bg-gradient-to-br from-primary/20 via-secondary/20 to-accent/20" />
                                        </div>
                                        <div className="relative flex items-start gap-4">
                                            <GradientIcon
                                                icon={pathway.icon}
                                                variant={pathway.variant as any}
                                                size="lg"
                                                className="transition-transform duration-300 group-hover:scale-110"
                                            />
                                            <div>
                                                <h3 className="font-semibold text-lg mb-1 group-hover:gradient-text transition-colors">{pathway.title}</h3>
                                                <p className="text-muted-foreground group-hover:text-foreground transition-colors">{pathway.description}</p>
                                            </div>
                                        </div>
                                    </div>
                                </AnimateOnScroll>
                            ))}
                        </div>
                    </div>
                    <div className="lg:col-span-2">
                         <AnimateOnScroll>
                            <Card className="shadow-lg relative overflow-hidden group">
                                <div className="absolute inset-0 bg-gradient-to-br from-primary/20 via-secondary/20 to-accent/20 opacity-0 group-hover:opacity-100 transition-opacity" />
                                <div className="relative z-10">
                                    <CardHeader>
                                        <CardTitle>Investment Opportunity</CardTitle>
                                        <CardDescription>We are seeking strategic investors to help us scale our platform and accelerate global climate resilience.</CardDescription>
                                    </CardHeader>
                                    <CardContent className="space-y-4">
                                        <div className="flex justify-between items-baseline p-4 bg-primary/5 rounded-lg">
                                            <span className="text-muted-foreground">Funding Round</span>
                                            <span className="font-bold text-lg gradient-text">Seed</span>
                                        </div>
                                         <div className="flex justify-between items-baseline p-4 bg-primary/5 rounded-lg">
                                            <span className="text-muted-foreground">Target Raise</span>
                                            <span className="font-bold text-lg gradient-text">$500K</span>
                                        </div>
                                         <div className="flex justify-between items-baseline p-4 bg-primary/5 rounded-lg">
                                            <span className="text-muted-foreground">Use of Funds</span>
                                            <span className="font-bold text-lg gradient-text">MVP Development</span>
                                        </div>
                                        <Button size="lg" className="w-full mt-4 animate-glow">
                                            <Handshake className="mr-2 h-5 w-5"/> Partner With Us
                                        </Button>
                                    </CardContent>
                                </div>
                            </Card>
                        </AnimateOnScroll>
                         <AnimateOnScroll delay={100} className="mt-8 space-y-4">
                             {investmentHighlights.map((item, index) => (
                                 <div key={item.title} className="flex items-start gap-4 group">
                                     <GradientIcon
                                        icon={item.icon}
                                        variant={item.variant as any}
                                        size="sm"
                                        className="transition-transform duration-300 group-hover:scale-110"
                                     />
                                     <div>
                                        <h4 className="font-semibold group-hover:gradient-text transition-colors">{item.title}</h4>
                                        <p className="text-sm text-muted-foreground group-hover:text-foreground transition-colors">{item.description}</p>
                                     </div>
                                 </div>
                             ))}
                         </AnimateOnScroll>
                    </div>
                </div>
            </div>
        </section>
    );
};


export default function AboutPage() {
    return (
        <>
            <MissionSection />
            <RoadmapSection />
            <MELSection />
            <TeamSection />
            <ScalingAndFinancialsSection />
        </>
    );
}
