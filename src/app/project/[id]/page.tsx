
'use client'

import { projects } from '@/lib/projects-data';
import Image from 'next/image';
import { notFound, useParams } from 'next/navigation';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { Button } from '@/components/ui/button';
import { AnimateOnScroll } from '@/components/AnimateOnScroll';
import { Badge } from '@/components/ui/badge';
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from '@/components/ui/carousel';
import { Coins, Target, Users, TrendingUp, Clock, Leaf, DollarSign, CheckCircle, Milestone, Calendar, Banknote } from 'lucide-react';
import Link from 'next/link';

const StatCard = ({ icon: Icon, label, value }: { icon: React.ElementType, label: string, value: string | number }) => (
    <div className="flex items-center gap-4">
        <div className="p-3 bg-primary/10 rounded-lg">
            <Icon className="h-6 w-6 text-primary" />
        </div>
        <div>
            <p className="text-sm text-muted-foreground">{label}</p>
            <p className="font-bold text-lg">{value}</p>
        </div>
    </div>
);

const MilestoneItem = ({ milestone, isCompleted, isLast }: { milestone: { name: string, date: string }, isCompleted: boolean, isLast: boolean }) => (
    <div className="relative pl-8">
        {!isLast && <div className="absolute left-[7px] top-[14px] h-full w-0.5 bg-border"></div>}
        <div className="absolute left-0 top-2 flex h-4 w-4 items-center justify-center rounded-full bg-background">
            <div className={`h-3 w-3 rounded-full ${isCompleted ? 'bg-primary' : 'bg-border'}`}></div>
        </div>
        <p className={`font-semibold ${isCompleted ? 'text-foreground' : 'text-muted-foreground'}`}>{milestone.name}</p>
        <p className="text-sm text-muted-foreground">{milestone.date}</p>
    </div>
);

