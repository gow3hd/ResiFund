
'use client';
import { useState } from 'react';
import { projects, Project } from '@/lib/projects-data';
import Image from 'next/image';
import Link from 'next/link';
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { Button } from '@/components/ui/button';
import { AnimateOnScroll } from '@/components/AnimateOnScroll';
import { Badge } from '@/components/ui/badge';
import { Leaf } from 'lucide-react';

const ProjectCard = ({ project }: { project: Project }) => {
    const fundingPercentage = (project.fundingCurrent / project.fundingGoal) * 100;
    return (
        <AnimateOnScroll>
            <Card className="flex flex-col h-full overflow-hidden transition-all duration-300 hover:shadow-xl hover:-translate-y-1">
                <CardHeader className="p-0">
                    <div className="relative h-48 w-full">
                        <Image 
                            src={project.imageUrl} 
                            alt={project.name} 
                            fill={true} 
                            className="object-cover" 
                            data-ai-hint="sustainable energy"
                        />
                         <div className="absolute top-2 right-2 flex gap-1">
                            {project.badges.map(badge => (
                                <Badge key={badge} variant="secondary" className='shadow-md'>{badge}</Badge>
                            ))}
                            <Badge variant={project.status === 'Funding' ? 'default' : 'secondary'} className='shadow-md'>{project.status}</Badge>
                        </div>
                    </div>
                </CardHeader>
                <CardContent className="flex-grow p-4 space-y-3">
                    <span className="text-xs font-semibold uppercase tracking-wider text-primary">{project.category}</span>
                    <Link href={`/project/${project.id}`}>
                        <CardTitle className="text-lg font-bold line-clamp-2 hover:text-primary transition-colors">{project.name}</CardTitle>
                    </Link>
                    <CardDescription className="text-sm text-muted-foreground">{project.location}</CardDescription>
                    
                    <div>
                      <Progress value={fundingPercentage} className="h-2" />
                      <div className="flex justify-between items-center text-xs text-muted-foreground mt-1">
                          <span>${project.fundingCurrent.toLocaleString()} / ${project.fundingGoal.toLocaleString()}</span>
                           <span>{fundingPercentage.toFixed(0)}%</span>
                      </div>
                    </div>

                    <div className="grid grid-cols-3 gap-2 text-center border-t pt-3">
                        <div>
                            <div className="text-sm font-semibold">{project.investors}</div>
                            <div className="text-xs text-muted-foreground">Investors</div>
                        </div>
                        <div>
                            <div className="text-sm font-semibold text-green-500">{project.roi}%</div>
                            <div className="text-xs text-muted-foreground">Est. ROI</div>
                        </div>
                         <div>
                            <div className="text-sm font-semibold">{project.timeLeft}</div>
                            <div className="text-xs text-muted-foreground">Time Left</div>
                        </div>
                    </div>
                     <div className="flex items-center justify-center gap-2 text-sm text-muted-foreground pt-2 border-t">
                        <Leaf className="h-4 w-4 text-green-500"/>
                        <span>{project.co2Saved} tons CO₂ saved/year</span>
                     </div>
                </CardContent>
                 <CardFooter className="p-4 bg-muted/30">
                     <Button className="w-full" asChild>
                        <Link href={`/invest/${project.id}`}>
                            Invest Now
                        </Link>
                    </Button>
                </CardFooter>
            </Card>
        </AnimateOnScroll>
    )
}

