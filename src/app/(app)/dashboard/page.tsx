
'use client';

import { useAuth } from '@/context/AuthContext';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis, CartesianGrid, PieChart, Pie, Cell } from 'recharts';
import { Leaf, Users, ArrowUpRight, TrendingUp, DollarSign, Target, Droplets, Sun, AreaChart, BarChart } from 'lucide-react';
import { AnimatedCounter } from '@/components/AnimatedCounter';
import { AnimateOnScroll } from '@/components/AnimateOnScroll';
import { Progress } from '@/components/ui/progress';

const portfolioGrowthData = [
    { month: 'Jan', value: 1000 },
    { month: 'Feb', value: 1200 },
    { month: 'Mar', value: 1150 },
    { month: 'Apr', value: 1400 },
    { month: 'May', value: 1650 },
    { month: 'Jun', value: 1800 },
];

const impactDistributionData = [
  { name: 'CO₂ Saved', value: 400, fill: 'hsl(var(--primary))' },
  { name: 'Jobs Supported', value: 5, fill: 'hsl(var(--secondary))' },
  { name: 'Water Saved', value: 1200, fill: 'hsl(var(--accent))' },
  { name: 'Green Area', value: 20, fill: '#8884d8' },
];

const StatCard = ({ icon: Icon, title, value, prefix = "", suffix = "", description, iconBgColor = 'bg-primary/10', iconColor = 'text-primary' }) => (
    <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">{title}</CardTitle>
            <div className={`p-2 rounded-lg ${iconBgColor}`}>
                 <Icon className={`h-4 w-4 ${iconColor}`} />
            </div>
        </CardHeader>
        <CardContent>
            <div className="text-2xl font-bold">
                <AnimatedCounter endValue={value} prefix={prefix} suffix={suffix} decimals={title.includes('Value') ? 2 : 0}/>
            </div>
            <p className="text-xs text-muted-foreground">{description}</p>
        </CardContent>
    </Card>
);