export default function ProjectDetailPage() {
    const params = useParams();
    const { id } = params;
    const project = projects.find(p => p.id === id);

    if (!project) {
        notFound();
    }

    const fundingPercentage = (project.fundingCurrent / project.fundingGoal) * 100;
    const completedMilestones = project.milestones.filter(m => new Date(m.date) < new Date()).length;

    return (
        <main className="container mx-auto py-12 md:py-16 px-4 md:px-6">
            <AnimateOnScroll>
                <div className="relative h-64 md:h-96 w-full rounded-lg overflow-hidden mb-8">
                    <Image
                        src={project.imageUrl}
                        alt={project.name}
                        fill
                        className="object-cover"
                        data-ai-hint="sustainable project"
                        priority
                    />
                    <div className="absolute inset-0 bg-black/40 flex items-end p-8">
                        <div>
                             <Badge variant="secondary" className="mb-2">{project.category}</Badge>
                            <h1 className="text-3xl md:text-5xl font-bold text-white shadow-lg">{project.name}</h1>
                            <p className="text-lg text-white/90 mt-1">{project.location}</p>
                        </div>
                    </div>
                </div>
            </AnimateOnScroll>

            <div className="grid lg:grid-cols-3 gap-8">
                {/* Left/Main Column */}
                <div className="lg:col-span-2 space-y-8">
                    <AnimateOnScroll delay={100}>
                        <Card>
                            <CardHeader>
                                <CardTitle>Project Details</CardTitle>
                            </CardHeader>
                            <CardContent>
                                <p className="text-muted-foreground leading-relaxed">{project.description}</p>
                                <div className="mt-6 flex flex-wrap gap-2">
                                    {project.badges.map(badge => (
                                        <Badge key={badge} variant="outline" className="font-semibold"><CheckCircle className="h-4 w-4 mr-1 text-green-500"/>{badge}</Badge>
                                    ))}
                                    {project.impactType.map(impact => (
                                         <Badge key={impact} variant="outline" className="font-semibold">{impact}</Badge>
                                    ))}
                                </div>
                            </CardContent>
                        </Card>
                    </AnimateOnScroll>

                    <AnimateOnScroll delay={200}>
                        <Card>
                            <CardHeader>
                                <CardTitle>Visual Media Gallery</CardTitle>
                            </CardHeader>
                            <CardContent>
                                <Carousel className="w-full">
                                    <CarouselContent>
                                        {project.galleryImages.map((img, index) => (
                                            <CarouselItem key={index}>
                                                <div className="relative h-64 w-full rounded-lg overflow-hidden">
                                                    <Image src={img} alt={`${project.name} gallery image ${index + 1}`} fill className="object-cover"/>
                                                </div>
                                            </CarouselItem>
                                        ))}
                                    </CarouselContent>
                                    <CarouselPrevious className="left-2" />
                                    <CarouselNext className="right-2"/>
                                </Carousel>
                            </CardContent>
                        </Card>
                    </AnimateOnScroll>

                    <AnimateOnScroll delay={300}>
                        <Card>
                             <CardHeader>
                                <CardTitle>Financials</CardTitle>
                                <CardDescription>A look at the project's financial structure.</CardDescription>
                            </CardHeader>
                            <CardContent className="space-y-4">
                               <StatCard icon={Banknote} label="Revenue Sources" value={project.financials.revenueSources} />
                               <StatCard icon={Calendar} label="Payout Structure" value={project.financials.payouts} />
                            </CardContent>
                        </Card>
                    </AnimateOnScroll>
                    
                    <AnimateOnScroll delay={400}>
                        <Card>
                             <CardHeader>
                                <CardTitle>Project Milestones</CardTitle>
                                <CardDescription>Key stages of project development and completion.</CardDescription>
                            </CardHeader>
                            <CardContent>
                               <div className="space-y-4">
                                    {project.milestones.map((milestone, index) => (
                                        <MilestoneItem 
                                            key={milestone.name}
                                            milestone={milestone}
                                            isCompleted={index < completedMilestones}
                                            isLast={index === project.milestones.length - 1}
                                        />
                                    ))}
                               </div>
                            </CardContent>
                        </Card>
                    </AnimateOnScroll>
                </div>

                {/* Right/Sidebar Column */}
                <div className="lg:col-span-1 space-y-8">
                    <AnimateOnScroll delay={500}>
                        <Card className="shadow-lg sticky top-24">
                            <CardHeader>
                                <div className="space-y-1">
                                    <div className="flex justify-between items-baseline">
                                        <span className="text-2xl font-bold text-primary">${project.fundingCurrent.toLocaleString()}</span>
                                        <span className="text-sm text-muted-foreground">raised of ${project.fundingGoal.toLocaleString()}</span>
                                    </div>
                                    <Progress value={fundingPercentage} className="h-3" />
                                    <div className="flex justify-between items-center text-xs text-muted-foreground pt-1">
                                        <span>{fundingPercentage.toFixed(0)}% Funded</span>
                                        <span>{project.timeLeft}</span>
                                    </div>
                                </div>
                            </CardHeader>
                            <CardContent className="space-y-4">
                                <StatCard icon={Target} label="Investors" value={project.investors} />
                                <StatCard icon={TrendingUp} label="Est. Annual ROI" value={`${project.roi}%`} />
                                
                                {project.status === 'Funding' ? (
                                    <div className="pt-4 border-t">
                                         <Button size="lg" className="w-full" asChild>
                                            <Link href={`/invest/${project.id}`}>
                                                Invest Now
                                            </Link>
                                        </Button>
                                         <p className="text-xs text-muted-foreground mt-2 text-center">Minimum investment of $10.</p>
                                    </div>
                                ) : (
                                    <div className="pt-4 border-t text-center">
                                         <p className="font-semibold text-lg">{project.status === 'Live' ? 'Project is Live!' : 'Project Completed'}</p>
                                         <p className="text-sm text-muted-foreground">This project is no longer accepting funds.</p>
                                    </div>
                                )}
                            </CardContent>
                        </Card>
                    </AnimateOnScroll>
                </div>
            </div>
        </main>
    );
}
