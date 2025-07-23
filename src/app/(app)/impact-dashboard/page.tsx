
'use client';

import { useAuth } from '@/context/AuthContext';
import { useRouter } from 'next/navigation';
import { useEffect, useMemo } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { AnimateOnScroll } from '@/components/AnimateOnScroll';
import { AnimatedCounter } from '@/components/AnimatedCounter';
import { DollarSign, TrendingUp, Leaf, ArrowUpRight, BarChart, LineChart, Droplets, Users, Trees, BadgeCheck, ShieldCheck, Award, CheckCircle } from 'lucide-react';
import { ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import { Badge } from '@/components/ui/badge';

const StatCard = ({ icon: Icon, title, value, prefix = "", suffix = "", description }) => (
    <Card className="text-center">
        <CardHeader className="items-center pb-2">
            <div className="p-3 bg-primary/10 rounded-full">
                <Icon className="h-6 w-6 text-primary" />
            </div>
        </CardHeader>
        <CardContent>
            <div className="text-3xl font-bold">
                <AnimatedCounter endValue={value} prefix={prefix} suffix={suffix} />
            </div>
            <p className="text-sm font-medium text-muted-foreground mt-1">{title}</p>
            {description && <p className="text-xs text-muted-foreground mt-1">{description}</p>}
        </CardContent>
    </Card>
);

const BadgeCard = ({ icon: Icon, title, description, earned }) => (
    <Card className={`transition-all duration-300 ${earned ? 'border-primary shadow-lg' : 'opacity-60'}`}>
        <CardContent className="flex items-center gap-4 p-4">
            <Icon className={`h-10 w-10 ${earned ? 'text-primary' : 'text-muted-foreground'}`} />
            <div>
                <CardTitle className="text-base">{title}</CardTitle>
                <CardDescription className="text-xs">{description}</CardDescription>
            </div>
            {earned && <CheckCircle className="h-5 w-5 text-green-500 ml-auto" />}
        </CardContent>
    </Card>
);

const ImpactDashboardPage = () => {
    const { user, loading } = useAuth();
    const router = useRouter();

    useEffect(() => {
        if (!loading && !user) {
            router.push('/');
        }
    }, [user, loading, router]);
    
    // Placeholder data, to be replaced with Firestore data
    const impactData = {
        co2Saved: 400, // kg
        jobsSupported: 5,
        greenAreaAdded: 20, // sq meters
        waterSaved: 1200, // liters
        esgScore: 8.5 // out of 10
    };

    const badges = [
        { icon: Leaf, title: "Climate Starter", description: "Make your first investment", earned: true },
        { icon: Users, title: "Community Builder", description: "Invest in 3+ projects", earned: true },
        { icon: Trees, title: "Reforestation Champion", description: "Save 100kg of CO₂", earned: true },
        { icon: Droplets, title: "Water Guardian", description: "Save 1,000L of water", earned: true },
        { icon: ShieldCheck, title: "Portfolio Diversifier", description: "Invest in 3+ categories", earned: false },
        { icon: Award, title: "Impact Leader", description: "Save 1,000kg of CO₂", earned: false },
    ];


    if (loading || !user) {
        return (
          <div className="flex justify-center items-center min-h-screen bg-background">
            <div className="animate-spin rounded-full h-32 w-32 border-t-2 border-b-2 border-primary"></div>
          </div>
        );
    }
    
    return (
        <main className="container mx-auto py-12 md:py-16 px-4 md:px-6">
            <AnimateOnScroll>
                <h1 className="text-3xl md:text-4xl font-bold mb-2">My Impact</h1>
                <p className="text-lg text-muted-foreground">Visualize your total environmental and social footprint.</p>
            </AnimateOnScroll>

            <AnimateOnScroll delay={100} className="grid gap-4 md:grid-cols-2 lg:grid-cols-4 my-8">
                <StatCard icon={Leaf} title="CO₂ Saved" value={impactData.co2Saved} suffix=" kg" description="Equivalent to planting 2 trees" />
                <StatCard icon={Users} title="Jobs Supported" value={impactData.jobsSupported} description="In local communities" />
                <StatCard icon={Trees} title="Green Area Added" value={impactData.greenAreaAdded} suffix=" m²" description="New parks & green roofs" />
                <StatCard icon={Droplets} title="Water Saved" value={impactData.waterSaved} suffix=" L" description="Through conservation" />
            </AnimateOnScroll>

            <div className="grid lg:grid-cols-2 gap-8">
                <AnimateOnScroll delay={200}>
                    <Card>
                        <CardHeader>
                            <CardTitle>Badges Earned</CardTitle>
                            <CardDescription>Recognizing your contributions to climate resilience.</CardDescription>
                        </CardHeader>
                        <CardContent className="grid grid-cols-1 md:grid-cols-2 gap-4">
                           {badges.map(badge => (
                               <BadgeCard key={badge.title} {...badge} />
                           ))}
                        </CardContent>
                    </Card>
                </AnimateOnScroll>
                <AnimateOnScroll delay={300}>
                    <Card>
                        <CardHeader>
                            <CardTitle>Advanced Metrics</CardTitle>
                            <CardDescription>A deeper look at your portfolio's performance.</CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-6 text-center">
                            <div>
                                <h3 className="text-lg font-semibold mb-2">ESG Score</h3>
                                <div className="relative inline-flex items-center justify-center">
                                    <AnimatedCounter endValue={impactData.esgScore} decimals={1} />
                                    <span className="text-2xl font-bold">/10</span>
                                </div>
                                <p className="text-sm text-muted-foreground">Your portfolio's Environmental, Social, and Governance rating.</p>
                            </div>
                            <div className="border-t pt-6">
                                <h3 className="text-lg font-semibold mb-2">Project Monetization (Simulated)</h3>
                                <p className="text-2xl font-bold">$153.30</p>
                                <p className="text-sm text-muted-foreground">Total revenue generated by your invested projects.</p>
                            </div>
                        </CardContent>
                    </Card>
                </AnimateOnScroll>
            </div>
        </main>
    );
}

export default ImpactDashboardPage;