export default function DashboardPage() {
  const { user, loading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!loading && !user) {
      router.push('/');
    }
  }, [user, loading, router]);

  if (loading || !user) {
    return (
      <div className="flex justify-center items-center min-h-screen bg-background">
        <div className="animate-spin rounded-full h-32 w-32 border-t-2 border-b-2 border-primary"></div>
      </div>
    );
  }

  // Placeholder data from features.txt
  const portfolioValue = 1800.00;
  const co2Saved = 400; // in kg
  const jobsSupported = 5;
  const waterSaved = 1200; // in liters
  const greenAreaAdded = 20; // in sq meters
  const monthlyROI = 45.50;

  const activeProjects = [
    { id: 'p002', name: "Urban Solar Microgrid", status: "Live", investment: 1000, progress: 80 },
    { id: 'p001', name: "Coastal Mangrove Reforestation", status: "Funding", investment: 800, progress: 60 },
  ];

  const newsItems = [
    { id: 1, title: "ResiFund Launches New Solar Projects in Nigeria", date: "2 days ago", category: "New Projects" },
    { id: 2, title: "Understanding the Impact of Your Investment", date: "1 week ago", category: "Platform Update" },
    { id: 3, title: "Community Governance Vote: Medellín Green Roofs", date: "3 days ago", category: "Community" },
  ];

  return (
    <div className="bg-background text-foreground min-h-screen">
      <main className="container mx-auto py-12 md:py-16 px-4 md:px-6">
        <AnimateOnScroll className="mb-8">
          <h1 className="text-3xl md:text-4xl font-bold mb-1">Welcome, <span className="text-primary">{user.displayName || user.email}</span></h1>
          <p className="text-muted-foreground text-lg">Here’s a summary of your climate-positive investments and impact.</p>
        </AnimateOnScroll>

        <AnimateOnScroll delay={100}>
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4 mb-8">
                <StatCard icon={DollarSign} title="Total Portfolio Value" value={portfolioValue} prefix="$" description="+2.5% this month" />
                <StatCard icon={Leaf} title="Total CO₂ Saved" value={co2Saved} suffix=" kg" description="Equivalent to planting 2 trees" iconBgColor="bg-green-500/10" iconColor="text-green-500" />
                <StatCard icon={Users} title="Jobs Supported" value={jobsSupported} description="Empowering local communities" iconBgColor="bg-blue-500/10" iconColor="text-blue-500" />
                <StatCard icon={Droplets} title="Water Saved" value={waterSaved} suffix=" L" description="Through conservation projects" iconBgColor="bg-sky-500/10" iconColor="text-sky-500"/>
            </div>
        </AnimateOnScroll>
        
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
            <div className="lg:col-span-3 flex flex-col gap-6">
                <AnimateOnScroll delay={200}>
                    <Card>
                        <CardHeader>
                            <CardTitle>Portfolio Growth</CardTitle>
                            <CardDescription>
                                Your simulated monthly Return on Investment (ROI) is <span className="text-primary font-bold">${monthlyROI.toFixed(2)}</span>.
                            </CardDescription>
                        </CardHeader>
                        <CardContent>
                            <div className="h-[250px] w-full mt-4">
                                <ResponsiveContainer width="100%" height="100%">
                                    <LineChart data={portfolioGrowthData} margin={{ top: 5, right: 20, left: -10, bottom: 5 }}>
                                        <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                                        <XAxis dataKey="month" stroke="hsl(var(--muted-foreground))" fontSize={12} />
                                        <YAxis stroke="hsl(var(--muted-foreground))" fontSize={12} tickFormatter={(value) => `$${value}`} />
                                        <Tooltip
                                            contentStyle={{
                                                backgroundColor: 'hsl(var(--background))',
                                                borderColor: 'hsl(var(--border))'
                                            }}
                                        />
                                        <Line type="monotone" dataKey="value" stroke="hsl(var(--primary))" strokeWidth={2} dot={{ r: 4, fill: "hsl(var(--primary))" }} />
                                    </LineChart>
                                </ResponsiveContainer>
                            </div>
                        </CardContent>
                    </Card>
                </AnimateOnScroll>
                <AnimateOnScroll delay={300}>
                    <Card>
                        <CardHeader>
                            <CardTitle>Active Projects</CardTitle>
                             <CardDescription>An overview of projects you have invested in.</CardDescription>
                        </CardHeader>
                        <CardContent>
                          {activeProjects.length > 0 ? (
                            <div className="space-y-4">
                              {activeProjects.map(project => (
                                  <div key={project.id} className="p-3 rounded-lg border bg-muted/20 hover:bg-muted/40 transition-colors">
                                      <div className="flex justify-between items-center mb-2">
                                          <p className="font-semibold">{project.name}</p>
                                           <Link href={`/project/${project.id}`} className="text-sm text-primary hover:underline">View</Link>
                                      </div>
                                      <Progress value={project.progress} className="h-2"/>
                                      <div className="flex justify-between items-center text-xs text-muted-foreground mt-1">
                                            <span>{project.progress}% funded</span>
                                            <span>Your stake: ${project.investment.toFixed(2)}</span>
                                      </div>
                                  </div>
                              ))}
                            </div>
                          ) : (
                            <div className="text-center py-10 rounded-lg border-2 border-dashed border-muted-foreground/30">
                              <TrendingUp className="mx-auto h-10 w-10 text-muted-foreground" />
                              <h3 className="mt-2 text-md font-medium">No active investments yet.</h3>
                              <p className="mt-1 text-sm text-muted-foreground">Projects you invest in will appear here.</p>
                            </div>
                          )}
                        </CardContent>
                    </Card>
                </AnimateOnScroll>
            </div>

            <div className="lg:col-span-2 flex flex-col gap-6">
                 <AnimateOnScroll delay={400}>
                     <Card>
                        <CardHeader>
                            <CardTitle>Impact At-a-Glance</CardTitle>
                             <CardDescription>Your environmental & social footprint.</CardDescription>
                        </CardHeader>
                        <CardContent>
                            <div className="h-[200px] w-full">
                                <ResponsiveContainer width="100%" height="100%">
                                    <PieChart>
                                        <Pie data={impactDistributionData} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={80} labelLine={false} label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}>
                                          {impactDistributionData.map((entry, index) => (
                                            <Cell key={`cell-${index}`} fill={entry.fill} />
                                          ))}
                                        </Pie>
                                        <Tooltip
                                            contentStyle={{
                                                backgroundColor: 'hsl(var(--background))',
                                                borderColor: 'hsl(var(--border))'
                                            }}
                                        />
                                    </PieChart>
                                </ResponsiveContainer>
                            </div>
                            <div className="flex flex-col sm:flex-row gap-2 mt-4">
                                <Button asChild size="lg" className="w-full">
                                    <Link href="/browse-projects"><BarChart className="mr-2 h-4 w-4"/>Invest More</Link>
                                </Button>
                                 <Button asChild size="lg" variant="outline" className="w-full">
                                    <Link href="/impact-dashboard"><AreaChart className="mr-2 h-4 w-4"/>Impact Tracker</Link>
                                </Button>
                            </div>
                        </CardContent>
                    </Card>
                </AnimateOnScroll>
                <AnimateOnScroll delay={500}>
                     <Card>
                        <CardHeader>
                            <CardTitle>Latest Updates</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <div className="space-y-4">
                            {newsItems.map(item => (
                                <div key={item.id} className="border-l-4 border-primary pl-4 hover:bg-muted/20 transition-colors py-2">
                                   <span className={`inline-block px-2 py-1 text-xs font-semibold rounded-full mb-1 bg-primary/10 text-primary`}>
                                    {item.category}
                                   </span>
                                <p className="font-semibold text-foreground hover:text-primary transition-colors cursor-pointer text-sm">{item.title}</p>
                                <p className="text-xs text-muted-foreground mt-0.5">{item.date}</p>
                                </div>
                            ))}
                            </div>
                        </CardContent>
                    </Card>
                </AnimateOnScroll>
            </div>
        </div>
      </main>
    </div>
  );
}
