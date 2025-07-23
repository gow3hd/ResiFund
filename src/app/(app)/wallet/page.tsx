
'use client';

import { useAuth } from '@/context/AuthContext';
import { useRouter } from 'next/navigation';
import { useEffect, useMemo, useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { AnimateOnScroll } from '@/components/AnimateOnScroll';
import { AnimatedCounter } from '@/components/AnimatedCounter';
import { DollarSign, Wallet, Copy, Briefcase, ExternalLink } from 'lucide-react';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from '@/components/ui/badge';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { investmentService } from '@/services/investment';
import { useToast } from '@/hooks/use-toast';
import { projects as allProjects } from '@/lib/projects-data';
import { Investment, Transaction } from '@/lib/mock-db';

const StatCard = ({ icon: Icon, title, value, prefix = "", suffix = "" }) => (
    <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">{title}</CardTitle>
            <Icon className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
            <div className="text-2xl font-bold">
                 {typeof value === 'number' ? <AnimatedCounter endValue={value} prefix={prefix} suffix={suffix} decimals={title.includes('Value') ? 2 : 0} /> : value}
            </div>
        </CardContent>
    </Card>
);


const UserWalletPage = () => {
    const { user, loading } = useAuth();
    const router = useRouter();
    const { toast } = useToast();
    const [investments, setInvestments] = useState<Investment[]>([]);
    const [transactions, setTransactions] = useState<Transaction[]>([]);

    useEffect(() => {
        if (!loading && !user) {
            router.push('/');
        }
        if (user) {
            const fetchPortfolio = async () => {
                const userPortfolio = await investmentService.getPortfolio(user.uid);
                setInvestments(userPortfolio.investments);
                setTransactions(userPortfolio.transactions);
            };
            fetchPortfolio();
        }
    }, [user, loading, router]);
    
    const { totalInvested, totalTokenValue } = useMemo(() => {
        const totalInvested = investments.reduce((acc, inv) => acc + inv.amountInvested, 0);
        // This is a simplified calculation. Real value would depend on current project valuation.
        const totalTokenValue = investments.reduce((acc, inv) => acc + inv.amountInvested, 0);
        return { totalInvested, totalTokenValue };
    }, [investments]);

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
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-2">
                    <h1 className="text-3xl md:text-4xl font-bold">My Wallet</h1>
                    <div 
                        className="font-mono text-sm text-muted-foreground flex items-center gap-2 cursor-pointer mt-2 sm:mt-0"
                        onClick={() => {
                            if (user?.walletAddress) {
                                navigator.clipboard.writeText(user.walletAddress);
                                toast({title: "Copied!", description: "Wallet address copied to clipboard."})
                            }
                        }}
                    >
                        <Wallet className="h-4 w-4" />
                        {user.walletAddress}
                        <Copy className="h-4 w-4" />
                    </div>
                </div>
                <p className="text-lg text-muted-foreground">Track your token holdings and transaction history.</p>
            </AnimateOnScroll>

            <AnimateOnScroll delay={100} className="grid gap-4 md:grid-cols-2 lg:grid-cols-3 my-8">
                <StatCard icon={Wallet} title="Total Portfolio Value" value={totalTokenValue} prefix="$" />
                <StatCard icon={Briefcase} title="Total RFND Tokens" value={user.rfndBalance || 0} suffix=" RFND"/>
                <StatCard icon={DollarSign} title="Total Invested (USD)" value={totalInvested} prefix="$" />
            </AnimateOnScroll>

            <AnimateOnScroll delay={200}>
                <Card>
                    <CardHeader>
                        <CardTitle>Token Holdings</CardTitle>
                        <CardDescription>A list of all project tokens you currently hold.</CardDescription>
                    </CardHeader>
                    <CardContent>
                        {investments.length > 0 ? (
                            <Table>
                                <TableHeader>
                                    <TableRow>
                                        <TableHead>Project</TableHead>
                                        <TableHead className="text-right">Tokens Held</TableHead>
                                        <TableHead className="text-right">Initial Value (USD)</TableHead>
                                        <TableHead className="text-center">Status</TableHead>
                                    </TableRow>
                                </TableHeader>
                                <TableBody>
                                    {investments.map((investment) => {
                                        const projectDetails = allProjects.find(p => p.id === investment.projectId);
                                        return (
                                            <TableRow key={investment.id}>
                                                <TableCell className="font-medium">
                                                    <Link href={`/project/${investment.projectId}`} className="hover:underline text-primary flex items-center gap-2">
                                                        {projectDetails?.name || 'Unknown Project'}
                                                        <ExternalLink className="h-3 w-3" />
                                                    </Link>
                                                </TableCell>
                                                <TableCell className="text-right">{investment.tokensReceived.toFixed(2)}</TableCell>
                                                <TableCell className="text-right">${investment.amountInvested.toFixed(2)}</TableCell>
                                                <TableCell className="text-center">
                                                    <Badge variant={projectDetails?.status === 'Live' ? 'default' : 'secondary'}>{projectDetails?.status}</Badge>
                                                </TableCell>
                                            </TableRow>
                                        )
                                    })}
                                </TableBody>
                            </Table>
                        ) : (
                            <div className="text-center py-16">
                                <p className="text-muted-foreground mb-4">You don't hold any project tokens yet.</p>
                                <Button asChild>
                                    <Link href="/browse-projects">Browse Projects</Link>
                                </Button>
                            </div>
                        )}
                    </CardContent>
                </Card>
            </AnimateOnScroll>

             <AnimateOnScroll delay={300} className="mt-8">
                <Card>
                    <CardHeader>
                        <CardTitle>Transaction History</CardTitle>
                        <CardDescription>Your recent simulated on-chain activity.</CardDescription>
                    </CardHeader>
                    <CardContent>
                         {transactions.length > 0 ? (
                            <Table>
                                <TableHeader>
                                    <TableRow>
                                        <TableHead>Tx Hash</TableHead>
                                        <TableHead>Action</TableHead>
                                        <TableHead className="text-right">Amount</TableHead>
                                        <TableHead className="text-right">Date</TableHead>
                                    </TableRow>
                                </TableHeader>
                                <TableBody>
                                    {transactions.map((tx) => (
                                        <TableRow key={tx.id}>
                                            <TableCell className="font-mono text-xs">
                                                 <div className="flex items-center gap-2">
                                                    {`${tx.hash.substring(0,12)}...`}
                                                    <Copy className="h-3 w-3 cursor-pointer" onClick={() => {
                                                        navigator.clipboard.writeText(tx.hash);
                                                        toast({ title: 'Copied!'})
                                                    }}/>
                                                 </div>
                                            </TableCell>
                                            <TableCell>{tx.action}</TableCell>
                                            <TableCell className="text-right">{tx.amount.toFixed(2)} {tx.currency}</TableCell>
                                            <TableCell className="text-right">{new Date(tx.date).toLocaleDateString()}</TableCell>
                                        </TableRow>
                                    ))}
                                </TableBody>
                            </Table>
                         ) : (
                            <div className="text-center py-16 text-muted-foreground">No transactions recorded.</div>
                         )}
                    </CardContent>
                </Card>
             </AnimateOnScroll>
        </main>
    );
}

export default UserWalletPage;
