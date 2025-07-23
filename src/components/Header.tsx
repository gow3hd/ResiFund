
'use client';

import { useAuth } from '@/context/AuthContext';
import Link from 'next/link';
import { Button } from './ui/button';
import { Sheet, SheetContent, SheetTrigger } from './ui/sheet';
import { Menu, LogIn, LayoutDashboard, Settings, LogOut, Wallet, Copy, BarChart } from 'lucide-react';
import { ThemeToggle } from './theme-toggle';
import { FormEvent, useState, useEffect } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog';
import { FaGoogle, FaApple } from 'react-icons/fa';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { useToast } from '@/hooks/use-toast';
import { DropdownMenu, DropdownMenuContent, DropdownMenuGroup, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger } from './ui/dropdown-menu';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';


export function Header() {
    const { user, login, signup, logout } = useAuth();
    const { toast } = useToast();

    const [isLoginModalOpen, setLoginModalOpen] = useState(false);
    const [isSignupModalOpen, setSignupModalOpen] = useState(false);
    const [loading, setLoading] = useState(false);
    const [socialLoading, setSocialLoading] = useState<'google' | 'apple' | null>(null);

    const openConnectModal = () => {
        setSignupModalOpen(false);
        setLoginModalOpen(true);
    };

    const openCreateWalletModal = () => {
        setLoginModalOpen(false);
        setSignupModalOpen(true);
    };


    const handleLogout = async () => {
        await logout();
        toast({
          title: "Disconnected",
          description: "You have been successfully disconnected from your wallet.",
        });
    };
    
    const handleLogin = async (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        setLoading(true);
        const form = event.currentTarget;
        const email = (form.elements.namedItem('email') as HTMLInputElement).value;
        const password = (form.elements.namedItem('password') as HTMLInputElement).value;
        try {
          await login(email, password);
          setLoginModalOpen(false);
          toast({
            title: "Success",
            description: "Wallet connected successfully.",
          });
        } catch (error: any) {
          toast({
            title: "Connection Failed",
            description: error.message || "An unexpected error occurred.",
            variant: "destructive",
          });
        } finally {
          setLoading(false);
        }
    };
    
    const handleSocialLogin = async (provider: 'google' | 'apple') => {
        setSocialLoading(provider);
        try {
          // This is a simulation, so we just log in the mock user
          await login('investor@resifund.com', 'password123');
          setLoginModalOpen(false);
          setSignupModalOpen(false);
          toast({
            title: "Success",
            description: "You've been successfully signed in.",
          });
        } catch (error: any) {
           toast({
            title: "Sign In Failed",
            description: error.message || `Could not sign in with ${provider}.`,
            variant: "destructive",
          });
        } finally {
          setSocialLoading(null);
        }
    }
    
    const handleSignup = async (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        setLoading(true);
        const form = event.currentTarget;
        const name = (form.elements.namedItem('name') as HTMLInputElement).value;
        const email = (form.elements.namedItem('email') as HTMLInputElement).value;
        const password = (form.elements.namedItem('password') as HTMLInputElement).value;
        const confirmPassword = (form.elements.namedItem('confirmPassword') as HTMLInputElement).value;
    
        if (password !== confirmPassword) {
          toast({
            title: "Signup Error",
            description: "Passwords do not match.",
            variant: "destructive",
          });
          setLoading(false);
          return;
        }
    
        try {
          await signup(email, password, name);
          setSignupModalOpen(false);
          toast({
            title: "Wallet Created",
            description: "Welcome to ResiFund! Your secure wallet has been created.",
          });
        } catch (error: any) {
          toast({
            title: "Creation Failed",
            description: error.message || "An unexpected error occurred.",
            variant: "destructive",
          });
        } finally {
          setLoading(false);
        }
    };

    const navLinks = [
        { href: "/browse-projects", label: "Browse Projects" },
        { href: "/about", label: "About Us" },
    ];
    
    const userMenuItems = [
        { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
        { href: "/wallet", label: "My Wallet", icon: Wallet },
        { href: "/impact-dashboard", label: "My Impact", icon: BarChart },
        { href: "/settings", label: "Settings", icon: Settings },
    ];

    const getInitials = (name?: string | null) => {
        if (!name) return 'U';
        return name.split(' ').map(n => n[0]).join('').substring(0, 2).toUpperCase();
    }
    
    const [isMounted, setIsMounted] = useState(false);
    useEffect(() => {
        setIsMounted(true);
    }, []);

  return (
    <>
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container flex h-14 max-w-screen-2xl items-center">
            <div className="mr-4 hidden md:flex">
                <Link href="/" className="mr-6 flex items-center space-x-2">
                     <svg className="h-6 w-6 text-primary" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <circle cx="20" cy="20" r="18" stroke="currentColor" strokeWidth="2" />
                        <path d="M12 20l6 6 10-12" stroke="currentColor" strokeWidth="2" fill="none" />
                    </svg>
                    <span className="hidden font-bold sm:inline-block">ResiFund</span>
                </Link>
                <nav className="flex items-center gap-4 text-sm">
                    {navLinks.map(link => (
                        <Link
                            key={link.href}
                            href={link.href}
                            className="transition-colors hover:text-foreground/80 text-foreground/60"
                        >
                            {link.label}
                        </Link>
                    ))}
                </nav>
            </div>

             <Sheet>
                <SheetTrigger asChild className="md:hidden">
                    <Button variant="outline" size="icon">
                        <Menu className="h-5 w-5" />
                        <span className="sr-only">Toggle Menu</span>
                    </Button>
                </SheetTrigger>
                <SheetContent side="left">
                    <Link href="/" className="mr-6 flex items-center space-x-2 mb-6">
                         <svg className="h-6 w-6 text-primary" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <circle cx="20" cy="20" r="18" stroke="currentColor" strokeWidth="2" />
                            <path d="M12 20l6 6 10-12" stroke="currentColor" strokeWidth="2" fill="none" />
                        </svg>
                        <span className="font-bold">ResiFund</span>
                    </Link>
                    <div className="flex flex-col space-y-3">
                         {navLinks.map(link => (
                             <Link
                                key={link.href}
                                href={link.href}
                                className="transition-colors hover:text-foreground/80 text-foreground/60"
                            >
                                {link.label}
                            </Link>
                        ))}
                         {user && userMenuItems.map(link => (
                             <Link
                                key={link.href}
                                href={link.href}
                                className="transition-colors hover:text-foreground/80 text-foreground/60"
                            >
                                {link.label}
                            </Link>
                        ))}
                    </div>
                     <div className="mt-6 pt-6 border-t">
                        {user ? (
                            <Button onClick={handleLogout} className="w-full">Disconnect</Button>
                        ) : (
                            <div className="flex flex-col gap-2">
                                <Button onClick={openConnectModal} className="w-full justify-start"><LogIn className="mr-2 h-4 w-4"/>Connect Wallet</Button>
                            </div>
                        )}
                    </div>
                </SheetContent>
            </Sheet>

            <div className="flex flex-1 items-center justify-end space-x-2">
                {isMounted && <ThemeToggle />}
                <nav className="hidden md:flex items-center">
                    {user ? (
                        <div className="flex items-center gap-2">
                           <div className="hidden sm:flex items-center gap-2 border rounded-full px-3 py-1.5 text-sm">
                               <span>{(user.rfndBalance || 0).toLocaleString()} RFND</span>
                               <div className="h-4 w-px bg-border"></div>
                               <span className="font-mono">{user.walletAddress ? `${user.walletAddress.substring(0, 6)}...${user.walletAddress.substring(user.walletAddress.length - 4)}` : 'No Wallet'}</span>
                           </div>
                            <DropdownMenu>
                                <DropdownMenuTrigger asChild>
                                    <Button variant="ghost" className="relative h-8 w-8 rounded-full">
                                        <Avatar className="h-9 w-9">
                                            <AvatarImage src={user.photoURL || ''} alt={user.displayName || 'User'} />
                                            <AvatarFallback>{getInitials(user.displayName)}</AvatarFallback>
                                        </Avatar>
                                    </Button>
                                </DropdownMenuTrigger>
                                <DropdownMenuContent className="w-64" align="end" forceMount>
                                    <DropdownMenuLabel className="font-normal">
                                        <div className="flex flex-col space-y-2">
                                            <p className="text-sm font-medium leading-none">{user.displayName}</p>
                                            <p className="text-xs leading-none text-muted-foreground">{user.email}</p>
                                            <div className="flex items-center text-xs text-muted-foreground font-mono cursor-pointer" onClick={() => {
                                                navigator.clipboard.writeText(user.walletAddress || '');
                                                toast({title: "Copied!", description: "Wallet address copied to clipboard."})
                                            }}>
                                               {user.walletAddress ? `${user.walletAddress.substring(0, 10)}...${user.walletAddress.substring(user.walletAddress.length - 8)}` : 'No Wallet'}
                                               <Copy className="ml-2 h-3 w-3" />
                                            </div>
                                        </div>
                                    </DropdownMenuLabel>
                                    <DropdownMenuSeparator />
                                    <DropdownMenuGroup>
                                        {userMenuItems.map(item => (
                                            <DropdownMenuItem key={item.href} asChild>
                                                <Link href={item.href}>
                                                    <item.icon className="mr-2 h-4 w-4" />
                                                    <span>{item.label}</span>
                                                </Link>
                                            </DropdownMenuItem>
                                        ))}
                                    </DropdownMenuGroup>
                                    <DropdownMenuSeparator />
                                    <DropdownMenuItem onClick={handleLogout}>
                                        <LogOut className="mr-2 h-4 w-4" />
                                        <span>Disconnect</span>
                                    </DropdownMenuItem>
                                </DropdownMenuContent>
                            </DropdownMenu>
                        </div>
                    ) : (
                        <div className="flex items-center gap-2">
                            <Button onClick={openConnectModal}>Connect Wallet</Button>
                        </div>
                    )}
                </nav>
            </div>
        </div>
    </header>

     {/* Login Modal */}
      <Dialog open={isLoginModalOpen} onOpenChange={setLoginModalOpen}>
        <DialogContent className="sm:max-w-[425px]">
          <DialogHeader>
            <DialogTitle>Connect Wallet</DialogTitle>
            <DialogDescription>Connect with a provider or use your email and password.</DialogDescription>
          </DialogHeader>
          <div className="grid grid-cols-2 gap-2 my-2">
            <Button variant="outline" onClick={() => handleSocialLogin('google')} disabled={!!socialLoading}>
              <FaGoogle className="mr-2 h-4 w-4" /> Google
            </Button>
            <Button variant="outline" onClick={() => handleSocialLogin('apple')} disabled={!!socialLoading}>
              <FaApple className="mr-2 h-4 w-4" /> Apple
            </Button>
          </div>
          <div className="relative my-2">
            <div className="absolute inset-0 flex items-center">
              <span className="w-full border-t" />
            </div>
            <div className="relative flex justify-center text-xs uppercase">
              <span className="bg-background px-2 text-muted-foreground">Or continue with</span>
            </div>
          </div>
          <form onSubmit={handleLogin}>
            <div className="grid gap-4 py-4">
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="loginEmail" className="text-right">Email</Label>
                <Input id="loginEmail" name="email" type="email" required className="col-span-3" defaultValue="investor@resifund.com" />
              </div>
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="loginPassword" className="text-right">Password</Label>
                <Input id="loginPassword" name="password" type="password" required className="col-span-3" defaultValue="password123"/>
              </div>
            </div>
            <Button type="submit" className="w-full" disabled={loading}>
              {loading ? 'Connecting...' : 'Connect'}
            </Button>
            <p className="text-center text-sm text-muted-foreground mt-4">
              Don&apos;t have a wallet? <Button variant="link" type="button" onClick={openCreateWalletModal}>Create one</Button>
            </p>
          </form>
        </DialogContent>
      </Dialog>

      {/* Signup Modal */}
      <Dialog open={isSignupModalOpen} onOpenChange={setSignupModalOpen}>
        <DialogContent className="sm:max-w-[425px]">
          <DialogHeader>
            <DialogTitle>Create a New Wallet</DialogTitle>
             <DialogDescription>Create a secure, self-custody wallet to start investing in a resilient future. No browser extension required.</DialogDescription>
          </DialogHeader>
          <div className="grid grid-cols-2 gap-2 my-2">
            <Button variant="outline" onClick={() => handleSocialLogin('google')} disabled={!!socialLoading}>
              <FaGoogle className="mr-2 h-4 w-4" /> Google
            </Button>
            <Button variant="outline" onClick={() => handleSocialLogin('apple')} disabled={!!socialLoading}>
              <FaApple className="mr-2 h-4 w-4" /> Apple
            </Button>
          </div>
          <div className="relative my-2">
            <div className="absolute inset-0 flex items-center">
              <span className="w-full border-t" />
            </div>
            <div className="relative flex justify-center text-xs uppercase">
              <span className="bg-background px-2 text-muted-foreground">Or create with email</span>
            </div>
          </div>
          <form onSubmit={handleSignup}>
            <div className="grid gap-4 py-4">
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="signupName" className="text-right">Full Name</Label>
                <Input id="signupName" name="name" required className="col-span-3" />
              </div>
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="signupEmail" className="text-right">Email</Label>
                <Input id="signupEmail" name="email" type="email" required className="col-span-3" />
              </div>
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="signupPassword" className="text-right">Password</Label>
                <Input id="signupPassword" name="password" type="password" required className="col-span-3" />
              </div>
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="confirmPassword" className="text-right">Confirm</Label>
                <Input id="confirmPassword" name="confirmPassword" type="password" required className="col-span-3" />
              </div>
            </div>
            <Button type="submit" className="w-full" disabled={loading}>
              {loading ? 'Creating Wallet...' : 'Create Wallet'}
            </Button>
            <p className="text-center text-sm text-muted-foreground mt-4">
              Already have a wallet? <Button variant="link" type="button" onClick={openConnectModal}>Connect</Button>
            </p>
          </form>
        </DialogContent>
      </Dialog>
    </>
  );
}
