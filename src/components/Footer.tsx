
import { Twitter, Linkedin, Github, Disc } from 'lucide-react';
import Link from 'next/link';

export function Footer() {
  return (
    <footer className="bg-background border-t border-border/50">
      <div className="container mx-auto py-12 px-4 md:px-6 text-foreground">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <svg className="h-8 w-8 text-primary" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <circle cx="20" cy="20" r="18" stroke="currentColor" strokeWidth="2" />
                  <path d="M12 20l6 6 10-12" stroke="currentColor" strokeWidth="2" fill="none" />
              </svg>
              <span className="text-xl font-bold">ResiFund</span>
            </div>
            <p className="text-sm text-muted-foreground">Democratizing climate adaptation through tokenized micro-investments in resilient infrastructure.</p>
            <div className="flex space-x-4">
              <Link href="#" className="text-muted-foreground hover:text-primary"><Twitter size={20} /></Link>
              <Link href="#" className="text-muted-foreground hover:text-primary"><Linkedin size={20} /></Link>
              <Link href="#" className="text-muted-foreground hover:text-primary"><Github size={20} /></Link>
              <Link href="#" className="text-muted-foreground hover:text-primary"><Disc size={20} /></Link>
            </div>
          </div>
          <div>
            <h4 className="font-semibold mb-4">Platform</h4>
            <ul className="space-y-2 text-sm">
              <li><Link href="/#how-it-works" className="text-muted-foreground hover:text-primary">How It Works</Link></li>
              <li><Link href="/browse-projects" className="text-muted-foreground hover:text-primary">Browse Projects</Link></li>
              <li><Link href="/impact-dashboard" className="text-muted-foreground hover:text-primary">Impact Dashboard</Link></li>
              <li><Link href="/about" className="text-muted-foreground hover:text-primary">About Us</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold mb-4">Resources</h4>
            <ul className="space-y-2 text-sm">
              <li><a href="#" className="text-muted-foreground hover:text-primary">Whitepaper</a></li>
              <li><a href="#" className="text-muted-foreground hover:text-primary">Documentation</a></li>
              <li><a href="#" className="text-muted-foreground hover:text-primary">Blog</a></li>
              <li><a href="#" className="text-muted-foreground hover:text-primary">FAQ</a></li>
            </ul>
          </div>
           <div>
            <h4 className="font-semibold mb-4">Contact</h4>
            <ul className="space-y-2 text-sm">
              <li><a href="mailto:resifund@outlook.com" className="text-muted-foreground hover:text-primary">resifund@outlook.com</a></li>
              <li><a href="https://maureenletlatsa.wixsite.com/my-site-1" target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-primary">Website</a></li>
            </ul>
          </div>
        </div>
        <div className="mt-8 pt-8 border-t border-border/50 flex flex-col md:flex-row justify-between items-center text-sm text-muted-foreground">
          <p>&copy; 2025 ResiFund. All rights reserved.</p>
          <div className="flex space-x-4 mt-4 md:mt-0">
            <Link href="#" className="hover:text-primary">Privacy Policy</Link>
            <Link href="#" className="hover:text-primary">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
