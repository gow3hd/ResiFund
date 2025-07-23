
'use client';

import { useState, useMemo } from 'react';
import { projects } from '@/lib/projects-data';
import { notFound, useRouter, useParams } from 'next/navigation';
import { useAuth } from '@/context/AuthContext';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { AnimateOnScroll } from '@/components/AnimateOnScroll';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { DollarSign, CheckCircle, ArrowRight, Copy } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { investmentService } from '@/services/investment';
import { generateFakeTxHash } from '@/lib/utils';
import React from 'react';


const steps = ["Select Amount", "Confirm Transaction", "Transaction Confirmed"];

export default function InvestmentPage() {
    const params = useParams();
    const id = params.id as string;
    const { user, updateUser } = useAuth();
    const router = useRouter();
    const { toast } = useToast();
    const project = projects.find(p => p.id === id);

    const [currentStep, setCurrentStep] = useState(0);
    const [amount, setAmount] = useState(10);
    const [isLoading, setIsLoading] = useState(false);
    const [txHash, setTxHash] = useState('');

    const gasFee = useMemo(() => (Math.random() * 0.05 + 0.01).toFixed(4), [amount, currentStep]);
    
    if (!project) {
        notFound();
    }
    
    if (project.status !== 'Funding') {
        return (
            <div className="container mx-auto py-20 text-center">
                <h1 className="text-2xl font-bold">Investment Closed</h1>
                <p>This project is no longer accepting investments.</p>
            </div>
        );
    }
    
    const tokenPrice = project.fundingGoal / project.totalTokensIssued;
    const tokensToReceive = amount / tokenPrice;

    const handleNext = () => {
        if (currentStep === 0 && amount < 10) {
            toast({
                title: "Invalid Amount",
                description: "The minimum investment is $10.",
                variant: "destructive"
            });
            return;
        }
        if (currentStep < steps.length - 1) {
            setCurrentStep(currentStep + 1);
        }
    };

    const handleBack = () => {
        if (currentStep > 0) {
            setCurrentStep(currentStep - 1);
        }
    };
    
    const handleConfirmInvestment = async () => {
        if (!user) {
             toast({
                title: "Authentication Error",
                description: "You must be logged in to invest.",
                variant: "destructive"
            });
            return;
        }
        setIsLoading(true);
        try {
            await investmentService.makeInvestment(user, project.id, amount, tokensToReceive, updateUser);
            setTxHash(generateFakeTxHash());
            toast({
                title: "Transaction Successful!",
                description: `You have successfully invested $${amount} in ${project.name}.`,
            });
            handleNext();
        } catch (error: any) {
            toast({
                title: "Transaction Failed",
                description: error.message || "An unexpected error occurred.",
                variant: "destructive"
            });
        } finally {
            setIsLoading(false);
        }
    };


    return (
        <main className="container mx-auto py-12 md:py-16 px-4 md:px-6">
            <AnimateOnScroll className="max-w-2xl mx-auto">
                <h1 className="text-3xl font-bold text-center mb-2">Invest in {project.name}</h1>
                <p className="text-muted-foreground text-center mb-8">You're just a few steps away from making a real impact.</p>

                <div className="flex justify-center items-center mb-8 space-x-2">
                    {steps.map((step, index) => (
                       <React.Fragment key={step}>
                         <div className="flex items-center gap-2">
                            <div className={`w-6 h-6 rounded-full flex items-center justify-center text-xs ${index <= currentStep ? 'bg-primary text-primary-foreground' : 'bg-muted text-muted-foreground'}`}>
                                {index < currentStep ? <CheckCircle className="w-4 h-4" /> : index + 1}
                            </div>
                            <p className={`font-semibold text-sm ${index <= currentStep ? 'text-primary' : 'text-muted-foreground'}`}>{step}</p>
                        </div>
                         {index < steps.length - 1 && <div className="h-px w-16 bg-border"></div>}
                       </React.Fragment>
                    ))}
                </div>

                <Card className="shadow-lg">
                    {currentStep === 0 && (
                        <CardContent className="pt-6 space-y-6">
                            <CardTitle>Step 1: Select Amount</CardTitle>
                            <div>
                                <Label htmlFor="investment-amount" className="text-lg">How much would you like to invest?</Label>
                                <div className="flex items-center gap-2 mt-2">
                                    <div className="relative flex-grow">
                                        <DollarSign className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                                        <Input id="investment-amount" type="number" value={amount} onChange={e => setAmount(Number(e.target.value))} placeholder="10.00" className="pl-8 text-lg h-12" />
                                    </div>
                                </div>
                                <p className="text-xs text-muted-foreground mt-2">Minimum investment: $10.00 USD</p>
                            </div>
                             <Card className="bg-muted/50 p-4">
                                <CardHeader className="p-0 mb-4">
                                    <CardTitle className="text-base">You will receive (est.)</CardTitle>
                                </CardHeader>
                                <div className="space-y-2">
                                    <div className="flex justify-between">
                                        <span className="text-muted-foreground flex items-center gap-2">Tokens:</span>
                                        <span className="font-semibold">{tokensToReceive.toFixed(2)} RFND</span>
                                    </div>
                                     <div className="flex justify-between">
                                        <span className="text-muted-foreground flex items-center gap-2">Token Price:</span>
                                        <span className="font-semibold">${tokenPrice.toFixed(4)}</span>
                                    </div>
                                </div>
                            </Card>
                            <Button size="lg" className="w-full" onClick={handleNext}>Continue</Button>
                        </CardContent>
                    )}

                    {currentStep === 1 && (
                        <CardContent className="pt-6 space-y-6">
                            <CardTitle>Step 2: Confirm Transaction</CardTitle>
                            <CardDescription>Review your investment before signing the transaction.</CardDescription>
                            
                            <div className="border rounded-lg p-4 space-y-3">
                                <div className="flex justify-between items-center">
                                    <Label>From</Label>
                                    <span className="font-mono text-sm bg-muted px-2 py-1 rounded">{user?.walletAddress ? `${user.walletAddress.substring(0, 8)}...` : 'N/A'}</span>
                                </div>
                                <div className="flex justify-center"><ArrowRight className="h-5 w-5 text-muted-foreground" /></div>
                                 <div className="flex justify-between items-center">
                                    <Label>To (Project Contract)</Label>
                                    <span className="font-mono text-sm bg-muted px-2 py-1 rounded">{`${project.id.substring(0, 8)}...`}</span>
                                </div>
                            </div>

                            <div className="space-y-2 border-t pt-4">
                                <div className="flex justify-between font-semibold"><p>Project:</p><p>{project.name}</p></div>
                                <div className="flex justify-between"><p>Investment Amount (USD):</p><p>${amount.toFixed(2)}</p></div>
                                <div className="flex justify-between"><p>Tokens to Receive:</p><p>{tokensToReceive.toFixed(2)} RFND</p></div>
                                <div className="flex justify-between"><p>Simulated Gas Fee:</p><p>${gasFee}</p></div>
                                <div className="flex justify-between text-primary font-bold border-t pt-2 mt-2"><p>Total:</p><p>${(amount + Number(gasFee)).toFixed(2)}</p></div>
                            </div>
                            <div className="flex gap-4">
                                <Button size="lg" variant="outline" className="w-full" onClick={handleBack}>Back</Button>
                                <Button size="lg" className="w-full" onClick={handleConfirmInvestment} disabled={isLoading}>
                                    {isLoading ? 'Processing...' : 'Sign & Approve'}
                                </Button>
                            </div>
                        </CardContent>
                    )}

                    {currentStep === 2 && (
                        <CardContent className="pt-6 space-y-6 text-center">
                            <CheckCircle className="h-16 w-16 text-green-500 mx-auto animate-in zoom-in-50" />
                            <CardTitle>Transaction Confirmed!</CardTitle>
                            <CardDescription>Thank you for helping build a more resilient future. Your transaction has been confirmed on our simulated network.</CardDescription>
                             <div className="text-left space-y-2 border p-4 rounded-lg bg-muted/50">
                                <div className="flex justify-between items-center">
                                    <p className="text-sm">Transaction Hash:</p>
                                    <div className="flex items-center gap-2">
                                        <p className="font-mono text-xs">{`${txHash.substring(0, 12)}...`}</p>
                                        <Copy className="h-3 w-3 cursor-pointer" onClick={() => {
                                            navigator.clipboard.writeText(txHash);
                                            toast({ title: 'Copied!'})
                                        }}/>
                                    </div>
                                </div>
                                <div className="flex justify-between"><p className="text-sm">Amount Invested:</p><p className="font-semibold">${amount.toFixed(2)}</p></div>
                                <div className="flex justify-between"><p className="text-sm">Tokens Received:</p><p className="font-semibold">{tokensToReceive.toFixed(2)} RFND</p></div>
                            </div>
                            <Button size="lg" variant="secondary" className="w-full" onClick={() => { /* Share logic here */ }}>Share Your Impact</Button>
                            <Button size="lg" className="w-full" onClick={() => router.push('/wallet')}>View My Wallet</Button>
                        </CardContent>
                    )}
                </Card>
            </AnimateOnScroll>
        </main>
    );
}