export default function BrowseProjects() {
    const [filteredProjects, setFilteredProjects] = useState<Project[]>(projects);
    const [activeCategory, setActiveCategory] = useState('All');
    const [activeImpact, setActiveImpact] = useState('All');
    const [activeLocation, setActiveLocation] = useState('All');
    const [activeRoi, setActiveRoi] = useState('All');

    const categories = ['All', ...Array.from(new Set(projects.map(p => p.category)))];
    const impactTypes = ['All', ...Array.from(new Set(projects.flatMap(p => p.impactType)))];
    const locations = ['All', ...Array.from(new Set(projects.map(p => p.location.split(', ')[1]).filter(Boolean)))];
    const roiRanges = {
        'All': [0, 100],
        'Low (0-8%)': [0, 8],
        'Medium (8-12%)': [8, 12],
        'High (12%+)': [12, 100],
    };

    const handleFilter = (category: string, impact: string, location: string, roi: string) => {
        let tempProjects = projects;
        if (roi === 'All') {
            // Do nothing
        }
        else {
            const [minRoi, maxRoi] = roiRanges[roi as keyof typeof roiRanges] ?? [0, 100];
            tempProjects = tempProjects.filter(p => p.roi >= minRoi && p.roi < (maxRoi || 100));
        }


        if (category !== 'All') {
            tempProjects = tempProjects.filter(p => p.category === category);
        }
        if (impact !== 'All') {
            tempProjects = tempProjects.filter(p => p.impactType.includes(impact));
        }
        if (location !== 'All') {
            tempProjects = tempProjects.filter(p => p.location.includes(location));
        }
        
        setFilteredProjects(tempProjects);
        setActiveCategory(category);
        setActiveImpact(impact);
        setActiveLocation(location);
        setActiveRoi(roi);
    }

    return (
        <main className="container mx-auto py-12 md:py-16 px-4 md:px-6">
            <AnimateOnScroll className="text-center mb-12">
                <h1 className="text-4xl md:text-5xl font-bold mb-2">
                    <span className="gradient-text">Browse Projects</span>
                </h1>
                <p className="section-subtitle">Find and fund climate projects that align with your values and financial goals.</p>
            </AnimateOnScroll>

            <AnimateOnScroll delay={100}>
                <Card className="p-6 mb-12 shadow-md">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                         <div className="filter-group">
                            <h4 className="font-semibold mb-3">Category</h4>
                            <div className="flex flex-wrap gap-2">
                                {categories.map(cat => (
                                    <Button key={cat} onClick={() => handleFilter(cat, activeImpact, activeLocation, activeRoi)} variant={activeCategory === cat ? 'default' : 'outline'} size="sm" className="rounded-full">{cat}</Button>
                                ))}
                            </div>
                        </div>
                         <div className="filter-group">
                            <h4 className="font-semibold mb-3">Impact Type</h4>
                             <div className="flex flex-wrap gap-2">
                                {impactTypes.map(imp => (
                                    <Button key={imp} onClick={() => handleFilter(activeCategory, imp, activeLocation, activeRoi)} variant={activeImpact === imp ? 'default' : 'outline'} size="sm" className="rounded-full">{imp}</Button>
                                ))}
                            </div>
                        </div>
                        <div className="filter-group">
                            <h4 className="font-semibold mb-3">Location</h4>
                             <div className="flex flex-wrap gap-2">
                                {locations.map(loc => (
                                    <Button key={loc} onClick={() => handleFilter(activeCategory, activeImpact, loc, activeRoi)} variant={activeLocation === loc ? 'default' : 'outline'} size="sm" className="rounded-full">{loc}</Button>
                                ))}
                            </div>
                        </div>
                        <div className="filter-group">
                            <h4 className="font-semibold mb-3">Est. ROI</h4>
                             <div className="flex flex-wrap gap-2">
                                {Object.keys(roiRanges).map(range => (
                                    <Button key={range} onClick={() => handleFilter(activeCategory, activeImpact, activeLocation, range)} variant={activeRoi === range ? 'default' : 'outline'} size="sm" className="rounded-full">{range}</Button>
                                ))}
                            </div>
                        </div>
                    </div>
                </Card>
            </AnimateOnScroll>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {filteredProjects.length > 0 ? (
                    filteredProjects.map(project => (
                       <ProjectCard key={project.id} project={project} />
                    ))
                ) : (
                    <AnimateOnScroll className="col-span-full text-center text-muted-foreground py-16">
                        <p>No projects match the current filters.</p>
                    </AnimateOnScroll>
                )}
            </div>
        </main>
    );
}
