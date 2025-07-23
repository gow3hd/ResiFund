
'use client';

import { AnimateOnScroll } from '@/components/AnimateOnScroll';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Check, CheckCircle, Diamond, Gauge, GitBranch, Handshake, Landmark, Lightbulb, LucideIcon, Map, Milestone, Scale, Telescope, Users, Vote, Building, LineChart, Users2, LandmarkIcon, DollarSign, Globe, ShieldCheck } from 'lucide-react';

const MissionSection = () => (
    <section className="py-16 md:py-24 bg-card/50">
        <div className="container mx-auto px-4 md:px-6 text-center">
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
    const metrics: { title: string; items: { icon: LucideIcon; text: string }[] }[] = [
        {
            title: "Quantitative Metrics",
            items: [
                { icon: CheckCircle, text: "Climate kits deployed and maintained" },
                { icon: Scale, text: "Value of fractional investments raised per project" },
                { icon: Gauge, text: "Percentage increase in resilience coverage (e.g., solar access)" },
                { icon: Diamond, text: "SDG alignment scores by asset" },
                { icon: GitBranch, text: "GHG emissions avoided or reduced" },
            ]
        },
        {
            title: "Qualitative Metrics",
            items: [
                { icon: Users, text: "Resident testimonials and behavioral feedback" },
                { icon: Vote, text: "Community engagement levels (e.g., votes cast)" },
                { icon: Landmark, text: "Policy uptake and replication interest from partners" },
                { icon: Handshake, text: "Investor trust and platform satisfaction scores" },
            ]
        },
        {
            title: "Data Collection Tools",
            items: [
                { icon: Lightbulb, text: "Smart sensors (e.g., water, solar, flood risk)" },
                { icon: Map, text: "Satellite and GIS data overlays" },
                { icon: Check, text: "Blockchain-enabled investment logs" },
                { icon: Telescope, text: "Feedback APIs from community mobile portals" },
            ]
        }
    ];

    return (
        <section className="py-16 md:py-24">
            <div className="container mx-auto px-4 md:px-6">
                <AnimateOnScroll className="text-center space-y-3 mb-12">
                    <h2 className="section-title">Monitoring, Evaluation & Learning</h2>
                    <p className="section-subtitle">We use comprehensive tracking for measurable impact and continuous improvement.</p>
                </AnimateOnScroll>
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {metrics.map((metric, index) => (
                         <AnimateOnScroll key={metric.title} delay={index * 100}>
                            <Card className="h-full">
                                <CardHeader>
                                    <CardTitle className="text-xl flex items-center gap-2">
                                        {metric.title}
                                    </CardTitle>
                                </CardHeader>
                                <CardContent className="space-y-3">
                                    {metric.items.map(item => (
                                        <div key={item.text} className="flex items-start gap-3">
                                            <item.icon className="h-5 w-5 text-primary flex-shrink-0 mt-1" />
                                            <span className="text-muted-foreground">{item.text}</span>
                                        </div>
                                    ))}
                                </CardContent>
                            </Card>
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
        },
        {
            phase: "Months 4-6",
            title: "Kit Deployment & Tokenization",
            description: "Deploying our first climate kits (solar, water, housing) and launching the tokenized investment platform with real-time tracking.",
            status: "next",
        },
        {
            phase: "Months 7-12",
            title: "Impact Tracking & Feedback",
            description: "Activating real-time impact monitoring, community feedback loops, stakeholder reporting, and pilot optimization.",
            status: "planned",
        },
        {
            phase: "Phase 2",
            title: "Regional Expansion",
            description: "Scaling to 10+ cities using pilot data and establishing local manufacturing partnerships to boost community employment.",
            status: "future",
        },
    ];

    return (
        <section className="py-16 md:py-24 bg-card/50">
            <div className="container mx-auto px-4 md:px-6">
                <AnimateOnScroll className="text-center space-y-3 mb-16">
                    <h2 className="section-title">Our Journey to Scale</h2>
                    <p className="section-subtitle">Following our strategic milestones for global climate resilience.</p>
                </AnimateOnScroll>
                <div className="relative">
                    <div className="absolute left-1/2 -translate-x-1/2 h-full w-0.5 bg-border" aria-hidden="true"></div>
                    <div className="space-y-12">
                         {roadmapItems.map((item, index) => (
                            <AnimateOnScroll key={item.title} className="relative flex justify-center">
                                 <div className={`w-full md:w-5/12 p-6 rounded-lg shadow-md bg-background ${index % 2 === 0 ? 'md:ml-auto md:text-left' : 'md:mr-auto md:text-right'}`}>
                                    <p className={`font-semibold ${item.status === 'active' ? 'text-primary' : 'text-muted-foreground'}`}>{item.phase}</p>
                                    <h3 className="text-lg font-bold my-1">{item.title}</h3>
                                    <p className="text-muted-foreground text-sm">{item.description}</p>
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
        { name: "Maureen Letlatsa", role: "Co-Founder & CEO", bio: "A climate finance expert with over 10 years in sustainable development and community-led projects." },
        { name: "Hassan Gulfraz", role: "Co-Founder & CTO", bio: "A blockchain architect and full-stack developer specializing in tokenized, real-world assets." },
        { name: "Platform Team", role: "Technology & UI/UX", bio: "Develops our core infrastructure, manages token logic, and ensures a seamless user experience." },
        { name: "Kit Production Team", role: "Manufacturing & Distribution", bio: "Manufactures and distributes modular climate kits, focusing on local job creation and supply chains." },
        { name: "Government & NGO Partners", role: "Regulatory & Procurement", bio: "Facilitate land use, procurement, and regulatory alignment for smooth project execution." },
        { name: "Community Liaisons", role: "Engagement & Governance", bio: "Support trust-building, feedback collection, and co-governance voting within our partner communities." },
    ];
    return (
        <section className="py-16 md:py-24">
            <div className="container mx-auto px-4 md:px-6">
                <AnimateOnScroll className="text-center space-y-3 mb-12">
                    <h2 className="section-title">Our Team & Partners</h2>
                    <p className="section-subtitle">The dedicated experts and strategic partners driving our mission forward.</p>
                </AnimateOnScroll>
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {teamMembers.map((member, index) => (
                        <AnimateOnScroll key={member.name} delay={index * 100}>
                            <Card className="h-full text-center">
                                <CardHeader>
                                    <CardTitle>{member.name}</CardTitle>
                                    <p className="text-sm text-primary font-semibold">{member.role}</p>
                                </CardHeader>
                                <CardContent>
                                    <p className="text-muted-foreground">{member.bio}</p>
                                </CardContent>
                            </Card>
                        </AnimateOnScroll>
                    ))}
                </div>
            </div>
        </section>
    );
};

const ScalingAndFinancialsSection = () => {
    const scalingPathways = [
        { icon: LandmarkIcon, title: "Public Sector", description: "Municipal adoption through co-financing and integration with public resilience plans.", },
        { icon: Building, title: "Private Sector", description: "Institutional investment via ESG-aligned vehicles, catalytic capital, and green bonds.", },
        { icon: Users2, title: "Community Sector", description: "Micro-investments and governance voting from citizens using tokenized fractional ownership.", },
    ];
    const investmentHighlights = [
        { icon: LineChart, title: "$1.3T Market Opportunity", description: "Addressing the massive, underserved climate adaptation market." },
        { icon: Users, title: "Market Validation", description: "Strong community interest and partnership opportunities already identified." },
        { icon: ShieldCheck, title: "Risk Mitigation", description: "A diversified portfolio of projects with transparent, real-time impact tracking." },
    ]
    return (
        <section className="py-16 md:py-24 bg-card/50">
            <div className="container mx-auto px-4 md:px-6">
                <div className="grid lg:grid-cols-5 gap-12">
                    <div className="lg:col-span-3">
                         <AnimateOnScroll className="space-y-3 mb-12">
                            <h2 className="section-title">Scaling & Financial Sustainability</h2>
                            <p className="section-subtitle text-left !ml-0">Our multi-sector pathways for a global climate resilience transformation.</p>
                        </AnimateOnScroll>
                        <div className="space-y-8">
                            {scalingPathways.map((pathway, index) => (
                                <AnimateOnScroll key={pathway.title} delay={index * 100}>
                                    <div className="flex items-start gap-4">
                                        <div className="p-3 bg-primary/10 rounded-lg">
                                            <pathway.icon className="h-6 w-6 text-primary"/>
                                        </div>
                                        <div>
                                            <h3 className="font-semibold">{pathway.title}</h3>
                                            <p className="text-muted-foreground">{pathway.description}</p>
                                        </div>
                                    </div>
                                </AnimateOnScroll>
                            ))}
                        </div>
                    </div>
                    <div className="lg:col-span-2">
                         <AnimateOnScroll>
                            <Card className="shadow-lg">
                                <CardHeader>
                                    <CardTitle>Investment Opportunity</CardTitle>
                                    <CardDescription>We are seeking strategic investors to help us scale our platform and accelerate global climate resilience.</CardDescription>
                                </CardHeader>
                                <CardContent className="space-y-4">
                                    <div className="flex justify-between items-baseline p-4 bg-primary/5 rounded-lg">
                                        <span className="text-muted-foreground">Funding Round</span>
                                        <span className="font-bold text-lg text-primary">Seed</span>
                                    </div>
                                     <div className="flex justify-between items-baseline p-4 bg-primary/5 rounded-lg">
                                        <span className="text-muted-foreground">Target Raise</span>
                                        <span className="font-bold text-lg text-primary">$500K</span>
                                    </div>
                                     <div className="flex justify-between items-baseline p-4 bg-primary/5 rounded-lg">
                                        <span className="text-muted-foreground">Use of Funds</span>
                                        <span className="font-bold text-lg text-primary">MVP Development</span>
                                    </div>
                                    <Button size="lg" className="w-full mt-4">
                                        <Handshake className="mr-2 h-5 w-5"/> Partner With Us
                                    </Button>
                                </CardContent>
                            </Card>
                        </AnimateOnScroll>
                         <AnimateOnScroll delay={100} className="mt-8 space-y-4">
                             {investmentHighlights.map((item, index) => (
                                 <div key={item.title} className="flex items-start gap-4">
                                     <div className="p-2 bg-primary/10 rounded-md">
                                        <item.icon className="h-5 w-5 text-primary"/>
                                     </div>
                                     <div>
                                        <h4 className="font-semibold">{item.title}</h4>
                                        <p className="text-sm text-muted-foreground">{item.description}</p>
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
