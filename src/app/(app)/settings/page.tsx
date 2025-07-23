
'use client';

import { useAuth } from '@/context/AuthContext';
import { useRouter } from 'next/navigation';
import { useEffect, useState, FormEvent, useTransition } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { AnimateOnScroll } from '@/components/AnimateOnScroll';
import { useToast } from '@/hooks/use-toast';
import { authService } from '@/services/auth';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Switch } from '@/components/ui/switch';
import { ShieldCheck, Bell, UserCircle } from 'lucide-react';

function ProfileSettings() {
  const { user } = useAuth();
  const { toast } = useToast();
  const [isPending, startTransition] = useTransition();
  
  const [displayName, setDisplayName] = useState(user?.displayName || '');
  const [personalGoal, setPersonalGoal] = useState('reduce_1_ton_co2'); // Placeholder

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    startTransition(async () => {
      try {
        await authService.updateUserProfile({ displayName });
        // In a real app, also save personalGoal
        toast({
          title: "Profile Updated",
          description: "Your profile information has been saved.",
        });
      } catch (error: any) {
        toast({
          title: "Update Failed",
          description: error.message,
          variant: "destructive",
        });
      }
    });
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Profile Information</CardTitle>
        <CardDescription>Update your personal details and investment goals.</CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="space-y-2">
            <Label htmlFor="displayName">Full Name</Label>
            <Input id="displayName" value={displayName} onChange={(e) => setDisplayName(e.target.value)} />
          </div>
          <div className="space-y-2">
            <Label htmlFor="email">Email Address</Label>
            <Input id="email" value={user?.email || ''} disabled />
          </div>
          <div className="space-y-2">
            <Label htmlFor="personalGoal">Personal Goal</Label>
            <Select value={personalGoal} onValueChange={setPersonalGoal}>
              <SelectTrigger id="personalGoal">
                <SelectValue placeholder="Select a goal" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="reduce_1_ton_co2">Reduce 1 ton of CO₂/year</SelectItem>
                <SelectItem value="support_5_jobs">Support 5 local jobs</SelectItem>
                <SelectItem value="fund_1_solar_project">Fund 1 solar project</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="flex justify-end">
            <Button type="submit" disabled={isPending}>
              {isPending ? 'Saving...' : 'Save Changes'}
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  );
}

function SecuritySettings() {
    const { toast } = useToast();
    const [isPending, startTransition] = useTransition();

    const handleChangePassword = (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        const form = event.currentTarget;
        const currentPassword = (form.elements.namedItem('currentPassword') as HTMLInputElement).value;
        const newPassword = (form.elements.namedItem('newPassword') as HTMLInputElement).value;
        const confirmPassword = (form.elements.namedItem('confirmPassword') as HTMLInputElement).value;

        if (newPassword !== confirmPassword) {
            toast({ title: "Error", description: "New passwords do not match.", variant: "destructive" });
            return;
        }

        startTransition(async () => {
            try {
                await authService.changePassword(currentPassword, newPassword);
                toast({ title: "Success", description: "Your password has been changed." });
                form.reset();
            } catch (error: any) {
                toast({ title: "Error", description: error.message, variant: "destructive" });
            }
        });
    }
  
  return (
    <div className="space-y-8">
        <Card>
            <CardHeader>
                <CardTitle>Change Password</CardTitle>
                <CardDescription>For your security, we recommend using a strong password that you don't use elsewhere.</CardDescription>
            </CardHeader>
            <CardContent>
                <form onSubmit={handleChangePassword} className="space-y-4">
                    <div className="space-y-2">
                        <Label htmlFor="currentPassword">Current Password</Label>
                        <Input id="currentPassword" name="currentPassword" type="password" required />
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="newPassword">New Password</Label>
                        <Input id="newPassword" name="newPassword" type="password" required />
                    </div>
                     <div className="space-y-2">
                        <Label htmlFor="confirmPassword">Confirm New Password</Label>
                        <Input id="confirmPassword" name="confirmPassword" type="password" required />
                    </div>
                     <div className="flex justify-end">
                        <Button type="submit" disabled={isPending}>
                            {isPending ? 'Updating...' : 'Update Password'}
                        </Button>
                    </div>
                </form>
            </CardContent>
        </Card>
        <Card>
            <CardHeader>
                <CardTitle>Two-Factor Authentication</CardTitle>
                <CardDescription>Add an extra layer of security to your account.</CardDescription>
            </CardHeader>
            <CardContent>
                 <div className="flex items-center justify-between p-4 bg-muted/50 rounded-lg">
                    <div>
                        <p className="font-medium">2FA Status</p>
                        <p className="text-sm text-muted-foreground">Disabled</p>
                    </div>
                    <Button variant="outline" disabled>Enable (Coming Soon)</Button>
                </div>
            </CardContent>
        </Card>
    </div>
  )
}

