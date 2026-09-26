"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { siteConfig } from "@/config/site";
import { Home, User, Briefcase, Code, Code2, FolderOpen, Envelope, Document } from "reicon-react";
import { cn } from "@/lib/utils";
import { Button } from "../ui/button";
import { Dialog, DialogTrigger, DialogPopup, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from "../ui/dialog";
import { ThemeToggle } from "../common/theme-toggle";

const navItems = [
  { href: "/", label: "Home", icon: Home },
  { href: "/#about", label: "Profile", icon: User },
  { href: "/#projects", label: "Projects", icon: FolderOpen },
  { href: "/#experience", label: "Experience", icon: Briefcase },
  { href: "/#resume", label: "Resume", icon: Document },
  { href: "/#skills", label: "Skills", icon: Code2 },
];

export function LeftSidebar() {
  const pathname = usePathname();

  return (
    <aside className="hidden md:flex flex-col w-[80px] lg:w-[260px] h-screen sticky top-0 py-6 lg:px-6">
      <div className="flex flex-col h-full">
        {/* Logo */}
        <Link href="/" className="mb-8 p-3 inline-block lg:px-4 flex-shrink-0 w-max rounded-full hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-colors">
          <img src={siteConfig.profile.src} alt={siteConfig.name} className="w-8 h-8 rounded-full" />
        </Link>

        {/* Navigation */}
        <nav className="flex flex-col gap-2 w-full">
          {navItems.map((item) => {
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "flex items-center gap-4 lg:w-fit p-3 lg:px-4 lg:py-3 rounded-full transition-colors",
                  isActive 
                    ? "font-bold" 
                    : "hover:bg-neutral-100 dark:hover:bg-neutral-800 text-neutral-800 dark:text-neutral-200"
                )}
              >
                <item.icon className={cn("w-6 h-6", isActive ? "stroke-[2.5px]" : "")} />
                <span className="hidden lg:inline text-xl">{item.label}</span>
              </Link>
            );
          })}
          
          <a
            href="https://github.com"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-4 lg:w-fit p-3 lg:px-4 lg:py-3 rounded-full transition-colors hover:bg-neutral-100 dark:hover:bg-neutral-800 text-neutral-800 dark:text-neutral-200"
          >
            <Code className="w-6 h-6" />
            <span className="hidden lg:inline text-xl">GitHub</span>
          </a>
          
          <ThemeToggle />
        </nav>

        {/* CTA */}
        <div className="mt-auto pt-6 w-full flex flex-col items-center">
          <Dialog>
            <DialogTrigger render={<Button size="lg" className="w-full hidden lg:flex font-bold text-[17px] py-6 rounded-full" />}>
              Contact
            </DialogTrigger>
            <DialogPopup>
              <DialogHeader>
                <DialogTitle>Get in touch</DialogTitle>
                <DialogDescription>
                  Send me a message and I'll get back to you as soon as possible.
                </DialogDescription>
              </DialogHeader>
              <div className="flex flex-col gap-4 p-6 pt-2">
                <div className="flex flex-col gap-2">
                  <label className="text-sm font-semibold">Email</label>
                  <input type="email" placeholder="your@email.com" className="h-10 rounded-md border border-input bg-transparent px-3 py-1 text-sm shadow-sm transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring" />
                </div>
                <div className="flex flex-col gap-2">
                  <label className="text-sm font-semibold">Message</label>
                  <textarea placeholder="Hi Uday, I'd like to work with you..." className="min-h-[100px] rounded-md border border-input bg-transparent px-3 py-2 text-sm shadow-sm placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring" />
                </div>
              </div>
              <DialogFooter>
                <Button className="w-full sm:w-auto">Send Message</Button>
              </DialogFooter>
            </DialogPopup>
          </Dialog>
          
          <Dialog>
            <DialogTrigger render={<Button size="icon" className="w-12 h-12 rounded-full lg:hidden" />}>
              <Envelope className="w-5 h-5" />
            </DialogTrigger>
            <DialogPopup>
              <DialogHeader>
                <DialogTitle>Get in touch</DialogTitle>
                <DialogDescription>
                  Send me a message and I'll get back to you as soon as possible.
                </DialogDescription>
              </DialogHeader>
              <div className="flex flex-col gap-4 p-6 pt-2">
                <div className="flex flex-col gap-2">
                  <label className="text-sm font-semibold">Email</label>
                  <input type="email" placeholder="your@email.com" className="h-10 rounded-md border border-input bg-transparent px-3 py-1 text-sm shadow-sm transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring" />
                </div>
                <div className="flex flex-col gap-2">
                  <label className="text-sm font-semibold">Message</label>
                  <textarea placeholder="Hi Uday, I'd like to work with you..." className="min-h-[100px] rounded-md border border-input bg-transparent px-3 py-2 text-sm shadow-sm placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring" />
                </div>
              </div>
              <DialogFooter>
                <Button className="w-full sm:w-auto">Send Message</Button>
              </DialogFooter>
            </DialogPopup>
          </Dialog>
        </div>
      </div>
    </aside>
  );
}