function NotificationSettings() {
    // In a real app, these values would be fetched and updated
    const [notifications, setNotifications] = useState({
        projectUpdates: true,
        monthlySummary: true,
        securityAlerts: true,
    });
    const { toast } = useToast();

    const handleSave = () => {
        // Here you'd save the `notifications` state to your database
        console.log("Saving notification settings:", notifications);
        toast({
            title: "Settings Saved",
            description: "Your notification preferences have been updated."
        });
    }

    return (
        <Card>
            <CardHeader>
                <CardTitle>Email Notifications</CardTitle>
                <CardDescription>Manage the emails you receive from us.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
                <div className="flex items-center justify-between rounded-lg border p-4">
                    <div className="space-y-0.5">
                        <Label htmlFor="projectUpdates" className="text-base">Project Updates</Label>
                        <p className="text-sm text-muted-foreground">Receive notifications about projects you've invested in.</p>
                    </div>
                    <Switch 
                        id="projectUpdates"
                        checked={notifications.projectUpdates}
                        onCheckedChange={(checked) => setNotifications(prev => ({...prev, projectUpdates: checked}))}
                    />
                </div>
                <div className="flex items-center justify-between rounded-lg border p-4">
                    <div className="space-y-0.5">
                        <Label htmlFor="monthlySummary" className="text-base">Monthly Summary</Label>
                        <p className="text-sm text-muted-foreground">Get a monthly report on your portfolio performance and impact.</p>
                    </div>
                    <Switch 
                        id="monthlySummary"
                        checked={notifications.monthlySummary}
                        onCheckedChange={(checked) => setNotifications(prev => ({...prev, monthlySummary: checked}))}
                    />
                </div>
                <div className="flex items-center justify-between rounded-lg border p-4">
                    <div className="space-y-0.5">
                        <Label htmlFor="securityAlerts" className="text-base">Security Alerts</Label>
                        <p className="text-sm text-muted-foreground">Be notified about important security-related activities on your account.</p>
                    </div>
                     <Switch 
                        id="securityAlerts"
                        checked={notifications.securityAlerts}
                        onCheckedChange={(checked) => setNotifications(prev => ({...prev, securityAlerts: checked}))}
                        disabled
                    />
                </div>
                <div className="flex justify-end pt-4">
                    <Button onClick={handleSave}>Save Preferences</Button>
                </div>
            </CardContent>
        </Card>
    )
}

export default function SettingsPage() {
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

  return (
    <main className="container mx-auto max-w-4xl py-12 md:py-16 px-4 md:px-6">
      <AnimateOnScroll>
        <h1 className="text-3xl md:text-4xl font-bold mb-2">Account Settings</h1>
        <p className="text-lg text-muted-foreground">Manage your profile, security, and notification preferences.</p>
      </AnimateOnScroll>

      <Tabs defaultValue="profile" className="mt-8">
        <AnimateOnScroll delay={100}>
            <TabsList className="grid w-full grid-cols-3">
                <TabsTrigger value="profile"><UserCircle className="mr-2 h-4 w-4"/>Profile</TabsTrigger>
                <TabsTrigger value="security"><ShieldCheck className="mr-2 h-4 w-4"/>Security</TabsTrigger>
                <TabsTrigger value="notifications"><Bell className="mr-2 h-4 w-4"/>Notifications</TabsTrigger>
            </TabsList>
        </AnimateOnScroll>
        <AnimateOnScroll delay={200}>
            <TabsContent value="profile" className="mt-6">
                <ProfileSettings />
            </TabsContent>
            <TabsContent value="security" className="mt-6">
                <SecuritySettings />
            </TabsContent>
            <TabsContent value="notifications" className="mt-6">
                <NotificationSettings />
            </TabsContent>
        </AnimateOnScroll>
      </Tabs>
    </main>
  );
}
